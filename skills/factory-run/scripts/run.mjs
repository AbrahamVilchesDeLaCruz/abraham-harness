import {
  lstatSync,
  readFileSync,
  realpathSync,
  renameSync,
  unlinkSync,
  writeFileSync,
  existsSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { deliver } from './deliver.mjs';

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
function requireSafe(value) {
  if (!value) throw Error('Factory Run validation failed');
}

function privatePath(path, directory = false) {
  const stat = lstatSync(path);
  requireSafe(
    realpathSync(path) === path &&
      stat.uid === process.getuid() &&
      !(stat.mode & 0o077) &&
      (directory ? stat.isDirectory() : stat.isFile() && stat.nlink === 1),
  );
  return path;
}

export function settings(dir = resolve(homedir(), '.config/factory-run')) {
  privatePath(dir, true);
  const { api, repositories } = JSON.parse(readFileSync(privatePath(dir + '/config.json'), 'utf8'));
  const url = new URL(api);
  requireSafe(url.protocol === 'https:' && !url.search && !url.hash && !url.username && !url.password);
  requireSafe(repositories && typeof repositories === 'object' && !Array.isArray(repositories));
  const token = readFileSync(privatePath(dir + '/token'), 'utf8').trim();
  requireSafe(/^rf_[a-f0-9]{64}$/.test(token));
  return { dir, api: api.replace(/\/$/, '') + '/factory-run/', repositories, token };
}

async function request(config, fetcher, path, body) {
  const response = await fetcher(config.api + path, {
    method: body ? 'POST' : 'GET',
    redirect: 'error',
    signal: AbortSignal.timeout(35000),
    headers: { Authorization: 'Bearer ' + config.token, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  requireSafe(response.ok);
  if (path.endsWith('/report')) return;
  const { data } = await response.json();
  requireSafe(data !== undefined);
  return data;
}

// One process owns the entire claim-to-report interval. A stale lock requires inspection.
export async function tick(config, options = {}) {
  const { dir } = config;
  const lock = dir + '/lock';
  const journal = dir + '/journal';
  const post = (path, body) => request(config, options.fetcher ?? fetch, path, body);
  writeFileSync(lock, String(process.pid), { flag: 'wx', mode: 0o600 });
  try {
    const state = existsSync(journal) ? JSON.parse(readFileSync(privatePath(journal), 'utf8')) : { seen: [] };
    const save = () => {
      writeFileSync(journal + '.new', JSON.stringify(state), { flag: 'wx', mode: 0o600, flush: true });
      renameSync(journal + '.new', journal);
    };
    if (!state.pending) {
      const job = await post('claim', {});
      if (job === null) return false;
      requireSafe(
        typeof job.id === 'string' &&
          uuid.test(job.id) &&
          typeof job.claimId === 'string' &&
          uuid.test(job.claimId) &&
          !state.seen.includes(job.id),
      );
      state.seen.push(job.id);
      state.pending = {
        id: job.id,
        report: {
          claimId: job.claimId,
          state: 'blocked',
          reason: 'Local runner interrupted. Inspect the worktree and remote PR before resuming.',
        },
      };
      save();
      try {
        const prNumber = await deliver(job, config.repositories, options);
        state.pending.report = { claimId: job.claimId, state: 'review', prNumber };
      } catch (error) {
        state.pending.report.reason =
          error.safeReason ?? 'Local execution failed. Inspect the worktree before retrying.';
      }
      save();
    }
    await post('tasks/' + state.pending.id + '/report', state.pending.report);
    delete state.pending;
    save();
    return true;
  } finally {
    unlinkSync(lock);
  }
}

export async function watch({
  load = settings,
  once = tick,
  fetcher = fetch,
  sleep = delay,
  now = Date.now,
  running = () => true,
} = {}) {
  let due = 0,
    backoff = 1000;
  while (running()) {
    try {
      const config = load();
      if (now() >= due) {
        if (await once(config)) continue;
        due = now() + 600000;
      }
      const seconds = Math.min(25, Math.ceil((due - now()) / 1000));
      if (seconds <= 0) continue;
      const result = await request(config, fetcher, 'wait?seconds=' + seconds);
      requireSafe(typeof result?.ready === 'boolean');
      if (result.ready) due = 0;
      else await sleep(500);
      backoff = 1000;
    } catch {
      console.error('Factory Run paused. Check pairing, connectivity and the local lock.');
      await sleep(backoff);
      backoff = Math.min(30000, backoff * 2);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv[2] === 'once') await tick(settings());
    else if (process.argv[2] === 'watch') await watch();
    else throw Error();
  } catch {
    console.error('Factory Run stopped. Check mode (once or watch), settings, pairing and local state.');
    process.exitCode = 1;
  }
}

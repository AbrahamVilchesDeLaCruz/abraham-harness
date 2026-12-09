import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash, randomBytes } from "node:crypto";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const axes = [
  "hierarchy",
  "composition",
  "balance",
  "space",
  "density",
  "rhythm",
  "alignment",
  "proportion",
  "typography",
  "responsive",
  "consistency",
  "identity",
  "perceivedQuality",
];
const json = async (file) => JSON.parse(await readFile(file, "utf8"));
const write = async (file, data) =>
  writeFile(file, JSON.stringify(data, null, 2) + "\n", { flag: "wx" });
const hash = (text) => createHash("sha256").update(text).digest("hex");
const slots = ["X", "Y"];
const metrics = ["elapsedMs", "contextTokens", "outputTokens", "costUsd"];

function inventory(manifest) {
  const cases = new Map();
  if (
    !manifest.version ||
    !Array.isArray(manifest.cases) ||
    !manifest.cases.length
  )
    throw Error("Run requires a version and cases");
  for (const entry of manifest.cases) {
    if (
      !entry.id ||
      !entry.job ||
      cases.has(entry.id) ||
      !entry.evidence?.length
    )
      throw Error("Invalid case inventory");
    const pictures = new Set();
    for (const item of entry.evidence) {
      if (
        !Number.isInteger(item.width) ||
        item.width < 1 ||
        !Number.isInteger(item.height) ||
        item.height < 1 ||
        !/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.png$/.test(item.file) ||
        pictures.has(item.width)
      )
        throw Error("Invalid evidence");
      pictures.add(item.width);
    }
    cases.set(entry.id, entry);
  }
  return cases;
}

export async function prepare(
  baseDir,
  candidateDir,
  out,
  seed = randomBytes(16).toString("hex"),
) {
  const runs = await Promise.all(
    [baseDir, candidateDir].map((dir) => json(path.join(dir, "manifest.json"))),
  );
  const [base, candidate] = runs.map(inventory);
  if (candidate.size !== base.size) throw Error("Case inventories differ");
  const ids = [...base.keys()].sort((a, b) =>
    hash(seed + a).localeCompare(hash(seed + b)),
  );
  const start = parseInt(hash(seed).slice(0, 2), 16) % 2;
  const packet = {
    instructions:
      "Inspect each slot independently at every supplied width before comparing. Record actual observed evidence for your scores.",
    tasks: [],
  };
  const key = {
    seed,
    versions: runs.map((r) => r.version),
    runs: runs.map((r) => {
      const v = {
        kind: r.kind ?? "implementation",
        builder: r.builder ?? null,
        model: r.model ?? null,
        briefHash: r.briefHash ?? null,
      };
      for (const m of metrics) {
        const metric = r[m] ?? null;
        if (metric !== null && (!Number.isFinite(metric) || metric < 0))
          throw Error("Invalid run metric " + m);
        v[m] = metric;
      }
      return v;
    }),
    tasks: [],
  };
  if (key.runs[0].briefHash !== key.runs[1].briefHash)
    throw Error("Brief hashes differ");
  const files = [];
  for (const [index, id] of ids.entries()) {
    const pair = [base.get(id), candidate.get(id)];
    if (!pair[1] || pair[1].job !== pair[0].job)
      throw Error("Task jobs differ");
    const widths = pair[0].evidence.map((e) => e.width).sort((a, b) => a - b);
    if (pair[1].evidence.length !== widths.length)
      throw Error("Viewport inventories differ");
    const blindId = "task-" + String(index + 1).padStart(2, "0");
    const order = (index + start) % 2 === 0 ? [0, 1] : [1, 0];
    const task = { id: blindId, job: pair[0].job, slots: {} };
    for (const [slotIndex, run] of order.entries()) {
      const slot = slots[slotIndex];
      task.slots[slot] = [];
      for (const width of widths) {
        const shot = pair[run].evidence.find((e) => e.width === width);
        if (
          !shot ||
          shot.height !== pair[0].evidence.find((e) => e.width === width).height
        )
          throw Error("Viewport mismatch");
        const name = blindId + "-" + slot + "-" + width + ".png";
        files.push([path.join([baseDir, candidateDir][run], shot.file), name]);
        task.slots[slot].push({ width, height: shot.height, file: name });
      }
    }
    packet.tasks.push(task);
    key.tasks.push({ blindId, id, order });
  }
  await mkdir(out, { recursive: false });
  const blindDir = path.join(out, "reviewer");
  await mkdir(blindDir);
  for (const [source, name] of files)
    await copyFile(source, path.join(blindDir, name));
  const template = {
    reviewer: "",
    tasks: packet.tasks.map(({ id }) => ({
      id,
      slots: Object.fromEntries(
        slots.map((slot) => [
          slot,
          {
            axes: Object.fromEntries(axes.map((axis) => [axis, null])),
            evidence: "",
            blockingDefects: [],
          },
        ]),
      ),
    })),
  };
  await write(path.join(blindDir, "packet.json"), packet);
  await write(path.join(blindDir, "scores.json"), template);
  await write(path.join(out, "coordinator-key.json"), key);
  return key;
}

export function compare(key, review) {
  if (
    typeof review.reviewer !== "string" ||
    !review.reviewer.trim() ||
    key.runs.some((r) => r.builder && r.builder === review.reviewer)
  )
    throw Error("Assign an independent named reviewer");
  if (!Array.isArray(review.tasks) || review.tasks.length !== key.tasks.length)
    throw Error("Missing reviews");
  const result = {
    reviewer: review.reviewer,
    versions: key.versions,
    runs: key.runs,
    qualityScale: "0–4; higher is better",
    tasks: [],
    totals: { wins: 0, ties: 0, losses: 0 },
    meanQuality: [0, 0],
    metricDelta: {},
  };
  for (const task of key.tasks) {
    const reviewTask = review.tasks.find((r) => r.id === task.blindId);
    if (!reviewTask) throw Error("Missing task " + task.blindId);
    const scores = [];
    for (const [i, slot] of slots.entries()) {
      const s = reviewTask.slots[slot];
      if (
        typeof s?.evidence !== "string" ||
        !s.evidence.trim() ||
        !Array.isArray(s.blockingDefects) ||
        !s.blockingDefects.every((d) => typeof d === "string" && d.trim())
      )
        throw Error("Attach evidence and blocking defects for " + task.blindId);
      const values = axes.map((axis) => s.axes[axis]);
      if (values.some((v) => !Number.isInteger(v) || v < 0 || v > 4))
        throw Error("Each rubric axis needs an integer 0–4");
      const mean = values.reduce((sum, v) => sum + v, 0) / axes.length;
      scores[task.order[i]] = {
        mean,
        axes: s.axes,
        evidence: s.evidence,
        blockingDefects: s.blockingDefects,
      };
    }
    const regressions = axes.filter(
      (a) => scores[1].axes[a] < scores[0].axes[a],
    );
    const delta = scores[1].mean - scores[0].mean;
    result.totals[delta > 0 ? "wins" : delta < 0 ? "losses" : "ties"]++;
    result.meanQuality = result.meanQuality.map(
      (sum, i) => sum + scores[i].mean / key.tasks.length,
    );
    result.tasks.push({
      id: task.id,
      scores,
      delta,
      regressions,
      candidateBlockers: scores[1].blockingDefects,
    });
  }
  for (const m of metrics)
    result.metricDelta[m] = key.runs.every((r) => Number.isFinite(r[m]))
      ? key.runs[1][m] - key.runs[0][m]
      : null;
  return result;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [op, ...args] = process.argv.slice(2);
  if (op === "prepare" && args.length >= 3) await prepare(...args);
  else if (op === "score" && args.length === 3)
    await write(args[2], compare(await json(args[0]), await json(args[1])));
  else
    throw Error(
      "Usage: blind.mjs prepare BASE_DIR CANDIDATE_DIR NEW_OUTPUT_DIR [SEED] | score KEY_JSON COMPLETED_REVIEW_JSON NEW_REPORT_JSON",
    );
}

import assert from "node:assert/strict";
import { readFile, mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { cases } from "./fixtures.mjs";
import { html } from "./render.mjs";
import { axes, prepare, compare } from "./blind.mjs";

test("all required problems have an isolated paired treatment", () => {
  const required =
    "excessive-whitespace padding-stacking unbalanced-columns poor-visual-hierarchy fixed-height-abuse grid-stretching inconsistent-containers desktop-squeezing hero-bloat cta-competition unrequested-rebranding content-overflow accessibility-regressions".split(
      " ",
    );
  assert.deepEqual(cases.map((s) => s.id).sort(), required.sort());
  for (const scene of cases) {
    assert.ok(
      scene.job &&
        scene.metric &&
        scene.focus &&
        scene.detail &&
        scene.correction,
    );
    assert.equal(
      html(scene, "flawed").replace(scene.flawed, ""),
      html(scene, "corrected"),
    );
  }
});

test("both treatments use identical tasks and images are renamed and counterbalanced for a blind review", async (t) => {
  const tmp = await mkdtemp(path.join(os.tmpdir(), "visual-audit-test-"));
  t.after(() => rm(tmp, { force: true, recursive: true }));
  for (const [i, name] of ["before", "after"].entries()) {
    const dir = path.join(tmp, name);
    await mkdir(dir);
    const items = cases.map((c) => ({
      id: c.id,
      job: c.job,
      evidence: [{ width: 390, height: 720, file: c.id + ".png" }],
    }));
    for (const item of items)
      await writeFile(path.join(dir, item.evidence[0].file), name + "-image");
    await writeFile(
      path.join(dir, "manifest.json"),
      JSON.stringify({
        version: name,
        cases: items,
        builder: "maker",
        costUsd: i,
        contextTokens: i ? 110 : 130,
        elapsedMs: i ? 200 : 250,
      }),
    );
  }
  const out = path.join(tmp, "pack");
  const key = await prepare(
    path.join(tmp, "before"),
    path.join(tmp, "after"),
    out,
    "stable-seed",
  );
  assert.ok(
    Math.abs(
      key.tasks.filter((t) => t.order[0] === 0).length - key.tasks.length / 2,
    ) <= 0.5,
  );
  const packet = await readFile(
    path.join(out, "reviewer", "packet.json"),
    "utf8",
  );
  for (const scene of cases) assert.ok(!packet.includes(scene.id));
  assert.ok(!packet.includes('"version"'));
  const review = JSON.parse(
    await readFile(path.join(out, "reviewer", "scores.json"), "utf8"),
  );
  review.reviewer = "critic";
  assert.throws(() => compare(key, review));
  for (const [i, task] of review.tasks.entries()) {
    for (const [s, name] of ["X", "Y"].entries()) {
      const isCandidate = key.tasks[i].order[s] === 1;
      task.slots[name] = {
        axes: Object.fromEntries(axes.map((a) => [a, isCandidate ? 3 : 2])),
        evidence: "390px screenshot, primary action visible.",
        blockingDefects: [],
      };
    }
  }
  const scored = compare(key, review);
  assert.equal(scored.totals.wins, cases.length);
  assert.equal(scored.metricDelta.costUsd, 1);
  assert.equal(scored.metricDelta.contextTokens, -20);
  assert.equal(scored.metricDelta.outputTokens, null);
  review.reviewer = "maker";
  assert.throws(() => compare(key, review), /independent/);
});

test("archived browser calibration and annotated references cover every scenario", async () => {
  const report = JSON.parse(
    await readFile(
      new URL("../assets/library/calibration.json", import.meta.url),
    ),
  );
  assert.deepEqual(
    report.pairs.map((p) => p.id),
    cases.map((s) => s.id),
  );
  for (const p of report.pairs) {
    assert.ok(p.pass && p.flawed > p.limit && p.corrected <= p.limit, p.id);
    const file = await readFile(
      new URL("../assets/library/" + p.id + ".jpg", import.meta.url),
    );
    assert.equal(file.readUInt16BE(0), 0xffd8);
  }
});

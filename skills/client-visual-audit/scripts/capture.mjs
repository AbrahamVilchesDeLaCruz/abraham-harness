import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { cases } from "./fixtures.mjs";
import { html, measure } from "./render.mjs";

const require = createRequire(import.meta.url);
const out = process.argv[2];
if (!out)
  throw new Error(
    "Usage: node scripts/capture.mjs OUTPUT_DIRECTORY [--references]",
  );
const emitReferences = process.argv.includes("--references");
const { chromium } = require(
  process.env.VISUAL_AUDIT_BROWSER_MODULE || "playwright",
);
const browser = await chromium.launch({
  executablePath: process.env.VISUAL_AUDIT_EXECUTABLE || undefined,
});
const widths = [390, 768, 1024];
const height = 720;
const manifests = {};
const pairs = [];
const start = Date.now();
try {
  for (const treatment of ["flawed", "corrected"]) {
    const dir = path.join(out, treatment);
    await mkdir(dir, { recursive: true });
    const manifest = {
      kind: "fixture calibration",
      version: treatment,
      browser: browser.version(),
      cases: [],
    };
    for (const scene of cases) {
      const entry = {
        id: scene.id,
        job: scene.job,
        evidence: [],
        measurements: [],
      };
      for (const width of widths) {
        const page = await browser.newPage({
          viewport: { width, height },
          deviceScaleFactor: 1,
          reducedMotion: "reduce",
        });
        await page.route("**/*", (route) => route.abort());
        await page.setContent(html(scene, treatment));
        await page.evaluate(() => document.fonts.ready);
        if (scene.metric === "missingFocus") await page.keyboard.press("Tab");
        const result = await page.evaluate(measure, {
          focus: scene.focus,
          metric: scene.metric,
        });
        const file = scene.id + "-" + width + ".png";
        await page.screenshot({ path: path.join(dir, file) });
        entry.evidence.push({ width, height, file });
        entry.measurements.push({ width, metric: scene.metric, ...result });
        await page.close();
      }
      manifest.cases.push(entry);
    }
    manifests[treatment] = manifest;
    await writeFile(
      path.join(dir, "manifest.json"),
      JSON.stringify(manifest, null, 2) + "\n",
    );
  }
  if (emitReferences)
    await mkdir(path.join(out, "references"), { recursive: true });
  for (const [index, scene] of cases.entries()) {
    const values = ["flawed", "corrected"].map((t) =>
      manifests[t].cases[index].measurements.find(
        (m) => m.width === scene.width,
      ),
    );
    const [before, after] = values.map((m) => m.value);
    const pass = before > scene.limit && after <= scene.limit;
    pairs.push({
      id: scene.id,
      width: scene.width,
      metric: scene.metric,
      flawed: before,
      corrected: after,
      limit: scene.limit,
      pass,
    });
    if (!emitReferences) continue;
    const { readFile } = await import("node:fs/promises");
    const page = await browser.newPage({
      viewport: { width: 1080, height: 560 },
      deviceScaleFactor: 1,
    });
    const pictures = [];
    for (const [i, t] of ["flawed", "corrected"].entries()) {
      const bytes = await readFile(
        path.join(out, t, scene.id + "-" + scene.width + ".png"),
      );
      const r = values[i].region;
      const rect = `left:${(r.x / scene.width) * 100}%;top:${(r.y / height) * 100}%;width:${(r.width / scene.width) * 100}%;height:${(r.height / height) * 100}%`;
      pictures.push(
        `<article><h2>${i === 0 ? "Observed issue" : "Revised treatment"}</h2><div class="frame"><img src="data:image/png;base64,${bytes.toString("base64")}"><i style="${rect}"></i></div><p>${i === 0 ? scene.detail : scene.correction}</p></article>`,
      );
    }
    await page.setContent(
      `<style>*{box-sizing:border-box}body{font:16px/1.35 system-ui;color:#172d26;background:#f1eee8;margin:0;padding:16px 22px}header{font-weight:700;font-size:21px}main{display:grid;grid-template-columns:1fr 1fr;gap:22px}h2{font-size:15px;margin:12px 0 6px}.frame{position:relative;width:min(100%, ${(scene.width / height) * 345}px);overflow:hidden;background:white}.frame img{display:block;width:100%}i{position:absolute;border:3px dashed #b44b12;box-shadow:0 0 0 1px white inset}p{margin:8px 0 0;max-width:51ch}</style><header>${scene.title} · ${scene.width} × ${height}</header><main>${pictures.join("")}</main>`,
    );
    await page.screenshot({
      path: path.join(out, "references", scene.id + ".jpg"),
      type: "jpeg",
      quality: 81,
    });
    await page.close();
  }
  const report = {
    kind: "Synthetic fixture calibration; hold layout thresholds local to these scenes",
    browser: browser.version(),
    widths,
    height,
    elapsedMs: Date.now() - start,
    pairs,
  };
  await writeFile(
    path.join(out, "calibration.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(
    `${pairs.filter((p) => p.pass).length}/${pairs.length} calibrated pairs; ${2 * widths.length * cases.length} screenshots`,
  );
  if (pairs.some((p) => !p.pass)) {
    console.error(pairs.filter((p) => !p.pass));
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}

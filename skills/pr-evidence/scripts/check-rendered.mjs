import { readFileSync } from 'node:fs';

const [file, ...counts] = process.argv.slice(2);
const usage = 'Usage: node check-rendered.mjs <pull-request.json> <images> <videos> <mermaid>';
if (!file || counts.length !== 3 || counts.some(count => !/^\d+$/.test(count) || !Number.isSafeInteger(Number(count)))) {
  console.error(usage);
  process.exit(2);
}

try {
  const { body, body_html: html } = JSON.parse(readFileSync(file, 'utf8'));
  if (typeof body !== 'string' || typeof html !== 'string') {
    throw new Error('Expected GitHub PR JSON with body and body_html. Request the full media type.');
  }

  const images = new Set();
  const videos = new Set();
  const failures = [];
  for (const [markup, kind] of html.matchAll(/<(img|video)\b[^>]*>/gi)) {
    const source = markup.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1];
    if (!source || !/^https:\/\//i.test(source)) {
      failures.push('Rendered image or video is missing an HTTPS source.');
      continue;
    }
    if (kind.toLowerCase() === 'img') images.add(source);
    else if (/\scontrols(?:\s|=|>)/i.test(markup)) videos.add(source);
  }

  const hasLocalImage = [...body.matchAll(/!\[[^\]\n]*\]\(\s*<?([^\s)>]+)/g)]
    .some(([, url]) => !/^https:\/\//i.test(url));
  const hasLocalMedia = /(?:file:\/\/[^\s]+|(?:\/private)?\/tmp\/[^\s)]+\.(?:png|jpe?g|gif|webp|mp4|webm))\b/i.test(body);
  if (hasLocalImage || hasLocalMedia) failures.push('The PR body contains a local or non-HTTPS media reference.');

  const diagrams = [...html.matchAll(/<pre\b[^>]*\slang=["']mermaid["'][^>]*>/gi)].length;
  const expected = counts.map(Number);
  const actual = [images.size, videos.size, diagrams];
  const labels = ['images', 'video players', 'Mermaid blocks'];
  for (const [index, label] of labels.entries()) {
    if (actual[index] < expected[index]) {
      failures.push(`Expected at least ${expected[index]} ${label}, found ${actual[index]}.`);
    }
  }

  if (failures.length) {
    for (const message of new Set(failures)) console.error(message);
    process.exitCode = 1;
  } else {
    console.log(`Hosted PR markup verified: ${actual[0]} images, ${actual[1]} video players, ${actual[2]} Mermaid blocks.`);
  }
} catch (error) {
  console.error(error instanceof SyntaxError ? 'The PR response is not valid JSON.' : error.message);
  process.exitCode = 2;
}

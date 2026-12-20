/**
 * Verifies the exported static site in out/:
 *  - every internal href/src points to a real file in out/
 *  - every local image referenced by HTML exists
 *  - key pages, sitemap, robots, manifest and search index exist
 *  - no draft ("نمونه آزمایشی") content leaked into the public output
 *
 * Usage: node tools/verify-output.mjs  (after npm run build)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = path.join(root, 'out');
const settings = JSON.parse(fs.readFileSync(path.join(root, 'src/data/settings.json'), 'utf-8'));
const base = (settings.basePath || '').replace(/\/+$/, '');
const siteUrl = (settings.siteUrl || '').replace(/\/+$/, '');

if (!fs.existsSync(outDir)) {
  console.error('out/ not found. Run "npm run build" first.');
  process.exit(1);
}

function walk(dir) {
  const result = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...walk(full));
    else result.push(full);
  }
  return result;
}

const files = walk(outDir);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const problems = [];

// 1) Key files
const required = [
  'index.html',
  '404.html',
  'about/index.html',
  'expertise/index.html',
  'articles/index.html',
  'notes/index.html',
  'activities/index.html',
  'contact/index.html',
  'privacy/index.html',
  'search/index.html',
  'sitemap.xml',
  'robots.txt',
  'manifest.webmanifest',
  'search-index.json',
  '.nojekyll',
  'journal/index.html',
  'topics/index.html',
];
for (const rel of required) {
  if (!fs.existsSync(path.join(outDir, rel))) problems.push(`missing required file: ${rel}`);
}

// 2) Internal links and assets
const attrRe = /(?:href|src)="([^"]+)"/g;
const srcsetRe = /src[Ss]et="([^"]+)"/g;
const skip = /^(?:https?:|mailto:|tel:|#|data:|javascript:)/i;
let linkCount = 0;
let assetCount = 0;

function checkTarget(url, source) {
  if (!url || skip.test(url)) return;
  const clean = url.split('#')[0].split('?')[0];
  if (!clean) return;
  let decoded;
  try {
    decoded = decodeURIComponent(clean);
  } catch {
    decoded = clean;
  }
  let rel = decoded;
  if (base && rel.startsWith(base)) rel = rel.slice(base.length);
  if (!rel.startsWith('/')) return;
  const target = path.join(outDir, rel);
  const candidates = [target, path.join(target, 'index.html'), `${target}.html`, path.join(target, 'index.txt')];
  if (!candidates.some((candidate) => fs.existsSync(candidate))) {
    problems.push(`${source}: broken target ${url}`);
  }
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf-8');
  const rel = path.relative(outDir, file);
  for (const match of html.matchAll(attrRe)) {
    const url = match[1];
    linkCount += 1;
    checkTarget(url, rel);
  }
  for (const match of html.matchAll(srcsetRe)) {
    for (const part of match[1].split(',')) {
      const url = part.trim().split(/\s+/)[0];
      assetCount += 1;
      checkTarget(url, rel);
    }
  }
}

// 3) Draft leakage
const draftMarkers = ['نمونه آزمایشی', '[نمونه]'];
for (const file of files.filter((f) => /\.(html|json|xml|txt)$/.test(f))) {
  const text = fs.readFileSync(file, 'utf-8');
  for (const marker of draftMarkers) {
    if (text.includes(marker)) problems.push(`draft content leaked: ${path.relative(outDir, file)} (${marker})`);
  }
}

// 4) Search index URLs resolve
const index = JSON.parse(fs.readFileSync(path.join(outDir, 'search-index.json'), 'utf-8'));
for (const item of index) checkTarget(item.url, 'search-index.json');

// 5) Sitemap URLs use the configured origin and exist locally
const sitemap = fs.readFileSync(path.join(outDir, 'sitemap.xml'), 'utf-8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  if (!loc.startsWith(`${siteUrl}${base}/`) && loc !== `${siteUrl}${base}`) {
    problems.push(`sitemap URL outside site origin: ${loc}`);
  }
  const rel = loc.slice(`${siteUrl}${base}`.length);
  checkTarget(rel, 'sitemap.xml');
}

console.log(`files: ${files.length}, html pages: ${htmlFiles.length}, links checked: ${linkCount}, srcset entries: ${assetCount}`);
console.log(`search index items: ${index.length}, sitemap URLs: ${locs.length}`);

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s) found:`);
  for (const problem of problems.slice(0, 60)) console.error(` - ${problem}`);
  process.exit(1);
}
console.log('No broken internal links, missing assets or draft leaks found.');

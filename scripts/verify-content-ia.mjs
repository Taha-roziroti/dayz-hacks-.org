/**
 * Content IA: canonical internal links, no duplicate body copy on live PUBG pages,
 * no repeated anchor text on the same page (main content).
 */
import fs from 'node:fs';
import path from 'node:path';
import { resolveDistRoot } from './dist-root.mjs';

const root = process.cwd();
const dist = resolveDistRoot(root);
const contentRoot = path.join(root, 'content', 'pages');

/** Paths that must not appear as link targets in authored markdown (use canonical URLs). */
const NON_CANONICAL_TARGETS = new Set([
  '/pubg-esp-cheat/',
  '/cloud-dma-for-pubg/',
  '/cloud-dma-requirements/',
  '/products/cloud-dma/',
  '/products/escape-from-tarkov-cheats/',
  '/cheats/',
]);

const CORE_MARKDOWN = [
  'index.md',
  'pubg-mobile-cheats.md',
  'cloud-dma.md',
  'blog.md',
  'forum.md',
  'blog/pubg-mobile-emulator-compatibility.md',
  'blog/what-is-cloud-dma.md',
  'blog/what-is-pubg-mobile-esp.md',
  'blog/pubg-mobile-aimbot-explained.md',
  'blog/pubg-mobile-cheat-ban-risk.md',
  'blog/pubg-mobile-on-pc-vs-mobile.md',
  'forum/pubg-mobile-cheats-detected.md',
  'forum/pubg-mobile-cheat-update-issues.md',
  'forum/cloud-dma-activation-issues.md',
  'forum/pubg-mobile-esp-not-showing.md',
  'forum/pubg-mobile-cheats-on-phone.md',
];

const linkRe = /\[([^\]]+)\]\((\/[^)]+)\)/g;

function walkMd(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walkMd(full, out);
    else if (name.endsWith('.md')) out.push(full);
  }
  return out;
}

function stripFm(raw) {
  if (!raw.startsWith('---')) return raw;
  const end = raw.indexOf('\n---', 3);
  return end === -1 ? raw : raw.slice(end + 4);
}

function normPara(p) {
  return p
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

let exit = 0;
const issues = [];

for (const file of walkMd(contentRoot)) {
  const raw = fs.readFileSync(file, 'utf8');
  let m;
  linkRe.lastIndex = 0;
  while ((m = linkRe.exec(raw))) {
    const href = m[2].endsWith('/') ? m[2] : `${m[2]}/`;
    if (NON_CANONICAL_TARGETS.has(href)) {
      issues.push(`${path.relative(root, file)}: link targets redirect-only path ${href}`);
      exit = 1;
    }
  }
}

const paraOwners = new Map();
for (const rel of CORE_MARKDOWN) {
  const file = path.join(contentRoot, rel);
  if (!fs.existsSync(file)) {
    issues.push(`missing core markdown: ${rel}`);
    exit = 1;
    continue;
  }
  const body = stripFm(fs.readFileSync(file, 'utf8'));
  for (const block of body.split(/\n\s*\n+/)) {
    const p = block.trim();
    if (p.length < 50 || p.startsWith('#')) continue;
    const key = normPara(p);
    if (!key) continue;
    if (!paraOwners.has(key)) paraOwners.set(key, []);
    paraOwners.get(key).push(rel);
  }
}

for (const [para, owners] of paraOwners.entries()) {
  const uniq = [...new Set(owners)];
  if (uniq.length > 1) {
    issues.push(`duplicate paragraph on core pages:\n  ${uniq.join(', ')}\n  ${para.slice(0, 90)}…`);
    exit = 1;
  }
}

const coreHtmlPaths = [
  'index.html',
  'pubg-mobile-cheats/index.html',
  'cloud-dma/index.html',
  'blog/index.html',
  'forum/index.html',
  'blog/pubg-mobile-emulator-compatibility/index.html',
  'blog/what-is-cloud-dma/index.html',
  'blog/what-is-pubg-mobile-esp/index.html',
  'blog/pubg-mobile-aimbot-explained/index.html',
  'blog/pubg-mobile-cheat-ban-risk/index.html',
  'blog/pubg-mobile-on-pc-vs-mobile/index.html',
];

function extractExactCopyAnchors(html) {
  const out = [];
  const blocks = [...html.matchAll(/class="[^"]*exact-copy[^"]*"[^>]*>([\s\S]*?)<\/(?:div|section)>/g)];
  for (const block of blocks) {
    for (const m of block[1].matchAll(/<a[^>]+href="(\/[^"#?]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
      const text = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      if (!text) continue;
      const href = m[1].endsWith('/') ? m[1] : `${m[1]}/`;
      out.push({ href, text });
    }
  }
  return out;
}

for (const rel of coreHtmlPaths) {
  const file = path.join(dist, rel);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  const anchors = extractExactCopyAnchors(html);
  const byText = new Map();
  for (const a of anchors) {
    const key = a.text.toLowerCase();
    if (!byText.has(key)) byText.set(key, []);
    byText.get(key).push(a.href);
  }
  for (const [text, hrefs] of byText.entries()) {
    if (hrefs.length > 1) {
      issues.push(`${rel}: repeated anchor text "${text}" (${hrefs.length}×)`);
      exit = 1;
    }
  }
}

if (issues.length) {
  console.error('verify-content-ia: FAILED\n');
  for (const line of issues) console.error(`  ${line}`);
} else {
  console.log('verify-content-ia: OK (canonical links, unique core copy, unique anchors)');
}

process.exit(exit);
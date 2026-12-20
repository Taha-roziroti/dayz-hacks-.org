/**
 * Fail the build if the merchant brand or domain appears in shipped HTML.
 * Checkout uses /go/ hops only — zadeyo must not be visible to visitors.
 */
import fs from 'node:fs';
import path from 'node:path';
import { resolveDistRoot } from './dist-root.mjs';

const dist = resolveDistRoot(process.cwd());
const brandNeedle = /zadeyo/i;

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walkHtml(full, out);
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(dist)) {
  console.error('verify-no-zadeyo-copy: dist missing — run build first');
  process.exit(1);
}

const hits = [];
for (const file of walkHtml(dist)) {
  const html = fs.readFileSync(file, 'utf8');
  if (!brandNeedle.test(html)) continue;
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  const idx = html.search(brandNeedle);
  const snippet = html.slice(Math.max(0, idx - 40), idx + 48).replace(/\s+/g, ' ');
  hits.push({ rel, snippet });
}

if (hits.length) {
  console.error('verify-no-zadeyo-copy: FAILED — merchant name must not appear in public HTML');
  hits.slice(0, 15).forEach(({ rel, snippet }) => console.error(`  ${rel}: …${snippet}…`));
  if (hits.length > 15) console.error(`  … and ${hits.length - 15} more`);
  process.exit(1);
}

console.log(`verify-no-zadeyo-copy: OK (${walkHtml(dist).length} HTML files)`);
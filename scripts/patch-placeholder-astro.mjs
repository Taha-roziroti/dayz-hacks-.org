import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const blogUpdates = [
  ['src/pages/blog/what-is-tarkov-esp.astro', 'Overlay basics'],
  ['src/pages/blog/tarkov-esp-vs-radar.astro', 'Overlay vs radar'],
  ['src/pages/blog/what-is-cloud-dma.astro', 'Remote hardware path'],
  ['src/pages/blog/tarkov-raids-vs-arena.astro', 'Mode access notes'],
  ['src/pages/blog/tarkov-cheat-features-explained.astro', 'Settings tour'],
];

for (const [rel, label] of blogUpdates) {
  let s = fs.readFileSync(path.join(root, rel), 'utf8');
  s = s.replace(/\{ name: '[^']+', path \},\s*\n\];/, `{ name: '${label}', path },\n];`);
  s = s.replace(/headline: '[^']+'/, `headline: '${label}'`);
  s = s.replace(
    /shots=\{[\s\S]*?\}\s*\n\s*jsonLd=/,
    `shots={[
    { src: TARKOV_PRODUCT_IMAGES.heroArt.src, alt: TARKOV_PRODUCT_IMAGES.heroArt.alt },
    { src: TARKOV_PRODUCT_IMAGES.menuVisuals.src, alt: TARKOV_PRODUCT_IMAGES.menuVisuals.alt },
    { src: TARKOV_PRODUCT_IMAGES.menuWorld.src, alt: TARKOV_PRODUCT_IMAGES.menuWorld.alt },
  ]}
  jsonLd=`,
  );
  fs.writeFileSync(path.join(root, rel), s);
}

const forumUpdates = [
  ['src/pages/forum/threads/tarkov-raid-vs-arena-key.astro', 'Mode keys question', 'Thread: Mode keys | Site Shell'],
  ['src/pages/forum/threads/cloud-dma-single-pc.astro', 'Single machine setup', 'Thread: Single machine setup | Site Shell'],
  ['src/pages/forum/threads/tarkov-windows-requirements.astro', 'OS requirements', 'Thread: OS requirements | Site Shell'],
  ['src/pages/forum/threads/tarkov-delivery-support.astro', 'Delivery and support', 'Thread: Delivery & support | Site Shell'],
];

for (const [rel, crumb, schemaName] of forumUpdates) {
  let s = fs.readFileSync(path.join(root, rel), 'utf8');
  s = s.replace(/\{ name: '[^']+', path \},\s*\n\];/, `{ name: '${crumb}', path },\n];`);
  s = s.replace(/name: '[^']+',\n\s+text:/, `name: '${schemaName}',\n      text:`);
  s = s.replace(/author: 'Tarkov Hacks Community'/, "author: 'Site Shell Community'");
  s = s.replace(
    /shots=\{[\s\S]*?\}\s*\n\s*jsonLd=/,
    `shots={[
    { src: DESTINY_PRODUCT_IMAGES.gameplayEsp.src, alt: DESTINY_PRODUCT_IMAGES.gameplayEsp.alt },
    { src: DESTINY_PRODUCT_IMAGES.menuVisuals.src, alt: DESTINY_PRODUCT_IMAGES.menuVisuals.alt },
  ]}
  jsonLd=`,
  );
  fs.writeFileSync(path.join(root, rel), s);
}

console.log('Patched blog and forum astro wrappers.');
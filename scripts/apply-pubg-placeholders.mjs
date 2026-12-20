/**
 * Replace marketing copy with PUBG-themed placeholders and generate
 * public/images/pubg/*.webp stand-ins until final assets arrive.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const contentRoot = path.join(root, 'content', 'pages');
const imgDir = path.join(root, 'public', 'images', 'pubg');
const widths = [320, 400, 512, 640, 960, 1200, 1600, 1920];

const cta = '[Continue to checkout](AFFILIATE_LINK_PLACEHOLDER)';

const IMAGE_NAMES = [
  'hero-banner',
  'menu-visuals',
  'menu-aimbot',
  'menu-exploits',
  'menu-misc-cloud',
  'menu-world',
  'menu-misc-keys',
  'gameplay-tracers-a',
  'gameplay-tracers-b',
  'gameplay-night-esp',
  'gameplay-entity-overlay',
  'gameplay-jungle-radar',
  'gameplay-valley-esp',
  'gameplay-combat-showcase',
];

function writeMd(rel, body) {
  const file = path.join(contentRoot, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, body.trim() + '\n', 'utf8');
}

const productTemplate = ({ title, description, slug, h1, name }) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

Placeholder copy for **${name}** on PUBG. Replace this markdown and gallery images before launch.

## Feature group A

- Placeholder control one
- Placeholder control two
- Placeholder control three
- Placeholder control four

## Feature group B

- Placeholder toggle one
- Placeholder toggle two
- Placeholder toggle three

## Access plans

**Monthly**

- Period: 30 days
- Price: $PLACEHOLDER

**Lifetime**

- Period: Unlimited
- Price: $PLACEHOLDER

## Questions

**Is this final copy?**

No. Text, pricing, and screenshots are placeholders for PUBG content.

## Image alt-text suggestions

1. PUBG placeholder screenshot — hero frame (replace before launch).
2. PUBG placeholder screenshot — settings panel (replace before launch).
3. PUBG placeholder screenshot — gameplay overlay (replace before launch).

${cta}
`;

const articleTemplate = ({ title, description, slug, h1 }) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

Placeholder PUBG guide. Replace sections and images when final copy is ready.

## Overview

Neutral placeholder paragraph for a PUBG-related topic.

## Details

- Placeholder point one
- Placeholder point two
- Placeholder point three

## Summary

See the [primary PUBG product](/pubg-esp-cheat/) for the main listing.

## Image alt-text suggestions

1. PUBG placeholder guide figure A (replace before launch).
2. PUBG placeholder guide figure B (replace before launch).

${cta}
`;

const forumTemplate = ({ title, description, slug, h1, thread }) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

${thread ? 'Placeholder PUBG community thread starter.\n\n## First reply\n\nPlaceholder reply with a link to [Cloud DMA for PUBG](/cloud-dma-for-pubg/).\n' : 'Placeholder PUBG forum index.\n'}

## Image alt-text suggestions

1. PUBG placeholder forum visual (replace before launch).
2. PUBG placeholder thread thumbnail (replace before launch).

${thread ? '' : cta}
`;

const pages = {
  'home.md': `---
title: "PUBG Hacks | Placeholder homepage"
description: "Placeholder homepage for PUBG product info, guides, forum, and checkout."
slug: "/"
---

# PUBG hacks — content placeholder

This homepage uses **placeholder** PUBG marketing text. Replace copy and images in \`content/pages/\` and \`public/images/pubg/\`.

## Primary product

Visit the [PUBG ESP cheat hub](/pubg-esp-cheat/) for the main product layout.

## Related utilities

- [HWID spoofer](/products/hwid-spoofer/)
- [Cloud DMA](/products/cloud-dma/)
- [Skin changer](/products/skin-changer-cheats/)

## Guides and community

- [Guides index](/blog/)
- [Forum index](/forum/)

## Image alt-text suggestions

1. PUBG placeholder hero image (replace before launch).
2. PUBG placeholder secondary gallery frame (replace before launch).

${cta}
`,
  'pubg-esp-cheat.md': productTemplate({
    title: 'PUBG ESP Cheat | Placeholder listing',
    description: 'Placeholder PUBG ESP product page — replace modules, plans, and screenshots.',
    slug: '/pubg-esp-cheat/',
    h1: 'PUBG ESP cheat',
    name: 'PUBG ESP cheat',
  }),
  'cloud-dma-for-pubg.md': productTemplate({
    title: 'Cloud DMA for PUBG | Placeholder listing',
    description: 'Placeholder Cloud DMA page for PUBG setups.',
    slug: '/cloud-dma-for-pubg/',
    h1: 'Cloud DMA for PUBG',
    name: 'Cloud DMA for PUBG',
  }),
  'about.md': articleTemplate({
    title: 'About | PUBG Hacks placeholder',
    description: 'Placeholder about page for the PUBG site shell.',
    slug: '/about/',
    h1: 'About this site',
  }),
  'faq.md': `---
title: "FAQ | PUBG Hacks placeholder"
description: "Placeholder frequently asked questions for PUBG listings and checkout."
slug: "/faq/"
---

# Frequently asked questions

Placeholder PUBG FAQ — replace before launch.

## Checkout

**Do buy buttons work?**

Yes. They use the same on-site checkout flow.

**Are prices final?**

No. Amounts are placeholders.

## Image alt-text suggestions

1. PUBG placeholder FAQ header (replace before launch).

${cta}
`,
  'blog.md': articleTemplate({
    title: 'PUBG guides | Placeholder hub',
    description: 'Placeholder guides index for PUBG articles.',
    slug: '/blog/',
    h1: 'PUBG guides hub',
  }),
  'forum.md': forumTemplate({
    title: 'PUBG forum | Placeholder hub',
    description: 'Placeholder forum hub for PUBG discussions.',
    slug: '/forum/',
    h1: 'PUBG community forum',
    thread: false,
  }),
};

Object.assign(pages, {
  'products/hwid-spoofer.md': productTemplate({
    title: 'HWID spoofer | PUBG placeholder',
    description: 'Placeholder HWID spoofer page.',
    slug: '/products/hwid-spoofer/',
    h1: 'HWID spoofer (placeholder)',
    name: 'HWID spoofer',
  }),
  'products/cloud-dma.md': productTemplate({
    title: 'Cloud DMA | PUBG placeholder',
    description: 'Placeholder Cloud DMA product page.',
    slug: '/products/cloud-dma/',
    h1: 'Cloud DMA (placeholder)',
    name: 'Cloud DMA',
  }),
  'products/skin-changer-cheats.md': productTemplate({
    title: 'Skin changer | PUBG placeholder',
    description: 'Placeholder skin changer page.',
    slug: '/products/skin-changer-cheats/',
    h1: 'Skin changer (placeholder)',
    name: 'Skin changer',
  }),
  'products/game-accounts.md': productTemplate({
    title: 'Game accounts | PUBG placeholder',
    description: 'Placeholder accounts listing.',
    slug: '/products/game-accounts/',
    h1: 'Game accounts (placeholder)',
    name: 'Game accounts',
  }),
});

const blogSlugs = [
  ['blog/index.md', 'PUBG guides hub', '/blog/', 'PUBG guides hub'],
  ['blog/what-is-pubg-esp.md', 'What is PUBG ESP?', '/blog/what-is-pubg-esp/', 'What is PUBG ESP?'],
  ['blog/pubg-esp-vs-radar.md', 'PUBG ESP vs radar', '/blog/pubg-esp-vs-radar/', 'PUBG ESP vs radar'],
  ['blog/what-is-cloud-dma.md', 'What is Cloud DMA?', '/blog/what-is-cloud-dma/', 'What is Cloud DMA?'],
  ['blog/pubg-modes-overview.md', 'PUBG modes overview', '/blog/pubg-modes-overview/', 'PUBG modes overview'],
  ['blog/pubg-settings-tour.md', 'PUBG settings tour', '/blog/pubg-settings-tour/', 'PUBG settings tour'],
];

for (const [file, title, slug, h1] of blogSlugs) {
  pages[file] = articleTemplate({
    title: `${title} | Placeholder`,
    description: `Placeholder PUBG article: ${title}.`,
    slug,
    h1,
  });
}

const forumThreads = [
  ['forum/index.md', 'PUBG forum hub', '/forum/', 'PUBG forum hub', false],
  ['forum/pubg-access-keys.md', 'PUBG access keys', '/forum/threads/pubg-access-keys/', 'Access keys question', true],
  ['forum/cloud-dma-single-pc.md', 'Cloud DMA single PC', '/forum/threads/cloud-dma-single-pc/', 'Single PC setup', true],
  ['forum/pubg-windows-requirements.md', 'PUBG Windows requirements', '/forum/threads/pubg-windows-requirements/', 'Windows requirements', true],
  ['forum/pubg-delivery-support.md', 'PUBG delivery support', '/forum/threads/pubg-delivery-support/', 'Delivery and support', true],
  ['forum/pubg-ban-risk.md', 'PUBG ban risk', '/forum/threads/pubg-ban-risk/', 'Ban risk discussion', true],
  ['forum/pubg-after-update.md', 'PUBG after update', '/forum/threads/pubg-after-update/', 'After game update', true],
  ['forum/esp-not-working.md', 'ESP not working', '/forum/threads/esp-not-working/', 'ESP troubleshooting', true],
];

for (const [file, title, slug, h1, thread] of forumThreads) {
  pages[file] = forumTemplate({
    title: `${title} | Placeholder`,
    description: `Placeholder PUBG forum: ${title}.`,
    slug,
    h1,
    thread,
  });
}

for (const [rel, body] of Object.entries(pages)) {
  writeMd(rel, body);
}

async function makeImage(baseName, label) {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <rect width="1920" height="1080" fill="#141820"/>
  <rect x="80" y="80" width="1760" height="920" rx="20" fill="#1e2430" stroke="#4a5568" stroke-width="3"/>
  <text x="960" y="500" text-anchor="middle" fill="#a0aec0" font-family="system-ui,sans-serif" font-size="42">PUBG placeholder</text>
  <text x="960" y="560" text-anchor="middle" fill="#718096" font-family="system-ui,sans-serif" font-size="28">${label}</text>
</svg>`;
  const buf = Buffer.from(svg);
  fs.mkdirSync(imgDir, { recursive: true });
  await sharp(buf).resize(1920, 1080).webp({ quality: 78 }).toFile(path.join(imgDir, `${baseName}.webp`));
  for (const w of widths) {
    const h = Math.round((w * 9) / 16);
    await sharp(buf).resize(w, h).webp({ quality: 72 }).toFile(path.join(imgDir, `${baseName}-${w}.webp`));
  }
}

for (const name of IMAGE_NAMES) {
  await makeImage(name, name);
}

console.log(`Wrote ${Object.keys(pages).length} markdown files and ${IMAGE_NAMES.length} PUBG placeholder image sets.`);
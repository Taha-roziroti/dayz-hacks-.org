/**
 * One-shot: generic placeholder copy in content/pages + placeholder WebP variants.
 * Layout routes and checkout wiring are unchanged.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const contentRoot = path.join(root, 'content', 'pages');
const imgDir = path.join(root, 'public', 'images', 'placeholder');
const widths = [320, 400, 512, 640, 960, 1200, 1600, 1920];

function writeMd(rel, body) {
  const file = path.join(contentRoot, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, body.trim() + '\n', 'utf8');
}

const cta = '[Continue to checkout](AFFILIATE_LINK_PLACEHOLDER)';

const productTemplate = ({ title, description, slug, h1, name }) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

This is placeholder copy for **${name}**. The page keeps the same layout, galleries, and checkout behavior as the production shell.

## Module group A

Sample bullets stand in for a feature list.

- Control alpha
- Control beta
- Control gamma
- Control delta

## Module group B

Another block of neutral options.

- Toggle one
- Toggle two
- Toggle three
- Toggle four

## Module group C

Short notes that preserve reading rhythm on long pages.

- Filter preset A
- Filter preset B
- Distance slider
- Color theme slot

## Access plans

**Monthly**

- Period: 30 days
- Price: $9.99

**Lifetime**

- Period: Unlimited
- Price: $29.99

Both plans share the same placeholder feature list.

## Questions

**What is this page?**

A design template product listing with neutral text and images.

**Does checkout still work?**

Yes. Buy buttons use the same on-site checkout paths.

## Image alt-text suggestions

1. Placeholder screenshot — panel one.
2. Placeholder screenshot — panel two.
3. Placeholder screenshot — panel three.

${cta}
`;

const pages = {
  'home.md': `---
title: "Demo Catalog | Site Shell"
description: "Placeholder homepage for the site shell: product hubs, guides, forum links, and checkout wiring."
slug: "/"
---

# Site shell homepage

This homepage uses neutral placeholder text. Navigation, product grids, galleries, and checkout chooser behavior are unchanged.

## Primary product hub

The main [product listing](/products/escape-from-tarkov-cheats/) demonstrates the two-column article layout and image gallery slots.

## Related listings

Browse related placeholder products:

- [Utility listing](/products/hwid-spoofer/)
- [Hardware listing](/products/cloud-dma/)
- [Cosmetic listing](/products/skin-changer-cheats/)
- [Accounts listing](/products/game-accounts/)

## Guides hub

The [guides index](/blog/) shows article cards and interior layouts with placeholder prose.

## Community hub

The [forum index](/forum/) lists discussion threads with the same typography and spacing as production.

## Image alt-text suggestions

1. Placeholder hero frame.
2. Placeholder inline gallery frame.

${cta}
`,
  'about.md': `---
title: "About | Site Shell"
description: "Placeholder about page describing the neutral site shell and checkout flow."
slug: "/about/"
---

# About this shell

This site is a **layout and functionality demo**. Copy, screenshots, and pricing are intentionally generic.

## What stayed the same

Routing, responsive layout, buy buttons, checkout chooser, and forum/blog templates.

## What changed

All marketing text and product imagery were replaced with placeholders.

## Image alt-text suggestions

1. Placeholder brand frame.
2. Placeholder overview frame.

${cta}
`,
  'faq.md': `---
title: "FAQ | Site Shell"
description: "Placeholder frequently asked questions for the demo catalog and checkout flow."
slug: "/faq/"
---

# Frequently asked questions

Neutral answers for the demo shell. Update before launch.

## Checkout

**Do buy buttons work?**

They route through the same on-site checkout hops as before.

**Are prices real?**

No. Listed amounts are placeholders ($9.99 / $29.99).

## Content

**Can I edit copy?**

Yes. Markdown under \`content/pages/\` feeds each route.

## Image alt-text suggestions

1. Placeholder FAQ header.
2. Placeholder FAQ illustration.

${cta}
`,
};

Object.assign(pages, {
  'products/escape-from-tarkov-cheats.md': productTemplate({
    title: 'Product Alpha | Demo Listing',
    description: 'Placeholder primary product page with sample modules, plans, and checkout CTA.',
    slug: '/products/escape-from-tarkov-cheats/',
    h1: 'Product Alpha',
    name: 'Product Alpha',
  }),
  'products/hwid-spoofer.md': productTemplate({
    title: 'Utility Tool | Demo Listing',
    description: 'Placeholder utility product page with sample options and access plans.',
    slug: '/products/hwid-spoofer/',
    h1: 'Utility tool listing',
    name: 'Utility tool',
  }),
  'products/cloud-dma.md': productTemplate({
    title: 'Hardware path | Demo Listing',
    description: 'Placeholder hardware-oriented product page with sample requirements text.',
    slug: '/products/cloud-dma/',
    h1: 'Hardware path listing',
    name: 'Hardware path',
  }),
  'products/skin-changer-cheats.md': productTemplate({
    title: 'Cosmetic tool | Demo Listing',
    description: 'Placeholder cosmetic product page with sample feature bullets.',
    slug: '/products/skin-changer-cheats/',
    h1: 'Cosmetic tool listing',
    name: 'Cosmetic tool',
  }),
  'products/game-accounts.md': productTemplate({
    title: 'Accounts listing | Demo',
    description: 'Placeholder accounts product page with sample categories and plans.',
    slug: '/products/game-accounts/',
    h1: 'Accounts listing',
    name: 'Accounts',
  }),
});

const articleTemplate = ({ title, description, slug, h1 }) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

Placeholder guide text. Section headings and gallery slots match the live template.

## Overview

Lorem-style paragraph one explains a concept in neutral language.

## Details

- Point one
- Point two
- Point three

## Summary

Closing paragraph with a link to the [primary product](/products/escape-from-tarkov-cheats/).

## Image alt-text suggestions

1. Placeholder guide figure A.
2. Placeholder guide figure B.

${cta}
`;

const blogArticles = [
  ['blog/index.md', 'Guides hub | Site Shell', 'Placeholder guides index with article listings.', '/blog/', 'Guides hub'],
  ['blog/what-is-tarkov-esp.md', 'Guide: Overlay basics | Site Shell', 'Placeholder article about overlay terminology.', '/blog/what-is-tarkov-esp/', 'Overlay basics'],
  ['blog/tarkov-esp-vs-radar.md', 'Guide: Overlay vs radar | Site Shell', 'Placeholder comparison article.', '/blog/tarkov-esp-vs-radar/', 'Overlay vs radar'],
  ['blog/what-is-cloud-dma.md', 'Guide: Remote hardware | Site Shell', 'Placeholder hardware explainer.', '/blog/what-is-cloud-dma/', 'Remote hardware path'],
  ['blog/tarkov-raids-vs-arena.md', 'Guide: Mode access | Site Shell', 'Placeholder article on access scopes.', '/blog/tarkov-raids-vs-arena/', 'Mode access notes'],
  ['blog/tarkov-cheat-features-explained.md', 'Guide: Settings tour | Site Shell', 'Placeholder walkthrough of settings groups.', '/blog/tarkov-cheat-features-explained/', 'Settings tour'],
];

for (const [file, title, description, slug, h1] of blogArticles) {
  pages[file] = articleTemplate({ title, description, slug, h1 });
}

const forumTemplate = ({ title, description, slug, h1, thread }) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

${thread ? 'Placeholder forum thread starter. Replies use the same typography as production.\n\n## First reply\n\nNeutral reply text with a link to the [hardware listing](/products/cloud-dma/).\n' : 'Placeholder forum index. Thread cards and layouts are unchanged.\n'}

## Image alt-text suggestions

1. Placeholder forum visual.
2. Placeholder thread thumbnail.

${thread ? '' : cta}
`;

pages['forum/index.md'] = forumTemplate({
  title: 'Community forum | Site Shell',
  description: 'Placeholder forum hub listing discussions.',
  slug: '/forum/',
  h1: 'Community forum',
  thread: false,
});

const forums = [
  ['forum/tarkov-raid-vs-arena-key.md', 'Thread: Mode keys | Site Shell', 'Placeholder thread about access keys.', '/forum/threads/tarkov-raid-vs-arena-key/', 'Mode keys question'],
  ['forum/cloud-dma-single-pc.md', 'Thread: Single machine setup | Site Shell', 'Placeholder thread about hardware setup.', '/forum/threads/cloud-dma-single-pc/', 'Single machine setup'],
  ['forum/tarkov-windows-requirements.md', 'Thread: OS requirements | Site Shell', 'Placeholder thread about OS settings.', '/forum/threads/tarkov-windows-requirements/', 'OS requirements'],
  ['forum/tarkov-delivery-support.md', 'Thread: Delivery & support | Site Shell', 'Placeholder thread about delivery.', '/forum/threads/tarkov-delivery-support/', 'Delivery and support'],
];

for (const [file, title, description, slug, h1] of forums) {
  pages[file] = forumTemplate({ title, description, slug, h1, thread: true });
}

for (const [rel, body] of Object.entries(pages)) {
  writeMd(rel, body);
}

async function makePlaceholders() {
  fs.mkdirSync(imgDir, { recursive: true });
  const baseSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <rect width="1920" height="1080" fill="#1a1524"/>
  <rect x="120" y="120" width="1680" height="840" rx="24" fill="#2a2235" stroke="#6b5b8a" stroke-width="4"/>
  <text x="960" y="540" text-anchor="middle" fill="#c4b5d9" font-family="system-ui,sans-serif" font-size="48">Placeholder</text>
</svg>`;
  for (const w of widths) {
    const h = Math.round((w * 9) / 16);
    const out = path.join(imgDir, `card-${w}.webp`);
    await sharp(Buffer.from(baseSvg)).resize(w, h).webp({ quality: 72 }).toFile(out);
  }
  await sharp(Buffer.from(baseSvg)).resize(1920, 1080).webp({ quality: 78 }).toFile(path.join(imgDir, 'card.webp'));
  console.log(`Wrote placeholder images to public/images/placeholder/ (${widths.length + 1} files)`);
}

await makePlaceholders();
console.log(`Wrote ${Object.keys(pages).length} markdown files under content/pages/`);
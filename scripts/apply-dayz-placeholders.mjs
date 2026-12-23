/**
 * Replace marketing copy with DayZ-themed placeholders and generate
 * public/images/dayz/*.webp stand-ins until final assets arrive.
 * Page routes, layout shell, and checkout wiring stay unchanged.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const contentRoot = path.join(root, 'content', 'pages');
const imgDir = path.join(root, 'public', 'images', 'dayz');
const widths = [320, 400, 512, 640, 960, 1200, 1600, 1920];

const ctaFor = (label) => `[Continue to checkout — ${label}](AFFILIATE_LINK_PLACEHOLDER)`;
const HUB = '/pubg-mobile-cheats/';
const CLOUD = '/cloud-dma/';

/** hero-banner is managed by scripts/import-dayz-hero.mjs — omit here. */
const IMAGE_NAMES = [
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

const productTemplate = ({ title, description, slug, h1, name, blurb, ctaLabel }) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

${blurb}

## Feature group A

- ${name}: placeholder player overlay controls
- ${name}: placeholder loot and container highlights
- ${name}: placeholder distance and name tags
- ${name}: placeholder team and threat filters

## Feature group B

- ${name}: placeholder aim-assist toggles
- ${name}: placeholder world ESP options
- ${name}: placeholder misc module slots

## Access plans

**Monthly**

- Period: 30 days
- Price: $PLACEHOLDER (${name})

**Lifetime**

- Period: Unlimited
- Price: $PLACEHOLDER (${name})

## Questions

**Is this final copy for ${name}?**

No. Text, pricing, and screenshots for **${name}** are placeholders until DayZ launch copy replaces this page.

## Image alt-text suggestions

1. ${name} — DayZ placeholder hero frame (replace before launch).
2. ${name} — DayZ placeholder settings panel (replace before launch).
3. ${name} — DayZ placeholder gameplay overlay (replace before launch).

${ctaFor(ctaLabel ?? name)}
`;

const articleTemplate = ({
  title,
  description,
  slug,
  h1,
  overview,
  seeLink,
  detailOne,
  detailTwo,
  detailThree,
  altA,
  altB,
  ctaLabel,
  introLine,
}) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

${introLine}

## Overview

${overview}

## Details

- ${detailOne}
- ${detailTwo}
- ${detailThree}

## Summary

${seeLink}

## Image alt-text suggestions

1. ${altA}
2. ${altB}

${ctaFor(ctaLabel ?? h1)}
`;

const forumTemplate = ({ title, description, slug, h1, opener, reply, altA, altB, ctaLabel }) => `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

${opener}

${reply ? `## First reply\n\n${reply}\n` : ''}

## Image alt-text suggestions

1. ${altA}
2. ${altB}

${reply ? '' : ctaFor(ctaLabel ?? h1)}
`;

const pages = {
  'index.md': `---
title: "DayZ Hacks | Placeholder homepage"
description: "Placeholder homepage for DayZ product info, guides, forum, and checkout."
slug: "/"
---

# DayZ hacks — content placeholder

This homepage uses **placeholder** DayZ marketing text. Replace copy and images in \`content/pages/\` and \`public/images/dayz/\`.

## Primary product

Visit the [DayZ cheats hub](${HUB}) for the main product layout.

## Related utilities

- [HWID spoofer](/products/hwid-spoofer/)
- [Cloud DMA](${CLOUD})
- [Skin changer](/products/skin-changer-cheats/)

## Guides and community

- [Guides index](/blog/)
- [Forum index](/forum/)

## Image alt-text suggestions

1. DayZ placeholder hero image (replace before launch).
2. DayZ placeholder secondary gallery frame (replace before launch).

${ctaFor('homepage')}
`,
  'pubg-mobile-cheats.md': productTemplate({
    title: 'DayZ Cheats | Placeholder listing',
    description: 'Placeholder DayZ cheat product page — replace modules, plans, and screenshots.',
    slug: HUB,
    h1: 'DayZ cheats (placeholder)',
    name: 'DayZ cheats',
    blurb:
      'Placeholder copy for **DayZ cheats** on this site shell. Feature names, pricing, and gallery shots will be replaced when you supply final content.',
    ctaLabel: 'DayZ cheats hub',
  }),
  'cloud-dma.md': productTemplate({
    title: 'Cloud DMA | DayZ placeholder',
    description: 'Placeholder Cloud DMA page for DayZ-related setups.',
    slug: CLOUD,
    h1: 'Cloud DMA (placeholder)',
    name: 'Cloud DMA',
    blurb:
      'Placeholder **Cloud DMA** listing framed for DayZ players. Replace requirements, setup steps, and screenshots before launch.',
    ctaLabel: 'Cloud DMA',
  }),
  'about.md': articleTemplate({
    title: 'About | DayZ Hacks placeholder',
    description: 'Placeholder about page for the DayZ site shell.',
    slug: '/about/',
    h1: 'About this site',
    overview:
      'This about page holds neutral placeholder text for a DayZ hacks catalog. The layout and checkout paths match production wiring.',
    seeLink: `See the [DayZ cheats hub](${HUB}) for the primary product placeholder.`,
    detailOne: 'About page placeholder detail — site mission',
    detailTwo: 'About page placeholder detail — content policy',
    detailThree: 'About page placeholder detail — support channels',
    altA: 'About page — DayZ placeholder banner',
    altB: 'About page — DayZ placeholder inline figure',
    ctaLabel: 'about page',
    introLine: 'About-page shell copy for the DayZ catalog (placeholder).',
  }),
  'faq.md': `---
title: "FAQ | DayZ Hacks placeholder"
description: "Placeholder frequently asked questions for DayZ listings and checkout."
slug: "/faq/"
---

# Frequently asked questions

Placeholder DayZ FAQ — replace before launch.

## Checkout

**Do buy buttons work?**

Yes. They use the same on-site checkout flow.

**Are prices final?**

No. Amounts are placeholders until you provide real plans.

## Image alt-text suggestions

1. DayZ placeholder FAQ header (replace before launch).

${ctaFor('FAQ')}
`,
  'blog.md': `---
title: "DayZ guides | Placeholder hub"
description: "Placeholder guides index for DayZ articles."
slug: "/blog/"
---

# DayZ guides hub

Guides index placeholder for DayZ topics — article routes stay wired; swap markdown when ready.

## Overview

The guides section lists placeholder DayZ topics. Each linked article keeps the production article layout until you add real guides.

## Listed guide placeholders

- Compatibility and client notes
- ESP overview for DayZ
- Cloud DMA explainer
- Platform comparison slot
- Aim module overview
- Ban-risk disclaimer slot

## Next step

Browse the [DayZ cheats hub](${HUB}) for the main product placeholder.

## Image alt-text suggestions

1. Guides hub — DayZ placeholder hero
2. Guides hub — DayZ placeholder thumbnail grid

${ctaFor('guides hub')}
`,
  'forum.md': forumTemplate({
    title: 'DayZ forum | Placeholder hub',
    description: 'Placeholder forum hub for DayZ discussions.',
    slug: '/forum/',
    h1: 'DayZ community forum',
    opener: 'Placeholder forum index for DayZ setup notes and release-day questions.',
    reply: '',
    altA: 'Forum hub — DayZ placeholder header art',
    altB: 'Forum hub — DayZ placeholder topic list graphic',
    ctaLabel: 'forum hub',
  }),
};

Object.assign(pages, {
  'products/hwid-spoofer.md': productTemplate({
    title: 'HWID spoofer | DayZ placeholder',
    description: 'Placeholder HWID spoofer page.',
    slug: '/products/hwid-spoofer/',
    h1: 'HWID spoofer (placeholder)',
    name: 'HWID spoofer',
    blurb: 'Utility placeholder page — not DayZ-specific gameplay copy. Replace before listing a real spoofer offer.',
    ctaLabel: 'HWID spoofer utility',
  }),
  'products/skin-changer-cheats.md': productTemplate({
    title: 'Skin changer | DayZ placeholder',
    description: 'Placeholder skin changer page.',
    slug: '/products/skin-changer-cheats/',
    h1: 'Skin changer (placeholder)',
    name: 'Skin changer',
    blurb: 'Utility placeholder; final DayZ-related positioning TBD when you supply copy.',
    ctaLabel: 'skin changer utility',
  }),
  'products/game-accounts.md': productTemplate({
    title: 'Game accounts | DayZ placeholder',
    description: 'Placeholder accounts listing.',
    slug: '/products/game-accounts/',
    h1: 'Game accounts (placeholder)',
    name: 'Game accounts',
    blurb: 'Placeholder accounts catalog entry. Replace with approved DayZ account policy copy if needed.',
    ctaLabel: 'game accounts utility',
  }),
  'products/cloud-dma.md': productTemplate({
    title: 'Cloud DMA | DayZ placeholder (products path)',
    description: 'Placeholder Cloud DMA product page under /products/.',
    slug: '/products/cloud-dma/',
    h1: 'Cloud DMA (placeholder)',
    name: 'Cloud DMA',
    blurb: 'Orphan products-path placeholder. Live Cloud DMA content is on the canonical cloud-dma route.',
    ctaLabel: 'Cloud DMA products path',
  }),
});

const blogArticles = [
  [
    'blog/pubg-mobile-emulator-compatibility.md',
    'DayZ compatibility notes | Placeholder',
    '/blog/pubg-mobile-emulator-compatibility/',
    'DayZ compatibility (placeholder)',
    'Placeholder notes on hardware and client compatibility for DayZ modules — replace with verified requirements.',
  ],
  [
    'blog/what-is-pubg-mobile-esp.md',
    'What is DayZ ESP? | Placeholder',
    '/blog/what-is-pubg-mobile-esp/',
    'What is DayZ ESP? (placeholder)',
    'Defines ESP in neutral terms for DayZ survivors. Final feature explanations and screenshots go here later.',
  ],
  [
    'blog/what-is-cloud-dma.md',
    'What is Cloud DMA? | Placeholder',
    '/blog/what-is-cloud-dma/',
    'What is Cloud DMA? (placeholder)',
    'Explains Cloud DMA at a high level for readers comparing setups with the DayZ product listing.',
  ],
  [
    'blog/pubg-mobile-on-pc-vs-mobile.md',
    'DayZ platform notes | Placeholder',
    '/blog/pubg-mobile-on-pc-vs-mobile/',
    'DayZ platform notes (placeholder)',
    'Placeholder comparison slot for DayZ client platforms — edit when you define supported environments.',
  ],
  [
    'blog/pubg-mobile-aimbot-explained.md',
    'DayZ aimbot explained | Placeholder',
    '/blog/pubg-mobile-aimbot-explained/',
    'DayZ aimbot explained (placeholder)',
    'Placeholder article for aim-assist concepts on DayZ. Replace with approved module documentation.',
  ],
  [
    'blog/pubg-mobile-cheat-ban-risk.md',
    'DayZ cheat ban risk | Placeholder',
    '/blog/pubg-mobile-cheat-ban-risk/',
    'DayZ cheat ban risk (placeholder)',
    'Neutral placeholder on account risk and anti-cheat policy for DayZ — not legal advice; replace with your disclaimer.',
  ],
];

for (const [file, title, slug, h1, overview] of blogArticles) {
  const slugKey = slug.replace(/\//g, ' ').trim();
  pages[file] = articleTemplate({
    title,
    description: `Placeholder DayZ article: ${h1}.`,
    slug,
    h1,
    overview,
    seeLink: `Product listing placeholder: [DayZ cheats hub](${HUB}) (${slugKey}).`,
    detailOne: `${h1} — placeholder detail A`,
    detailTwo: `${h1} — placeholder detail B`,
    detailThree: `${h1} — placeholder detail C`,
    altA: `${h1} — DayZ placeholder figure A`,
    altB: `${h1} — DayZ placeholder figure B`,
    ctaLabel: slugKey,
    introLine: `Article shell for **${h1}** (DayZ placeholder).`,
  });
}

const forumThreads = [
  [
    'forum/pubg-mobile-cheats-detected.md',
    'DayZ cheats detected? | Placeholder',
    '/forum/pubg-mobile-cheats-detected/',
    'DayZ cheats detected? (placeholder)',
    'Placeholder thread starter about detection concerns on DayZ.',
    'Placeholder reply linking to the [Cloud DMA hub](' + CLOUD + ') for setup context.',
  ],
  [
    'forum/pubg-mobile-cheat-update-issues.md',
    'DayZ after game update | Placeholder',
    '/forum/pubg-mobile-cheat-update-issues/',
    'After a DayZ update (placeholder)',
    'Placeholder thread about downtime or patching after a DayZ game update.',
    'Placeholder support reply — replace with your release-day playbook.',
  ],
  [
    'forum/cloud-dma-activation-issues.md',
    'Cloud DMA activation | Placeholder',
    '/forum/cloud-dma-activation-issues/',
    'Cloud DMA activation issues (placeholder)',
    'Placeholder thread on Cloud DMA activation steps for DayZ-oriented setups.',
    'Placeholder reply with a link to [Cloud DMA](' + CLOUD + ').',
  ],
  [
    'forum/pubg-mobile-esp-not-showing.md',
    'DayZ ESP not showing | Placeholder',
    '/forum/pubg-mobile-esp-not-showing/',
    'ESP not showing (placeholder)',
    'Placeholder troubleshooting thread for missing ESP overlays in DayZ.',
    'Placeholder checklist reply — replace with real support steps.',
  ],
  [
    'forum/pubg-mobile-cheats-on-phone.md',
    'DayZ client requirements | Placeholder',
    '/forum/pubg-mobile-cheats-on-phone/',
    'Client requirements question (placeholder)',
    'Placeholder thread asking which client or OS builds are supported for DayZ tools.',
    'Placeholder answer pointing to the [DayZ cheats hub](' + HUB + ').',
  ],
];

for (const [file, title, slug, h1, opener, reply] of forumThreads) {
  pages[file] = forumTemplate({
    title,
    description: `Placeholder DayZ forum: ${h1}.`,
    slug,
    h1,
    opener,
    reply,
    altA: `${h1} — forum placeholder visual`,
    altB: `${h1} — forum placeholder thumbnail`,
    ctaLabel: h1,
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
  <text x="960" y="500" text-anchor="middle" fill="#a0aec0" font-family="system-ui,sans-serif" font-size="42">DayZ placeholder</text>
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

/** User-facing labels in thin Astro wrappers (preserve URL paths). */
const astroReplacements = [
  [/PUBG Mobile cheats/g, 'DayZ cheats'],
  [/PUBG Mobile guides/g, 'DayZ guides'],
  [/PUBG hacks forum/g, 'DayZ hacks forum'],
  [/PUBG community/g, 'DayZ community'],
  [/Choose a PUBG Mobile product/g, 'Choose a DayZ product'],
  [/PUBG Mobile emulator compatibility/g, 'DayZ compatibility (placeholder)'],
  [/What is ESP in PUBG Mobile\?/g, 'What is DayZ ESP? (placeholder)'],
  [/PUBG Mobile aimbot explained/g, 'DayZ aimbot explained (placeholder)'],
  [/PUBG Mobile cheat ban risk/g, 'DayZ cheat ban risk (placeholder)'],
  [/PUBG Mobile on PC vs mobile/g, 'DayZ platform notes (placeholder)'],
  [/PUBG Mobile cheats detected\?/g, 'DayZ cheats detected? (placeholder)'],
  [/ESP in PUBG Mobile/g, 'DayZ ESP (placeholder)'],
  [/What is ESP in PUBG Mobile\?/g, 'What is DayZ ESP? (placeholder)'],
];

function walkAstro(dir) {
  const files = [];
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walkAstro(full, files);
    else if (name.endsWith('.astro')) files.push(full);
  }
  return files;
}

let astroPatched = 0;
for (const file of walkAstro(path.join(root, 'src', 'pages'))) {
  let text = fs.readFileSync(file, 'utf8');
  let next = text;
  for (const [re, rep] of astroReplacements) {
    next = next.replace(re, rep);
  }
  if (next !== text) {
    fs.writeFileSync(file, next, 'utf8');
    astroPatched++;
  }
}

console.log(
  `Wrote ${Object.keys(pages).length} markdown files, ${IMAGE_NAMES.length} DayZ image sets, patched ${astroPatched} Astro wrappers.`,
);
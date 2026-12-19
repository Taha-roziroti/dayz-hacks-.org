import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const assets = path.join(
  process.env.USERPROFILE || '',
  '.cursor',
  'projects',
  'd-isle-hack-com',
  'assets',
);

const pairs = [
  ['zadeyo-theisle-1-visuals-9cf345d2-6027-45b2-815c-5954f3f228fc.webp', 'menu-visuals'],
  ['zadeyo-theisle-2-aimbot-31cf3546-bc5b-4bf6-84f9-ffa3ab6b1fce.webp', 'menu-aimbot'],
  ['zadeyo-theisle-3-exploits-1d004b25-f26d-4d67-b1d6-c7fb896a0bfd.webp', 'menu-exploits'],
  ['zadeyo-theisle-4-misc-a0284f0d-d1de-4d57-8c09-f986d7519b2f.webp', 'menu-misc-cloud'],
  ['zadeyo-theisle-2-world-3cb24bd3-7b86-4d5f-8853-73b9ddd4a9a3.webp', 'menu-world'],
  ['zadeyo-theisle-3-misc-30b652d3-445f-4194-8980-7cc6a0983ccc.webp', 'menu-misc-keys'],
  ['the-isle-image-6__1_-70f4ebed-c96e-4cf3-9cce-6b1dd3ac84af.webp', 'gameplay-tracers-a'],
  ['the-isle-image-6-e78a14a4-d19d-4c82-ab59-5f3d8c7fd001.webp', 'gameplay-tracers-b'],
  ['the-isle-image-5-fee5d6fe-5cc1-429a-b67d-a4a476a284e7.webp', 'gameplay-night-esp'],
  ['isle1-9b50594d-1724-4570-bbf6-20d8a9aeb8ec.webp', 'gameplay-entity-overlay'],
  ['jungle-root-hunter-hud-0e975ddd-661f-43e9-89b9-be2878810361.webp', 'gameplay-jungle-radar'],
  [
    'dinosaur-valley-with-tactical-esp-hud-ba8d1209-a8fc-4842-814a-cd813b048005.webp',
    'gameplay-valley-esp',
  ],
  [
    'updated-showcase-the-isle-evrima-cheat-hack-vlone--859816cd-6df2-4424-a82f-21734db87aa8.webp',
    'gameplay-combat-showcase',
  ],
];

const outDir = path.join(process.cwd(), 'public', 'images', 'isle');
const widths = [512, 640, 960];
fs.mkdirSync(outDir, { recursive: true });

for (const [file, slug] of pairs) {
  const src = path.join(assets, file);
  if (!fs.existsSync(src)) {
    console.error('Missing', src);
    process.exit(1);
  }
  const base = path.join(outDir, `${slug}.webp`);
  await sharp(src).webp({ quality: 84 }).toFile(base);
  for (const w of widths) {
    await sharp(src)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(outDir, `${slug}-${w}.webp`));
  }
}

console.log(`Imported ${pairs.length} gallery images to public/images/isle/`);
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const assetsDir =
  process.env.TARKOV_ASSETS_DIR ??
  path.join(root, 'assets');
const outDir = path.join(root, 'public', 'images', 'tarkov');
const widths = [320, 400, 512, 640, 960];

/** Source asset basename (in /assets) -> public base filename without extension */
const MAP = [
  ['zadeyo-escapefromtarkov-3-aimbot-fd8feb17-2582-4518-9cf3-edc84e43a9cd.webp', 'menu-aimbot'],
  ['zadeyo-escapefromtarkov-2-world-4286bd83-6ff6-4095-ad0d-33ce9f16cbd7.webp', 'menu-world'],
  ['zadeyo-escapefromtarkov-3-weapon-cc7d2c9f-2c26-40b6-abff-bb580f013132.webp', 'menu-weapon'],
  ['zadeyo-escapefromtarkov-4-misc-2d949b35-f1b3-4300-9143-30795730f8c4.webp', 'menu-misc'],
  // Full-bleed hero: run scripts/import-hero-wallpaper.mjs (overrides hero-raid from JPG).
  ['images-5407234c-cc1a-45e5-ab30-dbc32392f283.webp', 'hero-raid'],
  ['images-5-d5cf1abc-de5d-4d48-84f5-4bac508ce5c9.webp', 'esp-player'],
  ['images-4-84aa801e-9966-4025-b975-fec1fa1455d5.webp', 'esp-radar'],
  ['images-3-728f2248-117e-4b9c-93b2-f1f9f9ea9459.webp', 'esp-loot'],
  ['i-tried-the-best-tarkov-cheat-3-20-screenshot-127b92bb-83b3-4805-8648-594d54f88399.webp', 'gameplay-esp'],
  ['i-tried-the-best-tarkov-cheat-3-12-screenshot-05c6a06c-6b41-4feb-abbe-10e93d926cb6.webp', 'gameplay-menu'],
  ['i-tried-the-best-tarkov-cheat-2-6-screenshot-a453b83c-55b9-4afe-a31a-b7262eb23c25.webp', 'gameplay-scope'],
  ['gritty-scoped-industrial-corridor-82c027ad-6b1b-42d5-b6b4-a88e116425eb.webp', 'raid-corridor'],
  ['tactical-warehouse-sightline-60a1403b-5c55-4a7d-863f-2d6af1963b06.webp', 'raid-warehouse'],
];

fs.mkdirSync(outDir, { recursive: true });

for (const [file, base] of MAP) {
  const input = path.join(assetsDir, file);
  if (!fs.existsSync(input)) {
    console.warn('Missing asset:', file);
    continue;
  }
  const master = path.join(outDir, `${base}.webp`);
  await sharp(input).webp({ quality: 86, effort: 4 }).toFile(master);
  console.log('Master', path.relative(root, master));
  for (const width of widths) {
    const output = path.join(outDir, `${base}-${width}.webp`);
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(output);
  }
}

console.log('Tarkov image import complete.');
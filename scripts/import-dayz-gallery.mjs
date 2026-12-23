/**
 * Copy supplier DayZ WebP screenshots into public/images/dayz/ (+ responsive widths).
 * Does not overwrite hero-banner (use import-dayz-hero.mjs).
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const assets = path.join(process.env.USERPROFILE || '', '.cursor', 'projects', 'd-dayz-hacks-org', 'assets');
const outDir = path.join(root, 'public', 'images', 'dayz');
const widths = [320, 400, 512, 640, 960, 1200, 1600, 1920];

/** @type {[string, string][]} */
const files = [
  ['zadeyo-dayz-1-visuals-eda07931-463a-4a43-991b-c7a60208e7d8.webp', 'menu-visuals'],
  ['zadeyo-dayz-2-aimbot-0bbce535-78e0-44f0-ad1c-ed56e563e982.webp', 'menu-aimbot'],
  ['zadeyo-dayz-3-misc-1949d4e8-2891-4c16-8d12-80f82b8dc4a4.webp', 'menu-misc-cloud'],
  ['d5-d772a007-119e-49ef-a327-c351bceec3d0.webp', 'gameplay-d5'],
  ['screenshot-2026-12-07-163330-10e6e497-f966-4181-ae6c-578409190c19.webp', 'gameplay-tactical-hill'],
  ['dayz55-d64d63cb-8ae1-4d45-be0f-243bf686b134.webp', 'gameplay-train-loot'],
  ['dayz99-e530199f-46fe-4639-b04c-4958f6a363d9.webp', 'gameplay-cabin-esp'],
  ['screenshot-2026-12-07-163417-148c5877-b35b-471a-9ab1-3fcc87b6bc72.webp', 'gameplay-forest-scope'],
  ['screenshot-2026-12-07-163353-bda864a9-f1c8-4fb1-9445-8cd522deaa39.webp', 'gameplay-building-wire'],
  ['dayz44-dde9474e-8028-4b54-aa9b-31b34e3cf2f2.webp', 'gameplay-compound-esp'],
  ['screenshot-2026-12-07-163215-9b24d6c0-6691-4efb-8925-3bfece07d17c.webp', 'gameplay-field-tags'],
  ['dayz1010-d0aa21cd-c7dd-40d6-a6cb-1519d920391d.webp', 'gameplay-village-loot'],
  ['screenshot-2026-12-07-163302-533f17b6-aa11-4ec3-93a1-df0b9630d123.webp', 'gameplay-ingame-menu'],
  ['screenshot-2026-12-07-163145-bccc4dfe-3664-4284-bb8c-3f1bf2149ca3.webp', 'gameplay-railyard-skeleton'],
  ['screenshot-2026-12-07-163018-03cb6963-69c5-4ca3-b788-da21e12f6ec3.webp', 'gameplay-rail-car-esp'],
];

fs.mkdirSync(outDir, { recursive: true });

async function publish(baseName, sourcePath) {
  const pipeline = sharp(sourcePath).rotate();
  await pipeline
    .clone()
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 86, effort: 4 })
    .toFile(path.join(outDir, `${baseName}.webp`));
  for (const w of widths) {
    await sharp(sourcePath)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(path.join(outDir, `${baseName}-${w}.webp`));
  }
}

let n = 0;
for (const [srcName, baseName] of files) {
  const src = path.join(assets, srcName);
  if (!fs.existsSync(src)) {
    console.error('Missing', src);
    process.exit(1);
  }
  await publish(baseName, src);
  n++;
}

console.log(`Published ${n} DayZ gallery image sets under public/images/dayz/`);
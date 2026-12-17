import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const defaultSrc = path.join(
  process.env.USERPROFILE || '',
  '.cursor',
  'projects',
  'd-tarkov-hacks-org',
  'assets',
  'wp5408730-escape-from-tarkov-wallpapers-5e5010ca-0ec9-4771-9ca0-97b0828f5c09.jpg',
);
const src = process.env.HERO_WALLPAPER_SRC ?? defaultSrc;

if (!fs.existsSync(src)) {
  console.error('import-hero-wallpaper: missing source', src);
  process.exit(1);
}

const outDir = path.join(root, 'public', 'images', 'tarkov');
const publicDir = path.join(root, 'public');
const widths = [320, 400, 512, 640, 960, 1200, 1600, 1920];

fs.mkdirSync(outDir, { recursive: true });

await sharp(src)
  .resize({ width: 1920, withoutEnlargement: true })
  .webp({ quality: 86, effort: 4 })
  .toFile(path.join(outDir, 'hero-raid.webp'));

for (const width of widths) {
  await sharp(src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 4 })
    .toFile(path.join(outDir, `hero-raid-${width}.webp`));
}

await sharp(src)
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, 'og-image-v2.png'));

const meta = await sharp(src).metadata();
console.log(
  `Hero wallpaper → hero-raid (${meta.width ?? '?'}×${meta.height ?? '?'} source), OG og-image-v2.png`,
);
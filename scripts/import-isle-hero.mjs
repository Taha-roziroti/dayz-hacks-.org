/**
 * Import cinematic Isle artwork as full-width hero (responsive WebP variants).
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const source = path.join(
  process.env.USERPROFILE || '',
  '.cursor',
  'projects',
  'd-isle-hack-com',
  'assets',
  '9483704-0eb69a58-54ec-4765-99d9-5d3ce7a9649c.jpg',
);

if (!fs.existsSync(source)) {
  console.error('import-isle-hero: missing source', source);
  process.exit(1);
}

const outDir = path.join(root, 'public', 'images', 'isle');
const publicDir = path.join(root, 'public');
const baseName = 'hero-banner';
/** Matches HERO_IMAGE_WIDTHS + common build breakpoints */
const widths = [320, 400, 512, 640, 960, 1200, 1600, 1920];

fs.mkdirSync(outDir, { recursive: true });

const pipeline = sharp(source).rotate();

await pipeline
  .clone()
  .resize({ width: 1920, withoutEnlargement: true })
  .webp({ quality: 86, effort: 4 })
  .toFile(path.join(outDir, `${baseName}.webp`));

for (const width of widths) {
  await sharp(source)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 4 })
    .toFile(path.join(outDir, `${baseName}-${width}.webp`));
}

await sharp(source)
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .webp({ quality: 85 })
  .toFile(path.join(publicDir, 'og-hero-v2.webp'));

await sharp(source)
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, 'og-image-v2.png'));

const meta = await sharp(source).metadata();
console.log(
  `Isle hero → public/images/isle/${baseName}.webp (+ ${widths.length} widths) from ${meta.width}×${meta.height}`,
);
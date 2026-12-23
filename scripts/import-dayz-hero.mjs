/**
 * Import DayZ cinematic artwork as full-width hero (responsive WebP variants).
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const defaultSource = path.join(
  process.env.USERPROFILE || '',
  '.cursor',
  'projects',
  'd-dayz-hacks-org',
  'assets',
  '1494933-d5ea7353-3169-4a19-a3c0-22fb108c15ed.jpg',
);

const source = process.argv[2] ? path.resolve(process.argv[2]) : defaultSource;

if (!fs.existsSync(source)) {
  console.error('import-dayz-hero: missing source image at', source);
  process.exit(1);
}

const outDir = path.join(root, 'public', 'images', 'dayz');
const baseName = 'hero-banner';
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

const meta = await sharp(source).metadata();
console.log(
  `DayZ hero → public/images/dayz/${baseName}.webp (+ ${widths.length} widths) from ${meta.width}×${meta.height}`,
);
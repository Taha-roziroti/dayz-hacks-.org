/**
 * Import The Isle logo: remove black background → logo-master + favicon set.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const source = path.join(
  process.env.USERPROFILE || '',
  '.cursor',
  'projects',
  'd-isle-hack-com',
  'assets',
  'images-301d5a68-c680-4df5-8e3f-cda86be7d56e.jpg',
);

if (!fs.existsSync(source)) {
  console.error('import-isle-favicon: missing source image at', source);
  process.exit(1);
}

/** Make near-black pixels transparent (keeps white skull artwork). */
async function withTransparentBlack(input, threshold = 36) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (lum <= threshold) {
      data[i + 3] = 0;
    }
  }

  return sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  });
}

const transparentFull = await withTransparentBlack(source, 38);
const trimmed = await transparentFull.clone().trim().png().toBuffer();
const trimmedMeta = await sharp(trimmed).metadata();
const tw = trimmedMeta.width ?? 1;
const th = trimmedMeta.height ?? 1;

/** Skull mark only — drop “THE ISLE” wordmark for legibility at 16–32px. */
const iconHeight = Math.max(1, Math.floor(th * 0.68));
const iconBuffer = await sharp(trimmed)
  .extract({ left: 0, top: 0, width: tw, height: Math.min(iconHeight, th) })
  .trim()
  .png()
  .toBuffer();

const masterPng = path.join(publicDir, 'logo-master.png');
await sharp(iconBuffer)
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9 })
  .toFile(masterPng);

const faviconMaster = sharp(masterPng);
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

await faviconMaster
  .clone()
  .resize(360, 360, { fit: 'contain', background: transparent })
  .png()
  .toFile(path.join(publicDir, 'favicon-v2-360.png'));

await faviconMaster
  .clone()
  .resize(180, 180, { fit: 'contain', background: transparent })
  .png()
  .toFile(path.join(publicDir, 'apple-touch-icon-v2.png'));

await faviconMaster
  .clone()
  .resize(32, 32, { fit: 'contain', background: transparent })
  .png()
  .toFile(path.join(publicDir, 'favicon-v2-32.png'));

await faviconMaster
  .clone()
  .resize(48, 48, { fit: 'contain', background: transparent })
  .png()
  .toFile(path.join(publicDir, 'favicon-v2.ico'));

fs.copyFileSync(path.join(publicDir, 'favicon-v2.ico'), path.join(publicDir, 'favicon.ico'));

const b64 = fs.readFileSync(path.join(publicDir, 'favicon-v2-32.png')).toString('base64');
fs.writeFileSync(
  path.join(publicDir, 'favicon-v2.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" role="img" aria-label="The Isle"><image width="32" height="32" href="data:image/png;base64,${b64}" /></svg>\n`,
);

const logoForOg = await sharp(masterPng)
  .resize(520, 520, { fit: 'contain', background: transparent })
  .png()
  .toBuffer();

await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 4,
    background: { r: 13, g: 10, b: 20, alpha: 1 },
  },
})
  .composite([{ input: logoForOg, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, 'og-image-v2.png'));

console.log('Isle favicon imported:', { trim: { tw, th }, iconHeight });
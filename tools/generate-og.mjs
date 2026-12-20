/**
 * Generates public/images/og/og-brand.jpg (1200×630) from the real brand
 * assets: the portrait photograph, the MZ logo mark and the design palette.
 *
 * Usage: node tools/generate-og.mjs
 * Requires the `sharp` dev dependency (npm install).
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const publicDir = path.join(root, 'public');

const W = 1200;
const H = 630;
const palette = {
  forest950: '#07130f',
  forest900: '#0d211a',
  forest800: '#123026',
  brass400: '#c9a961',
  brass300: '#dfc68d',
  paper50: '#fbf9f3',
};

// Background: deep green, faint column grid, warm glow, brass arch outlines.
const backgroundSvg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.forest950}"/>
      <stop offset="0.55" stop-color="${palette.forest900}"/>
      <stop offset="1" stop-color="${palette.forest950}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.22" cy="0.18" r="0.7">
      <stop offset="0" stop-color="${palette.brass400}" stop-opacity="0.20"/>
      <stop offset="1" stop-color="${palette.brass400}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${[200, 400, 600, 800, 1000]
    .map(
      (x) =>
        `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${palette.paper50}" stroke-opacity="0.045" stroke-width="1"/>`
    )
    .join('')}
  <path d="M754 630 V196 A190 190 0 0 1 1134 196 V630 Z" fill="none" stroke="${palette.brass400}" stroke-opacity="0.55" stroke-width="2"/>
  <path d="M736 630 V204 A197 197 0 0 1 1127 204" fill="none" stroke="${palette.brass400}" stroke-opacity="0.24" stroke-width="1"/>
  <rect x="110" y="392" width="220" height="2" fill="${palette.brass400}"/>
  <rect x="110" y="420" width="10" height="10" fill="${palette.brass400}"/>
  <rect x="110" y="486" width="300" height="1" fill="${palette.paper50}" fill-opacity="0.12"/>
</svg>`;

// Portrait cropped inside an architectural arch.
const portraitW = 380;
const portraitH = 560;
const portrait = await sharp(path.join(publicDir, 'images/portrait/mohaddeseh-zare-portrait.webp'))
  .resize(portraitW, portraitH, { fit: 'cover', position: 'top' })
  .composite([
    {
      input: Buffer.from(
        `<svg width="${portraitW}" height="${portraitH}" xmlns="http://www.w3.org/2000/svg"><path d="M190 0 A190 190 0 0 1 380 190 V560 H0 V190 A190 190 0 0 1 190 0 Z" fill="#fff"/></svg>`
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const logo = await sharp(path.join(publicDir, 'images/brand/logo-mark-white.png'))
  .resize(168, 168, { fit: 'contain' })
  .png()
  .toBuffer();

const output = path.join(publicDir, 'images/og/og-brand.jpg');

await sharp(Buffer.from(backgroundSvg))
  .composite([
    { input: portrait, left: 754, top: 70 },
    { input: logo, left: 110, top: 150 },
  ])
  .jpeg({ quality: 88, chromaSubsampling: '4:4:4' })
  .toFile(output);

console.log(`OG image written: ${output}`);

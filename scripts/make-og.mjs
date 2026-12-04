// Builds the link-preview image (WhatsApp / Facebook / iMessage): public/og-image.jpg, 1200×630.
// Run after changing names, date or photos:  npm run og
import path from 'path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const p = (...s) => path.join(root, ...s);

const W = 1200, H = 630;
const GOLD = '#D4AF62', GOLD_DEEP = '#A8823F', INK = '#4A3E30', INK_SOFT = '#7A6A55', PEARL = '#FFFDF7';
const SERIF = "Georgia, 'Times New Roman', serif";

// Photo arch on the left
const PX = 90, PY = 55, PW = 380, PH = 520, R = PW / 2;
const archPath = (x, y, w, h) => `M${x} ${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} L${x + w} ${y + h} L${x} ${y + h} Z`;

// Text column centre on the right
const CX = 830;

const bloom = (x, y, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-7" rx="3.6" ry="7" fill="${GOLD}" fill-opacity="0.45" transform="rotate(${a})"/>`).join('')}
    <circle r="3" fill="${GOLD}"/>
  </g>`;

const divider = (y, half = 120) => `
  <line x1="${CX - half}" y1="${y}" x2="${CX - 18}" y2="${y}" stroke="${GOLD}" stroke-width="1.2"/>
  <line x1="${CX + 18}" y1="${y}" x2="${CX + half}" y2="${y}" stroke="${GOLD}" stroke-width="1.2"/>
  ${bloom(CX, y, 1)}`;

const sprig = (x, y, flip = 1) => `
  <g transform="translate(${x} ${y}) scale(${flip} 1)" fill="${GOLD}">
    <path d="M0 0 C25 -10 50 -40 60 -80" stroke="${GOLD}" stroke-width="1.4" fill="none" stroke-opacity="0.8"/>
    ${[[14, -8, -20], [28, -20, -35], [40, -36, -50], [50, -54, -62], [57, -72, -72]].map(([lx, ly, r]) =>
      `<path d="M0 0 C4 -8 12 -11 18 -10 C15 -3 8 1 0 0Z" fill-opacity="0.55" transform="translate(${lx} ${ly}) rotate(${r})"/>
       <path d="M0 0 C4 -8 12 -11 18 -10 C15 -3 8 1 0 0Z" fill-opacity="0.35" transform="translate(${lx} ${ly}) rotate(${r + 110})"/>`).join('')}
    ${bloom(60, -86, 1.1)}
  </g>`;

const overlay = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <!-- outer frame -->
  <rect x="22" y="22" width="${W - 44}" height="${H - 44}" fill="none" stroke="${GOLD}" stroke-width="2"/>
  <rect x="32" y="32" width="${W - 64}" height="${H - 64}" fill="none" stroke="${GOLD}" stroke-opacity="0.5" stroke-width="1"/>

  <!-- arch frame around the photo -->
  <path d="${archPath(PX - 10, PY - 10, PW + 20, PH + 20)}" fill="none" stroke="${GOLD}" stroke-width="2.5"/>
  <path d="${archPath(PX, PY, PW, PH)}" fill="none" stroke="${PEARL}" stroke-width="3"/>

  <!-- text -->
  <text x="${CX}" y="118" text-anchor="middle" font-family="${SERIF}" font-size="21" letter-spacing="9" fill="${INK_SOFT}">SAVE THE DATE</text>
  ${divider(150)}
  <text x="${CX}" y="258" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="86" fill="${INK}">Harsha</text>
  <text x="${CX}" y="330" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="58" fill="${GOLD_DEEP}">&amp;</text>
  <text x="${CX}" y="420" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="86" fill="${INK}">Mithushi</text>
  ${divider(462)}
  <text x="${CX}" y="520" text-anchor="middle" font-family="${SERIF}" font-size="34" letter-spacing="6" fill="${GOLD_DEEP}">27 . 01 . 2027</text>
  <text x="${CX}" y="562" text-anchor="middle" font-family="${SERIF}" font-size="20" letter-spacing="4" fill="${INK_SOFT}">SAMINRO GRAND PALACE · KIRIBATHGODA</text>
</svg>`;

// Background: soft silk with an ivory wash
const background = await sharp(p('public/bg/bg-silk.jpg'))
  .resize(W, H, { fit: 'cover' })
  .composite([{ input: Buffer.from(`<svg width="${W}" height="${H}"><rect width="100%" height="100%" fill="#F5F0E6" fill-opacity="0.45"/></svg>`) }])
  .toBuffer();

// Couple photo clipped to an arch
const photo = await sharp(p('public/my/photo-2.jpg'))
  .resize(PW, PH, { fit: 'cover', position: 'top' })
  .composite([{ input: Buffer.from(`<svg width="${PW}" height="${PH}"><path d="${archPath(0, 0, PW, PH)}" fill="#fff"/></svg>`), blend: 'dest-in' }])
  .png()
  .toBuffer();

// Soft shadow under the arch
const shadow = await sharp(Buffer.from(`<svg width="${W}" height="${H}"><path d="${archPath(PX, PY + 12, PW, PH)}" fill="#7A5A28" fill-opacity="0.35"/></svg>`))
  .blur(18)
  .png()
  .toBuffer();

await sharp(background)
  .composite([
    { input: shadow, left: 0, top: 0 },
    { input: photo, left: PX, top: PY },
    { input: Buffer.from(overlay), left: 0, top: 0 },
  ])
  .jpeg({ quality: 84, progressive: true, mozjpeg: true })
  .toFile(p('public/og-image.jpg'));

console.log('Wrote public/og-image.jpg');

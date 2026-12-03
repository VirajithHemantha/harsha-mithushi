// Generates fast-loading WebP versions of the photos and backgrounds.
// Run after adding or replacing images:  npm run images
//
//   public/my/photo-N.jpg  ->  public/my/opt/photo-N.webp     (max 1400px, for large displays)
//                          ->  public/my/opt/photo-N-sm.webp  (800px wide, for gallery/intro cards)
//   public/bg/*.jpg        ->  public/bg/opt/*.webp
import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');

async function convert(src, dest, resize, quality) {
  await sharp(src).rotate().resize(resize).webp({ quality, effort: 6 }).toFile(dest);
  const [a, b] = await Promise.all([fs.stat(src), fs.stat(dest)]);
  console.log(`${path.relative(root, dest).padEnd(36)} ${(a.size / 1024).toFixed(0).padStart(4)} KB -> ${(b.size / 1024).toFixed(0).padStart(4)} KB`);
}

async function run(dir, variants) {
  const srcDir = path.join(root, dir);
  const outDir = path.join(srcDir, 'opt');
  await fs.mkdir(outDir, { recursive: true });
  for (const file of await fs.readdir(srcDir)) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const base = file.replace(/\.[^.]+$/, '');
    for (const v of variants) {
      await convert(path.join(srcDir, file), path.join(outDir, `${base}${v.suffix}.webp`), v.resize, v.quality);
    }
  }
}

await run('public/my', [
  { suffix: '', resize: { width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }, quality: 74 },
  { suffix: '-sm', resize: { width: 800, withoutEnlargement: true }, quality: 70 },
]);
await run('public/bg', [
  { suffix: '', resize: { width: 900, withoutEnlargement: true }, quality: 68 },
]);

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve(process.cwd(), 'public');
const srcSvg = path.join(publicDir, 'favicon.svg');

async function ensureExists(p) {
  await fs.mkdir(path.dirname(p), { recursive: true });
}

async function generate() {
  try {
    const svgBuf = await fs.readFile(srcSvg);

    const targets = [
      { name: 'favicon-16x16.png', size: 16 },
      { name: 'favicon-32x32.png', size: 32 },
      { name: 'apple-touch-icon.png', size: 180 },
      { name: 'android-chrome-192x192.png', size: 192 },
      { name: 'android-chrome-512x512.png', size: 512 }
    ];

    for (const t of targets) {
      const out = path.join(publicDir, t.name);
      await ensureExists(out);
      await sharp(svgBuf)
        .resize(t.size, t.size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(out);
      console.log('Generated', t.name);
    }

    console.log('All favicons generated into /public');
  } catch (e) {
    console.error('Failed to generate icons:', e);
    process.exitCode = 1;
  }
}

await generate();

import assert from 'node:assert/strict';
import sharp from 'sharp';
import { toWebp } from '../lib/image.js';

const png = await sharp({
  create: { width: 3000, height: 1000, channels: 3, background: '#1d4ed8' },
}).png().toBuffer();

const webp = await toWebp(png);
assert.equal(webp.subarray(0, 4).toString(), 'RIFF', 'hasil harus container RIFF');
assert.equal(webp.subarray(8, 12).toString(), 'WEBP', 'hasil harus WebP');
const meta = await sharp(webp).metadata();
assert.equal(meta.format, 'webp');
assert.ok(meta.width <= 1920, `lebar harus <= 1920, dapat ${meta.width}`);

await assert.rejects(
  () => toWebp(Buffer.from('<svg onload="alert(1)"></svg>')),
  /bukan gambar yang valid/,
  'payload non-gambar harus ditolak'
);

// Polyglot: PNG valid + teks tambahan tetap dinormalisasi oleh re-encode.
const polyglot = Buffer.concat([png, Buffer.from('<script>alert(1)</script>')]);
const clean = await toWebp(polyglot);
assert.ok(!clean.includes(Buffer.from('<script>')), 're-encode harus membuang payload tambahan');

console.log('Image pipeline OK');

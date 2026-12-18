import sharp from 'sharp';

// Format yang diterima; ditentukan dari isi file, bukan MIME atau ekstensi dari klien.
const ALLOWED_FORMATS = new Set(['jpeg', 'png', 'webp', 'gif']);

export const ALLOWED_LABEL = 'JPG, PNG, WebP, atau GIF';

export async function toWebp(buffer) {
  let meta;
  try {
    meta = await sharp(buffer).metadata();
  } catch {
    throw new Error('File bukan gambar yang valid');
  }
  if (!ALLOWED_FORMATS.has(meta.format)) {
    throw new Error(`Format file tidak didukung. Gunakan ${ALLOWED_LABEL}`);
  }
  // Re-encode ulang membuang metadata dan payload yang menempel di file asli.
  return sharp(buffer, { animated: (meta.pages ?? 1) > 1 })
    .rotate()
    .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();
}

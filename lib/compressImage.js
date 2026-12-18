import imageCompression from 'browser-image-compression';

// Batas file sumber sebelum dikompres. Hasil kompresi selalu <= 1MB.
export const MAX_SOURCE_BYTES = 20 * 1024 * 1024;
export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export function formatBytes(bytes) {
  return bytes < 1024 * 1024
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function compressImage(file, onProgress) {
  if (typeof Worker === 'undefined') {
    throw new Error('Browser tidak mendukung Web Worker. Gunakan browser terbaru.');
  }
  return imageCompression(file, {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    fileType: 'image/webp',
    useWebWorker: true,
    onProgress,
  });
}

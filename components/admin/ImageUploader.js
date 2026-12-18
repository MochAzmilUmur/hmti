'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  compressImage,
  formatBytes,
  MAX_SOURCE_BYTES,
  ACCEPTED_TYPES,
} from '../../lib/compressImage';

export default function ImageUploader({ value, onChange, onBusy }) {
  const [busy, setBusy] = useState(false);
  const [phase, setPhase] = useState('');
  const [progress, setProgress] = useState(0);
  const [info, setInfo] = useState('');
  const [error, setError] = useState('');

  const setWorking = (working) => {
    setBusy(working);
    onBusy?.(working);
  };

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validasi awal untuk UX saja; server tetap memvalidasi ulang dari isi file.
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Format tidak didukung. Gunakan JPG, PNG, WebP, atau GIF.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_SOURCE_BYTES) {
      setError('Ukuran file asli maksimal 20MB.');
      e.target.value = '';
      return;
    }

    setError('');
    setInfo('');
    setProgress(0);
    setWorking(true);

    try {
      setPhase('Mengompres');
      const compressed = await compressImage(file, setProgress);

      setPhase('Mengupload');
      const fd = new FormData();
      fd.append('file', compressed, 'gambar.webp');

      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Gagal mengupload gambar');

      onChange(data.url);
      setInfo(`${formatBytes(file.size)} → ${formatBytes(compressed.size)}`);
    } catch (err) {
      setError(err.message || 'Gagal memproses gambar. Coba lagi atau gunakan file lain.');
    } finally {
      setWorking(false);
      setPhase('');
      e.target.value = '';
    }
  };

  return (
    <div>
      {error && <p className="text-error text-xs mb-2">{error}</p>}
      {info && !error && <p className="text-muted text-xs mb-2">Gambar dikompres: {info}</p>}

      {value && (
        <div className="mb-3 relative w-full h-48 rounded-lg overflow-hidden border border-rule">
          <Image src={value} alt="Preview" fill className="object-cover" unoptimized />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 w-7 h-7 bg-error text-brand-ink rounded-full flex items-center justify-center text-xs"
          >
            ✕
          </button>
        </div>
      )}

      <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
        busy ? 'border-brand bg-paper-2' : 'border-rule hover:border-brand hover:bg-paper-2'
      } ${value ? 'hidden' : ''}`}>
        <div className="flex flex-col items-center gap-2 text-muted">
          {busy ? (
            <>
              <svg aria-hidden="true" className="w-6 h-6 animate-spin text-brand" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span className="text-sm text-brand">
                {phase}{phase === 'Mengompres' && progress > 0 ? ` ${progress}%` : '...'}
              </span>
            </>
          ) : (
            <>
              <svg aria-hidden="true" className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">Klik untuk upload gambar</span>
              <span className="text-xs">Maks. 20MB, otomatis jadi WebP</span>
            </>
          )}
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          disabled={busy}
          className="hidden"
        />
      </label>
    </div>
  );
}

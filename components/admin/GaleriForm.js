'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const CATEGORIES = [
  'Web Development',
  'Mobile Development',
  'IoT',
  'Artificial Intelligence',
  'Game Development',
];

const MAX_SIZE = 2 * 1024 * 1024;

export default function GaleriForm({ initialData = {}, apiEndpoint, method = 'POST', redirectTo }) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    category: initialData.category || '',
    year: initialData.year || '',
    image: initialData.image || '',
  });
  const [preview, setPreview] = useState(initialData.image || '');
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > MAX_SIZE) {
      setError('Ukuran file melebihi 2MB');
      e.target.value = '';
      return;
    }

    setError('');
    setUploading(true);

    try {
      const fd = new FormData();
      fd.append('file', file);

      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Gagal mengupload gambar');
        return;
      }

      setForm((prev) => ({ ...prev, image: data.url }));
      setPreview(data.url);
    } catch {
      setError('Gagal mengupload gambar');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(apiEndpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message || 'Terjadi kesalahan');
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      setError('Gagal menghubungi server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="px-4 py-3 bg-error-soft border border-error-soft rounded-lg text-error text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-ink-2 mb-1.5">
          Judul Karya <span className="text-error">*</span>
        </label>
        <input
          type="text"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Sistem Informasi Akademik"
          className="w-full px-3 py-2.5 border border-rule rounded-lg text-sm focus:ring-2 focus:ring-focus"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-ink-2 mb-1.5">
          Deskripsi <span className="text-error">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Deskripsi singkat karya..."
          className="w-full px-3 py-2.5 border border-rule rounded-lg text-sm focus:ring-2 focus:ring-focus resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-ink-2 mb-1.5">
          Kategori <span className="text-error">*</span>
        </label>
        <select
          required
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full px-3 py-2.5 border border-rule rounded-lg text-sm focus:ring-2 focus:ring-focus"
        >
          <option value="">Pilih Kategori</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink-2 mb-1.5">
          Tahun <span className="text-error">*</span>
        </label>
        <input
          type="text"
          required
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          placeholder="2024"
          className="w-full px-3 py-2.5 border border-rule rounded-lg text-sm focus:ring-2 focus:ring-focus"
        />
      </div>

      {/* Upload Gambar */}
      <div>
        <label className="block text-sm font-medium text-ink-2 mb-1.5">
          Gambar <span className="text-xs text-muted font-normal">(maks. 2MB, JPG, PNG, WebP)</span>
        </label>

        {/* Preview */}
        {preview && (
          <div className="mb-3 relative w-full h-48 rounded-lg overflow-hidden border border-rule">
            <Image src={preview} alt="Preview" fill className="object-cover" unoptimized />
            <button
              type="button"
              onClick={() => { setPreview(''); setForm((prev) => ({ ...prev, image: '' })); }}
              className="absolute top-2 right-2 w-7 h-7 bg-error text-brand-ink rounded-full flex items-center justify-center text-xs"
            >
              ✕
            </button>
          </div>
        )}

        <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
          uploading ? 'border-brand bg-paper-2' : 'border-rule hover:border-brand hover:bg-paper-2'
        } ${preview ? 'hidden' : ''}`}>
          <div className="flex flex-col items-center gap-2 text-muted">
            {uploading ? (
              <>
                <svg aria-hidden="true" className="w-6 h-6 animate-spin text-brand" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="text-sm text-brand">Mengupload...</span>
              </>
            ) : (
              <>
                <svg aria-hidden="true" className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm">Klik untuk upload gambar</span>
                <span className="text-xs">Maks. 2MB</span>
              </>
            )}
          </div>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFile}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading || uploading}
          className="px-6 py-2.5 bg-brand hover:bg-brand-deep disabled:bg-brand-muted text-brand-ink text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
        >
          {loading && (
            <svg aria-hidden="true" className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          )}
          {loading ? 'Menyimpan...' : 'Simpan'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 bg-paper-2 hover:bg-paper-3 text-ink-2 text-sm font-medium rounded-lg transition-colors"
        >
          Batal
        </button>
      </div>
    </form>
  );
}

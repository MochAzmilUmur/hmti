'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const MAX_SIZE = 2 * 1024 * 1024;

function ImageUpload({ value, onChange }) {
  const [uploading, setUploading] = useState(false);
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
      if (!res.ok) { setError(data.message || 'Gagal mengupload'); return; }
      onChange(data.url);
    } catch {
      setError('Gagal mengupload gambar');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      {error && <p className="text-error text-xs mb-2">{error}</p>}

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
        uploading ? 'border-brand bg-paper-2' : 'border-rule hover:border-brand hover:bg-paper-2'
      } ${value ? 'hidden' : ''}`}>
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
              <span className="text-xs">Maks. 2MB, JPG, PNG, WebP</span>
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
  );
}

export default function AdminForm({ fields, initialData = {}, apiEndpoint, method = 'POST', redirectTo }) {
  const router = useRouter();
  const [form, setForm] = useState(
    fields.reduce((acc, f) => ({ ...acc, [f.name]: initialData[f.name] ?? '' }), {})
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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

      {fields.map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-ink-2 mb-1.5">
            {field.label}
            {field.required && <span className="text-error ml-1">*</span>}
            {field.type === 'image' && (
              <span className="text-xs text-muted font-normal ml-1">(maks. 2MB, JPG, PNG, WebP)</span>
            )}
          </label>

          {field.type === 'image' ? (
            <ImageUpload
              value={form[field.name]}
              onChange={(url) => setForm({ ...form, [field.name]: url })}
            />
          ) : field.type === 'textarea' ? (
            <textarea
              required={field.required}
              rows={4}
              value={form[field.name]}
              onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
              placeholder={field.placeholder}
              className="w-full px-3 py-2.5 border border-rule rounded-lg text-sm focus:ring-2 focus:ring-focus resize-none"
            />
          ) : field.type === 'select' ? (
            <select
              required={field.required}
              value={form[field.name]}
              onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
              className="w-full px-3 py-2.5 border border-rule rounded-lg text-sm focus:ring-2 focus:ring-focus"
            >
              <option value="">Pilih {field.label}</option>
              {field.options.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : (
            <input
              type={field.type || 'text'}
              required={field.required}
              value={form[field.name]}
              onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
              placeholder={field.placeholder}
              className="w-full px-3 py-2.5 border border-rule rounded-lg text-sm focus:ring-2 focus:ring-focus"
            />
          )}
        </div>
      ))}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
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

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ImageUploader from './ImageUploader';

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
              <span className="text-xs text-muted font-normal ml-1">(maks. 20MB, otomatis jadi WebP)</span>
            )}
          </label>

          {field.type === 'image' ? (
            <ImageUploader
              value={form[field.name]}
              onChange={(url) => setForm({ ...form, [field.name]: url })}
            />
          ) : field.type === 'textarea' ? (
            <>
              <textarea
                required={field.required}
                rows={field.rows || 4}
                value={form[field.name]}
                onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                placeholder={field.placeholder}
                className="w-full px-3 py-2.5 border border-rule rounded-lg text-sm focus:ring-2 focus:ring-focus resize-y"
              />
              {field.hint && <p className="text-xs text-muted mt-1.5">{field.hint}</p>}
            </>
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

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message || 'Login gagal'); return; }
      router.push('/admin');
    } catch {
      setError('Terjadi kesalahan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex">

      {/* ── Sisi Kiri: Branding ── */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-brand-deep flex-col items-center justify-center p-12 overflow-hidden">

        {/* Konten */}
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 rounded-2xl bg-brand-glass backdrop-blur-sm border border-brand-line flex items-center justify-center shadow-lift">
              <Image src="/assets/HMTI.webp" alt="Logo HMTI" width={64} height={64} className="object-contain" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-brand-ink mb-3 tracking-tight">HMTI Polteksi</h1>
          <p className="text-brand-soft text-lg mb-10">Himpunan Mahasiswa Teknologi Informasi</p>

          {/* Divider */}
          <div className="w-16 h-px bg-brand-line mx-auto mb-10" />

          {/* Feature list */}
          <div className="space-y-4 text-left max-w-xs mx-auto">
            {[
              'Kelola konten website secara real-time',
              'Manajemen galeri, kegiatan & pengumuman',
              'Sistem autentikasi aman berbasis role',
            ].map((text) => (
              <div key={text} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-glass border border-brand-line flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg aria-hidden="true" className="w-3 h-3 text-brand-soft" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-brand-soft text-sm leading-relaxed">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer branding */}
        <p className="absolute bottom-8 text-brand-soft text-xs">
          Himpunan Mahasiswa Teknologi Informasi Politeknik Semen Indonesia &copy; 2024
        </p>
      </div>

      {/* ── Sisi Kanan: Form ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-paper-2 px-6 py-12">
        <div className="w-full max-w-sm">

          {/* Logo mobile */}
          <div className="flex lg:hidden justify-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-brand flex items-center justify-center shadow-lift">
              <Image src="/assets/HMTI.webp" alt="Logo HMTI" width={40} height={40} className="object-contain" />
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-ink">Selamat datang</h2>
            <p className="text-muted text-sm mt-1">Masuk ke panel admin HMTI Polteksi</p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 px-4 py-3 bg-error-soft border border-error-soft rounded-xl flex items-center gap-2.5 text-error text-sm">
              <svg aria-hidden="true" className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-ink-2 mb-1.5">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@gmail.com"
                className="w-full px-4 py-3 bg-paper border border-rule rounded-xl text-sm text-ink placeholder-muted focus:ring-2 focus:ring-focus focus:border-brand transition-colors duration-150"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-ink-2 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-11 bg-paper border border-rule rounded-xl text-sm text-ink placeholder-muted focus:ring-2 focus:ring-focus focus:border-brand transition-colors duration-150"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-muted hover:text-ink-2 transition-colors"
                >
                  {showPassword ? (
                    <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-2 bg-brand hover:bg-brand-deep active:bg-brand-deep disabled:bg-paper-3 disabled:text-muted text-brand-ink text-sm font-semibold rounded-xl transition-colors duration-150 flex items-center justify-center gap-2 shadow-card"
            >
              {loading ? (
                <>
                  <svg aria-hidden="true" className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Memproses...
                </>
              ) : 'Masuk'}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-muted text-xs mt-8">
            &copy; 2024 HMTI Polteksi &mdash; Hak akses terbatas
          </p>
        </div>
      </div>

    </div>
  );
}

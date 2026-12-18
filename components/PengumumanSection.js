'use client';

import { useState } from 'react';
import Link from 'next/link';

const PER_PAGE = 8;

function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        className="w-9 h-9 rounded-full flex items-center justify-center border border-rule text-muted hover:bg-paper-2 hover:border-brand hover:text-brand disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      {Array.from({ length: total }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onChange(page)}
          className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${
            page === current
              ? 'bg-brand text-brand-ink border border-brand'
              : 'border border-rule text-ink-2 hover:bg-paper-2 hover:border-brand hover:text-brand'
          }`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onChange(current + 1)}
        disabled={current === total}
        className="w-9 h-9 rounded-full flex items-center justify-center border border-rule text-muted hover:bg-paper-2 hover:border-brand hover:text-brand disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

export default function PengumumanSection({ pengumuman }) {
  const [page, setPage] = useState(1);
  const aktif = pengumuman.filter((p) => p.status === 'aktif');
  const totalPages = Math.ceil(aktif.length / PER_PAGE);
  const items = aktif.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      {aktif.length === 0 && (
        <p className="text-center text-muted">Belum ada pengumuman.</p>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <Link key={item.id} href={`/pengumuman/${item.id}`} className="block">
          <article className="bg-paper rounded-2xl overflow-hidden shadow-card border border-rule hover:shadow-lift transition-shadow duration-300 flex flex-col h-full">
            <div className="w-full bg-paper-2" style={{ aspectRatio: '3/4', overflow: 'hidden' }}>
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  style={{ aspectRatio: '3/4' }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted" style={{ aspectRatio: '3/4' }}>
                  <svg aria-hidden="true" className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="p-4 flex flex-col gap-1 flex-1">
              <p className="text-xs text-muted">
                {item.date ? new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}
              </p>
              <h3 className="text-sm font-semibold text-ink line-clamp-2 leading-snug">{item.title}</h3>
              <p className="text-xs text-muted line-clamp-3 leading-relaxed mt-1">{item.content}</p>
            </div>
          </article>
          </Link>
        ))}
      </div>
      <Pagination current={page} total={totalPages} onChange={setPage} />
    </>
  );
}

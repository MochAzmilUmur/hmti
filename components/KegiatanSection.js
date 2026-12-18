'use client';

import { useState } from 'react';
import Link from 'next/link';

const PER_PAGE = 6;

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

export default function KegiatanSection({ kegiatan }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(kegiatan.length / PER_PAGE);
  const items = kegiatan.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      {kegiatan.length === 0 && (
        <p className="text-center text-muted">Belum ada kegiatan.</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((activity) => (
          <Link key={activity.id} href={`/kegiatan/${activity.id}`} className="block">
          <article className="bg-paper rounded-xl shadow-card overflow-hidden hover:shadow-lift transition-shadow duration-300 h-full">
            <div className="h-48 overflow-hidden bg-paper-2">
              {activity.image ? (
                <img src={activity.image} alt={activity.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted">
                  <svg aria-hidden="true" className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-ink mb-3">{activity.title}</h3>
              <p className="text-ink-2 text-justify line-clamp-3">{activity.description}</p>
            </div>
          </article>
          </Link>
        ))}
      </div>
      <Pagination current={page} total={totalPages} onChange={setPage} />
    </>
  );
}

'use client';

import { useEffect, useState } from 'react';

const NETWORKS = [
  {
    name: 'WhatsApp',
    href: (url, title) => `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
  {
    name: 'Facebook',
    href: (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    name: 'X',
    href: (url, title) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    name: 'Telegram',
    href: (url, title) => `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
];

export default function ShareButtons({ title }) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  // URL absolut baru diketahui di browser, jadi diisi setelah mount.
  useEffect(() => {
    setUrl(window.location.origin + window.location.pathname);
  }, []);

  const copy = async () => {
    setError('');
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(`Gagal menyalin otomatis. Salin manual: ${url || window.location.href}`);
    }
  };

  return (
    <div>
      <p className="text-sm text-muted mb-3">Bagikan artikel ini</p>

      <div className="flex flex-wrap items-center gap-2">
        {NETWORKS.map((network) => (
          <a
            key={network.name}
            href={url ? network.href(url, title) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!url}
            className="px-4 py-2 rounded-full border border-rule text-sm text-ink-2 hover:border-brand hover:text-brand transition-colors aria-disabled:opacity-50"
          >
            {network.name}
          </a>
        ))}

        <button
          type="button"
          onClick={copy}
          className="px-4 py-2 rounded-full bg-brand text-brand-ink text-sm font-medium hover:bg-brand-deep transition-colors"
        >
          {copied ? 'Tersalin' : 'Salin tautan'}
        </button>
      </div>

      <p className="text-xs mt-2 min-h-[1rem]" role="status" aria-live="polite">
        {copied && <span className="text-success">Tautan artikel disalin.</span>}
        {error && <span className="text-error">{error}</span>}
      </p>
    </div>
  );
}

import Link from 'next/link';
import Navbar from './Navbar';
import ShareButtons from './ShareButtons';
import Footer from './Footer';

export default function ArticleView({ backHref, backLabel, title, meta = [], image, imageAlt, children }) {
  return (
    <div className="min-h-dvh bg-paper">
      <Navbar />

      <header className="bg-brand-deep pt-28 pb-14">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <Link href={backHref} className="text-brand-soft text-sm hover:text-brand-ink transition-colors">
            {backLabel}
          </Link>
          <h1 className="text-brand-ink text-3xl md:text-4xl mt-4 max-w-3xl leading-tight">{title}</h1>
          {meta.length > 0 && (
            <p className="flex flex-wrap gap-x-5 gap-y-1 text-brand-soft text-sm mt-4">
              {meta.map((item) => <span key={item}>{item}</span>)}
            </p>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 max-w-3xl py-12 md:py-16">
        {image && (
          <img
            src={image}
            alt={imageAlt || title}
            className="w-full aspect-video object-cover rounded-xl shadow-card mb-10"
          />
        )}

        <div className="text-ink-2 text-lg leading-relaxed whitespace-pre-line">
          {children}
        </div>

        <div className="mt-12 pt-8 border-t border-rule">
          <ShareButtons title={title} />
          <Link href={backHref} className="inline-block mt-8 text-brand font-medium hover:text-brand-deep transition-colors">
            {backLabel}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

'use client';

import { useState, useEffect, useCallback } from 'react';

const DURATION = 6000;

export default function CarouselSection({ slides }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((index) => {
    if (animating || index === current) return;
    setAnimating(true);
    setCurrent(index);
    setProgress(0);
    setTimeout(() => setAnimating(false), 700);
  }, [animating, current]);

  const goNext = useCallback(() => goTo((current + 1) % slides.length), [goTo, current, slides.length]);
  const goPrev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [goTo, current, slides.length]);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    setProgress(0);
    const start = Date.now();
    const tick = setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min((elapsed / DURATION) * 100, 100));
    }, 50);
    const timer = setTimeout(() => goNext(), DURATION);
    return () => { clearInterval(tick); clearTimeout(timer); };
  }, [current, slides.length, goNext, paused]);

  const fallback = (
    <header id="home" className="relative min-h-dvh flex items-center justify-center bg-brand-deep overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 text-brand-ink z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight enter">
          Himpunan Mahasiswa Teknologi Informasi
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl text-brand-soft enter">
          Bersama, Berkarya, Bersinergi Membangun Teknologi
        </p>
      </div>
    </header>
  );

  if (slides.length === 0) return fallback;

  const slide = slides[current];



  return (
    <header
      id="home"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
        >
          <img src={s.image} alt={s.judul || ''} className="w-full h-full object-cover" />
        </div>
      ))}

      <div className="absolute inset-0 z-10 bg-overlay" />

      <div className="container mx-auto px-4 md:px-6 text-left text-brand-ink z-20 relative">
        {slide.judul && (
          <h1 key={current + '-title'} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight enter">
            {slide.judul}
          </h1>
        )}

        {slide.subjudul && (
          <p key={current + '-sub'} className="text-lg md:text-xl max-w-2xl text-brand-soft mb-10 enter">
            {slide.subjudul}
          </p>
        )}

        {slides.length > 1 && (
          <p className="text-brand-muted text-sm enter">
            {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </p>
        )}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Slide sebelumnya"
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-brand-line bg-brand-glass text-brand-ink flex items-center justify-center transition-colors duration-150 hover:bg-brand-glass-strong"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Slide berikutnya"
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-brand-line bg-brand-glass text-brand-ink flex items-center justify-center transition-colors duration-150 hover:bg-brand-glass-strong"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {slides.length > 1 && (
        <div className="absolute bottom-8 inset-x-0 z-20">
          <div className="container mx-auto px-4 md:px-6 flex flex-wrap items-center gap-3">
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`rounded-full transition-colors duration-150 ${
                    i === current
                      ? 'w-8 h-2.5 bg-brand-ink'
                      : 'w-2.5 h-2.5 bg-brand-muted'
                  }`}
                />
              ))}
            </div>
            <div className="w-32 h-0.5 bg-brand-line rounded-full overflow-hidden">
              <div
                className="h-full w-full bg-brand-ink rounded-full origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            
          </div>
        </div>
      )}
    </header>
  );
}

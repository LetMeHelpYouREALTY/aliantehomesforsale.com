'use client';

import { useCallback, useEffect, useState } from 'react';
import { homeHeroSlides, type SiteImage } from '../../lib/content/site-images';
import AfterHeroListings from './AfterHeroListings';
import HeroBackdrop from './HeroBackdrop';

const INTERVAL_MS = 7000;

type EnhancedHeroProps = {
  title?: string;
  subtitle?: string;
  /** Single photo matching this page H1. Homepage uses the luxury slideshow. */
  image?: SiteImage;
};

export default function EnhancedHero({
  title = 'Aliante Las Vegas',
  subtitle = 'Private villages, fairway lots, and 55+ Del Webb homes in the 1,900-acre Aliante master plan — North Las Vegas 89084.',
  image,
}: EnhancedHeroProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = image ? [image] : homeHeroSlides;
  const showControls = slides.length > 1;

  const goTo = useCallback(
    (target: number) => {
      setIndex((target + slides.length) % slides.length);
    },
    [slides.length]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      if (mq.matches) setPaused(true);
    };
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  return (
    <AfterHeroListings>
      <section
        className="relative min-h-[92vh] flex items-end md:items-center px-4 pb-20 pt-28 overflow-hidden"
        aria-labelledby="hero-heading"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute inset-0">
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
              style={{ opacity: i === index ? 1 : 0 }}
              aria-hidden={i !== index}
            >
              <div
                className={i === index && !paused ? 'lux-ken-burns h-full w-full' : 'h-full w-full'}
              >
                <HeroBackdrop image={slide} priority={i === 0} />
              </div>
            </div>
          ))}
        </div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(115deg, rgba(11,22,40,0.88) 0%, rgba(11,22,40,0.55) 42%, rgba(11,22,40,0.2) 100%)',
          }}
          aria-hidden
        />

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <p className="lux-fade-up text-xs sm:text-sm uppercase tracking-[0.28em] font-semibold text-[var(--lux-champagne)] mb-5">
            Dr. Jan Duffy · BHHS Nevada Properties · S.0197614.LLC
          </p>
          <h1
            id="hero-heading"
            className="lux-fade-up lux-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white max-w-4xl leading-[0.98] mb-6"
          >
            {title}
          </h1>
          <p className="lux-fade-up-delay text-lg sm:text-xl md:text-2xl text-white/90 mb-4 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          <p className="lux-fade-up-delay text-sm sm:text-base text-white/70 mb-10 tracking-wide">
            MLS updated about every 15 minutes · Aliante 89084 · Licensed since 2008 · 35 years in
            Las Vegas
          </p>
          <div className="lux-fade-up-delay-2 flex flex-wrap gap-4">
            <a
              href="#live-listings-heading"
              className="inline-flex items-center justify-center py-3.5 px-8 font-semibold text-base sm:text-lg text-[var(--lux-ink)] bg-[var(--lux-champagne)] transition-colors hover:bg-[var(--lux-champagne-deep)] hover:text-white focus:ring-2 focus:ring-white/40 focus:outline-none"
            >
              See current listings
            </a>
            <a
              href="tel:+17025001332"
              className="inline-flex items-center justify-center py-3.5 px-8 font-medium text-base sm:text-lg text-white border border-white/45 transition-colors hover:bg-white/10 focus:ring-2 focus:ring-white/40 focus:outline-none"
            >
              Call (702) 500-1332
            </a>
          </div>

          {showControls ? (
            <div className="mt-12 flex items-center gap-4">
              <button
                type="button"
                aria-label="Previous hero image"
                onClick={() => goTo(index - 1)}
                className="text-white/80 hover:text-white text-sm tracking-widest uppercase"
              >
                Prev
              </button>
              <div className="flex gap-2" role="tablist" aria-label="Hero slides">
                {slides.map((slide, i) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show slide ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={`h-1.5 w-8 transition-colors ${
                      i === index ? 'bg-[var(--lux-champagne)]' : 'bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next hero image"
                onClick={() => goTo(index + 1)}
                className="text-white/80 hover:text-white text-sm tracking-widest uppercase"
              >
                Next
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </AfterHeroListings>
  );
}

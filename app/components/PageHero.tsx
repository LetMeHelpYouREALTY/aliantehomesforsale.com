import { type SiteImage, siteImages } from '../../lib/content/site-images';
import AfterHeroListings from './AfterHeroListings';
import HeroBackdrop from './HeroBackdrop';

type PageHeroProps = {
  title: string;
  subtitle: string;
  eyebrow?: string;
  image?: SiteImage;
};

/**
 * Full-bleed luxury H1 hero: brand-scale display type, one supporting line, one CTA.
 * No cards, no overlay badges, no agent photo crowding the first viewport.
 */
export default function PageHero({
  title,
  subtitle,
  eyebrow,
  image = siteImages.luxuryHero,
}: PageHeroProps) {
  return (
    <AfterHeroListings>
      <section
        className="relative min-h-[72vh] md:min-h-[85vh] flex items-end md:items-center px-4 pb-16 pt-28 md:py-24 overflow-hidden"
        aria-labelledby="page-hero-heading"
      >
        <div className="absolute inset-0 lux-ken-burns origin-center">
          <HeroBackdrop image={image} />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, rgba(11,22,40,0.82) 0%, rgba(11,22,40,0.55) 48%, rgba(11,22,40,0.25) 100%)',
          }}
          aria-hidden
        />
        <div className="relative z-10 max-w-6xl mx-auto w-full">
          {eyebrow ? (
            <p className="lux-fade-up text-xs sm:text-sm uppercase tracking-[0.28em] font-semibold text-[var(--lux-champagne)] mb-5">
              {eyebrow}
            </p>
          ) : null}
          <h1
            id="page-hero-heading"
            className="lux-fade-up lux-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white max-w-4xl leading-[1.05] mb-6"
          >
            {title}
          </h1>
          <p className="lux-fade-up-delay text-lg sm:text-xl text-white/90 max-w-2xl leading-relaxed mb-10">
            {subtitle}
          </p>
          <div className="lux-fade-up-delay-2 flex flex-wrap gap-4">
            <a
              href="tel:+17025001332"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[var(--lux-champagne)] text-[var(--lux-ink)] text-base sm:text-lg font-semibold tracking-wide transition-colors hover:bg-[var(--lux-champagne-deep)] hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              Call (702) 500-1332
            </a>
            <a
              href="/homes-for-sale"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-white/50 text-white text-base sm:text-lg font-medium tracking-wide transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              View Aliante listings
            </a>
          </div>
        </div>
      </section>
    </AfterHeroListings>
  );
}

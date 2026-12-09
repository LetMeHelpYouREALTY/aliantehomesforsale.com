import { type SiteImage, siteImages } from '../../lib/content/site-images';
import PageHero from './PageHero';

type NewConstructionHeroProps = {
  title?: string;
  subtitle?: string;
  filterHeading?: string;
  filterSubheading?: string;
  image?: SiteImage;
};

const BUILDERS = [
  { name: 'All builders', href: '/builders' },
  { name: 'Lennar', href: '/builders/lennar' },
  { name: 'D.R. Horton', href: '/builders/dr-horton' },
  { name: 'Toll Brothers', href: '/builders/toll-brothers' },
  { name: 'Tri Pointe', href: '/builders/tri-pointe' },
  { name: 'Del Webb 55+', href: '/builders/del-webb' },
] as const;

/**
 * Full-bleed luxury H1 — builder jump links sit in a separate section below (not in the hero).
 */
export default function NewConstructionHero({
  title = 'New-construction buyer agency in Aliante, North Las Vegas 89084',
  subtitle = 'Independent representation with Lennar, D.R. Horton, Del Webb, and nearby Tule Springs builders. Call (702) 500-1332.',
  filterHeading = 'Jump to a builder',
  filterSubheading = 'Inventory lives on MLS and each builder page. We do not invent home counts here.',
  image = siteImages.newConstructionLuxury,
}: NewConstructionHeroProps) {
  return (
    <>
      <PageHero
        eyebrow="New construction · buyer agency"
        title={title}
        subtitle={subtitle}
        image={image}
      />
      <section className="py-14 px-4 bg-[var(--lux-mist)]" aria-labelledby="nc-builder-jump">
        <div className="max-w-5xl mx-auto text-center">
          <h2
            id="nc-builder-jump"
            className="lux-display text-3xl sm:text-4xl text-[var(--lux-ink)] mb-3"
          >
            {filterHeading}
          </h2>
          <p className="text-[var(--lux-slate)] mb-8 max-w-2xl mx-auto">{filterSubheading}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {BUILDERS.map((builder) => (
              <a
                key={builder.href}
                href={builder.href}
                className="px-5 py-2.5 text-sm font-semibold tracking-wide border border-[var(--lux-ink)]/20 text-[var(--lux-ink)] hover:bg-[var(--lux-ink)] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--lux-champagne)]"
              >
                {builder.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

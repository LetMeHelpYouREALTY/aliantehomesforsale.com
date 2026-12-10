'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type HubLink = {
  href: string;
  anchor: string;
  blurb: string;
};

const DEFAULT_LINKS: HubLink[] = [
  {
    href: '/homes-for-sale',
    anchor: 'Homes for sale Aliante Las Vegas',
    blurb: 'Live MLS listings in North Las Vegas 89084',
  },
  {
    href: '/new-construction',
    anchor: 'New homes for sale in Aliante Las Vegas',
    blurb: 'Independent buyer agency for builder contracts',
  },
  {
    href: '/sun-city-aliante',
    anchor: 'Sun City Aliante',
    blurb: 'Del Webb 55+ homes inside ZIP 89084',
  },
  {
    href: '/neighborhoods',
    anchor: 'Aliante neighborhoods guide',
    blurb: 'Club Aliante, Prominence, Desert Willows, Paseos',
  },
  {
    href: '/builders',
    anchor: 'Home builders near Aliante',
    blurb: 'Lennar, D.R. Horton, and Del Webb compared',
  },
  {
    href: '/property-management',
    anchor: 'Aliante homes for rent?',
    blurb: 'We sell homes — HOA management is Suite 100 next door',
  },
];

type HubLinkBandProps = {
  heading?: string;
  links?: HubLink[];
};

function pathMatchesHref(pathname: string, href: string): boolean {
  const pathOnly = href.split('#')[0] || href;
  return pathname === pathOnly;
}

/** Descriptive internal hub links — builds equity beyond nav/footer chrome. */
export default function HubLinkBand({
  heading = 'Start with these Aliante 89084 guides',
  links = DEFAULT_LINKS,
}: HubLinkBandProps) {
  const pathname = usePathname();
  const visibleLinks = links.filter((link) => !pathMatchesHref(pathname, link.href));

  return (
    <section className="py-14 md:py-20 px-4 bg-[var(--lux-stone)] border-y border-[var(--lux-mist)]">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold text-[var(--lux-champagne-deep)] mb-3">
          Internal guides · Aliante
        </p>
        <h2 className="lux-display text-3xl sm:text-4xl text-[var(--lux-ink)] mb-8">{heading}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block group border border-[var(--lux-mist)] bg-white p-5 hover:border-[var(--lux-champagne)] transition-colors"
              >
                <span className="font-semibold text-[var(--lux-navy)] group-hover:text-[var(--lux-champagne-deep)] group-hover:underline">
                  {link.anchor}
                </span>
                <span className="mt-2 block text-sm text-[var(--lux-slate)] leading-relaxed">
                  {link.blurb}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

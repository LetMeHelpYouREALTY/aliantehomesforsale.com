'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type SiteImage, siteImages } from '../../lib/content/site-images';
import HeadingPhoto from './HeadingPhoto';

interface ContextualLinksProps {
  variant: 'neighborhoods' | 'builders' | 'buying' | 'selling' | 'market';
}

function pathMatchesHref(pathname: string, href: string): boolean {
  const pathOnly = href.split('#')[0] || href;
  return pathname === pathOnly;
}

type LinkItem = {
  href: string;
  label: string;
};

type Band = {
  heading: string;
  image: SiteImage;
  gridClass: string;
  links: LinkItem[];
};

const BANDS: Record<ContextualLinksProps['variant'], Band> = {
  neighborhoods: {
    heading: 'Explore Aliante Neighborhoods',
    image: siteImages.neighborhoods,
    gridClass: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4',
    links: [
      { href: '/neighborhoods/prominence', label: 'The Prominence gated homes in Aliante →' },
      { href: '/neighborhoods/club-aliante', label: 'Club Aliante golf homes →' },
      { href: '/neighborhoods/desert-willows', label: 'Desert Willows Aliante homes →' },
      { href: '/neighborhoods/paseos', label: 'The Paseos Aliante homes →' },
      { href: '/sun-city-aliante', label: 'Sun City Aliante homes for sale →' },
      { href: '/gated-communities', label: 'Gated communities in Aliante →' },
      { href: '/homes-for-sale', label: 'Aliante homes for sale (live MLS) →' },
      { href: '/builders', label: 'Home builders near Aliante →' },
    ],
  },
  builders: {
    heading: 'Builders near Aliante 89084',
    image: siteImages.volumeBuilders,
    gridClass: 'grid grid-cols-2 md:grid-cols-3 gap-4',
    links: [
      { href: '/builders/lennar', label: 'Lennar homes in Aliante 89084 →' },
      { href: '/builders/dr-horton', label: 'D.R. Horton near Tule Springs →' },
      { href: '/builders/tri-pointe', label: 'Tri Pointe near Aliante →' },
      { href: '/builders/del-webb', label: 'Del Webb Sun City Aliante →' },
      { href: '/builders/toll-brothers', label: 'Toll Brothers near Aliante →' },
      { href: '/builders/incentives', label: 'Builder incentives near Aliante →' },
      { href: '/new-construction', label: 'New homes for sale in Aliante Las Vegas →' },
      { href: '/homes-for-sale', label: 'Aliante Las Vegas homes for sale →' },
      { href: '/neighborhoods', label: 'Aliante neighborhoods guide →' },
      { href: '/sun-city-aliante', label: 'Sun City Aliante →' },
    ],
  },
  buying: {
    heading: 'Home Buying Resources',
    image: siteImages.buyerTour,
    gridClass: 'grid grid-cols-2 md:grid-cols-3 gap-4',
    links: [
      { href: '/buyer-guide', label: 'Buyer representation in Aliante 89084 →' },
      { href: '/mortgage-calculator', label: 'Aliante mortgage payment estimate →' },
      { href: '/market-report', label: 'Aliante real estate market report →' },
      { href: '/schools', label: 'Schools near Aliante 89084 →' },
      { href: '/investment-analysis', label: 'Aliante investment analysis →' },
      { href: '/homes-for-sale', label: 'Aliante homes for sale →' },
      { href: '/neighborhoods', label: 'Aliante neighborhoods guide →' },
      { href: '/builders', label: 'Home builders near Aliante →' },
    ],
  },
  selling: {
    heading: 'Home Selling Resources',
    image: siteImages.sellerPrep,
    gridClass: 'grid grid-cols-2 md:grid-cols-3 gap-4',
    links: [
      { href: '/seller-checklist', label: 'Aliante seller checklist →' },
      { href: '/home-valuation', label: 'What’s my Aliante home worth? →' },
      { href: '/market-report', label: 'Aliante real estate market report →' },
      { href: '/homes-for-sale', label: 'Aliante homes for sale →' },
      { href: '/contact#schedule', label: 'Schedule an Aliante listing consult →' },
    ],
  },
  market: {
    heading: 'Related Market Information',
    image: siteImages.marketReport,
    gridClass: 'grid grid-cols-2 md:grid-cols-3 gap-4',
    links: [
      { href: '/homes-for-sale', label: 'Aliante homes for sale →' },
      { href: '/neighborhoods', label: 'Aliante neighborhoods guide →' },
      { href: '/new-construction', label: 'New construction near Aliante →' },
      { href: '/gated-communities', label: 'Gated communities in Aliante →' },
      { href: '/builders', label: 'Home builders near Aliante →' },
      { href: '/home-valuation', label: 'Aliante home valuation / CMA →' },
    ],
  },
};

export default function ContextualLinks({ variant }: ContextualLinksProps) {
  const band = BANDS[variant];
  const pathname = usePathname();
  const visibleLinks = band.links.filter((link) => !pathMatchesHref(pathname, link.href));

  return (
    <div className="border border-[var(--lux-mist)] bg-[var(--lux-stone)] p-8 my-12">
      <HeadingPhoto image={band.image} />
      <h3 className="lux-display text-2xl sm:text-3xl text-[var(--lux-ink)] mb-6">
        {band.heading}
      </h3>
      <div className={band.gridClass}>
        {visibleLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-[var(--lux-navy)] hover:text-[var(--lux-champagne-deep)] font-semibold hover:underline"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

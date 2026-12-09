'use client';

import { type SiteImage, siteImages } from '../../lib/content/site-images';
import HeadingPhoto from './HeadingPhoto';
import MediaImage from './MediaImage';

interface NeighborhoodCardProps {
  image: SiteImage;
  name: string;
  tag: string;
  description: string;
  features: string[];
  stats: { label: string; value: string }[];
  href: string;
  featured?: boolean;
}

function NeighborhoodCard({
  image,
  name,
  tag,
  description,
  features,
  stats,
  href,
  featured,
}: NeighborhoodCardProps) {
  return (
    <article
      className={`bg-white overflow-hidden border transition-shadow duration-300 hover:shadow-lg ${
        featured ? 'border-[var(--lux-champagne)]' : 'border-[var(--lux-mist)]'
      }`}
    >
      <div className="relative h-48">
        <MediaImage
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
          loading="lazy"
        />
        {featured ? (
          <div className="absolute top-4 right-4 bg-[var(--lux-ink)] text-[var(--lux-champagne)] px-3 py-1.5 text-xs uppercase tracking-[0.16em] font-semibold">
            Featured
          </div>
        ) : null}
      </div>

      <div className="p-6">
        <h3 className="lux-display text-2xl text-[var(--lux-ink)] mb-2">{name}</h3>
        <div className="inline-block border border-[var(--lux-champagne)]/50 text-[var(--lux-champagne-deep)] px-3 py-1 text-xs uppercase tracking-[0.14em] font-semibold mb-4">
          {tag}
        </div>

        <p className="text-[var(--lux-slate)] mb-6 leading-relaxed">{description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {features.map((feature) => (
            <span
              key={feature}
              className="bg-[var(--lux-stone)]/50 text-[var(--lux-slate)] px-3 py-1 text-xs font-medium"
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="space-y-2 mb-6 pb-6 border-b border-[var(--lux-mist)]">
          {stats.map((stat) => (
            <div key={stat.label} className="flex justify-between text-sm">
              <span className="font-semibold text-[var(--lux-navy)]">{stat.label}:</span>
              <span className="text-[var(--lux-slate)]">{stat.value}</span>
            </div>
          ))}
        </div>

        <a
          href={href}
          className="block w-full text-center py-3 px-6 font-semibold text-[var(--lux-ink)] bg-[var(--lux-champagne)] transition-colors hover:bg-[var(--lux-champagne-deep)] hover:text-white focus:ring-2 focus:ring-[var(--lux-champagne)]/40 focus:outline-none"
        >
          Explore {name}
        </a>
      </div>
    </article>
  );
}

export default function NeighborhoodCards() {
  const neighborhoods: NeighborhoodCardProps[] = [
    {
      image: siteImages.prominence,
      name: 'The Prominence',
      tag: 'Gated village',
      description:
        'Controlled-access village inside the Aliante master plan with premium finishes, private amenities, and proximity to Aliante Golf Club.',
      features: ['Near Aliante Golf Club', 'Gated entry', 'Community pool', 'Courts'],
      stats: [
        { label: 'Listings', value: 'Confirm live MLS' },
        { label: 'Home types', value: 'Single-family' },
        { label: 'Access', value: 'Gated' },
      ],
      href: '/neighborhoods/prominence',
      featured: true,
    },
    {
      image: siteImages.desertWillows,
      name: 'Desert Willows',
      tag: 'Open-access village',
      description:
        'Single- and two-story homes with parks nearby, community pools, and everyday access to shopping along Aliante Parkway.',
      features: ['Parks nearby', 'Community pools', 'Shopping nearby', 'Mixed floor plans'],
      stats: [
        { label: 'Listings', value: 'Confirm live MLS' },
        { label: 'Home types', value: 'Single-family, townhomes' },
        { label: 'Access', value: 'Open' },
      ],
      href: '/neighborhoods/desert-willows',
    },
    {
      image: siteImages.clubAliante,
      name: 'Club Aliante',
      tag: 'Golf-course living',
      description:
        'Guard-gated village with fairway lots next to Aliante Golf Club, clubhouse dining, and recreation amenities.',
      features: ['Fairway lots', 'Clubhouse', 'Dining', 'Fitness center'],
      stats: [
        { label: 'Listings', value: 'Confirm live MLS' },
        { label: 'Home types', value: 'Golf-course lots' },
        { label: 'Access', value: 'Gated' },
      ],
      href: '/neighborhoods/club-aliante',
    },
    {
      image: siteImages.paseos,
      name: 'The Paseos',
      tag: 'Open-access village',
      description:
        'Open-access village inside the Aliante master plan with parks, green space, and a mix of single-family homes and townhomes.',
      features: ['Green spaces', 'Trails nearby', 'Driveway parking', 'Townhomes + SFH'],
      stats: [
        { label: 'Listings', value: 'Confirm live MLS' },
        { label: 'Home types', value: 'Single-family, townhomes' },
        { label: 'Access', value: 'Open' },
      ],
      href: '/neighborhoods/paseos',
    },
    {
      image: siteImages.sunCity,
      name: 'Sun City Aliante',
      tag: 'Active adult 55+',
      description:
        'Del Webb 55+ village inside ZIP 89084 — not Ardiente (89081). Golf nearby, clubs, fitness, and low-maintenance single-story plans.',
      features: ['Aliante Golf Club nearby', 'Clubs', 'Fitness', 'Single-story plans'],
      stats: [
        { label: 'Listings', value: 'Confirm live MLS' },
        { label: 'Home types', value: 'Single-family, villas' },
        { label: 'Age requirement', value: '55+ community' },
      ],
      href: '/sun-city-aliante',
    },
    {
      image: siteImages.tuleSprings,
      name: 'Villages at Tule Springs',
      tag: 'New construction nearby',
      description:
        'New-construction communities east of Aliante near Floyd Lamb Park. Compare Tule Springs inventory with Aliante resale before you tour.',
      features: ['New construction', 'Floyd Lamb Park', 'Modern floor plans', 'Near 89084'],
      stats: [
        { label: 'Listings', value: 'Confirm live inventory' },
        { label: 'Home types', value: 'New construction' },
        { label: 'Location', value: 'East of Aliante' },
      ],
      href: '/neighborhoods/tule-springs',
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 bg-[var(--lux-stone)]/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold text-[var(--lux-champagne-deep)] mb-4">
            Villages · ZIP 89084
          </p>
          <h2 className="lux-display text-3xl sm:text-4xl md:text-5xl text-[var(--lux-ink)] mb-4">
            Aliante villages in North Las Vegas 89084
          </h2>
          <p className="text-lg sm:text-xl text-[var(--lux-slate)] max-w-3xl mx-auto">
            Club Aliante, gated villages, Sun City Aliante 55+, open-access streets, and nearby Tule
            Springs new construction. Confirm live MLS before you offer.
          </p>
        </div>
        <HeadingPhoto
          image={siteImages.neighborhoods}
          caption="Aliante villages in North Las Vegas 89084 — confirm live MLS before you offer"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {neighborhoods.map((neighborhood) => (
            <NeighborhoodCard key={neighborhood.href} {...neighborhood} />
          ))}
        </div>
      </div>
    </section>
  );
}

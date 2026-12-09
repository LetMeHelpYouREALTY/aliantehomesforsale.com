'use client';

import { type SiteImage, siteImages } from '../../lib/content/site-images';
import CardPhoto from './CardPhoto';
import HeadingPhoto from './HeadingPhoto';

interface BuilderCardProps {
  name: string;
  badge: string;
  stats: { value: string; label: string }[];
  title: string;
  description: string;
  communities: string[];
  incentives: string[];
  primaryCTA: { text: string; href: string };
  secondaryCTA: { text: string; href: string };
  image: SiteImage;
  featured?: boolean;
}

function BuilderCard({
  name,
  badge,
  stats,
  title,
  description,
  communities,
  incentives,
  primaryCTA,
  secondaryCTA,
  image,
  featured,
}: BuilderCardProps) {
  return (
    <article
      className={`bg-white overflow-hidden border transition-shadow duration-300 hover:shadow-lg ${
        featured ? 'border-[var(--lux-champagne)]' : 'border-[var(--lux-mist)]'
      }`}
    >
      <div className="bg-[var(--lux-ink)] p-6 text-white">
        <div className="flex justify-between items-start mb-4 gap-3">
          <div className="lux-display text-2xl sm:text-3xl tracking-wide">{name}</div>
          <div className="shrink-0 border border-[var(--lux-champagne)]/50 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-[var(--lux-champagne)]">
            {badge}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-lg font-semibold text-[var(--lux-champagne)]">{stat.value}</div>
              <div className="text-xs text-white/70 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6">
        <CardPhoto image={image} heightClass="h-36" />
        <h3 className="lux-display text-2xl text-[var(--lux-ink)] mb-3">{title}</h3>
        <p className="text-[var(--lux-slate)] mb-6 leading-relaxed">{description}</p>

        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-[0.16em] font-semibold text-[var(--lux-champagne-deep)] mb-3">
            Relative to Aliante 89084
          </h4>
          <ul className="space-y-2">
            {communities.map((community) => (
              <li
                key={community}
                className="flex items-start gap-2 text-sm text-[var(--lux-slate)]"
              >
                <span className="text-[var(--lux-champagne)] font-bold flex-shrink-0">▸</span>
                <span>{community}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6 bg-[var(--lux-stone)]/40 border border-[var(--lux-mist)] p-4">
          <h4 className="text-sm uppercase tracking-[0.16em] font-semibold text-[var(--lux-ink)] mb-3">
            Incentives
          </h4>
          <ul className="space-y-2">
            {incentives.map((incentive) => (
              <li
                key={incentive}
                className="flex items-start gap-2 text-sm text-[var(--lux-slate)]"
              >
                <span className="text-[var(--lux-champagne-deep)] flex-shrink-0">•</span>
                <span>{incentive}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={primaryCTA.href}
            className="flex-1 text-center py-3 px-6 font-semibold text-[var(--lux-ink)] bg-[var(--lux-champagne)] transition-colors hover:bg-[var(--lux-champagne-deep)] hover:text-white focus:ring-2 focus:ring-[var(--lux-champagne)]/40 focus:outline-none"
          >
            {primaryCTA.text}
          </a>
          <a
            href={secondaryCTA.href}
            className="flex-1 text-center py-3 px-6 font-semibold text-[var(--lux-navy)] border border-[var(--lux-navy)] transition-colors hover:bg-[var(--lux-navy)] hover:text-white focus:ring-2 focus:ring-[var(--lux-navy)]/30 focus:outline-none"
          >
            {secondaryCTA.text}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function TopBuilders() {
  const builders: BuilderCardProps[] = [
    {
      name: 'LENNAR',
      badge: 'Inside 89084',
      stats: [
        { value: 'Aliante', label: 'Master plan' },
        { value: 'Live', label: 'Inventory' },
        { value: 'Confirm', label: 'Price sheet' },
      ],
      title: 'Lennar — independent buyer representation',
      image: siteImages.lennar,
      description:
        'I represent you on the Lennar contract in ZIP 89084 — not the builder. Confirm live spec homes, lot premiums, and incentives before you write.',
      communities: [
        'Communities inside Aliante / North Las Vegas 89084',
        'Confirm current collections on the Lennar sheet',
        'Independent buyer agency at no extra cost on participating sales — confirm in writing',
      ],
      incentives: [
        'Confirm today’s closing-cost, buydown, and upgrade offers',
        'I will not publish a stale dollar amount',
        'Register with me before you tour the model',
      ],
      primaryCTA: { text: 'Lennar in Aliante 89084', href: '/builders/lennar' },
      secondaryCTA: { text: 'Schedule Tour', href: '/contact' },
      featured: true,
    },
    {
      name: 'D.R. HORTON',
      badge: 'Tule Springs',
      stats: [
        { value: 'Nearby', label: 'Not inside Aliante' },
        { value: 'Live', label: 'Inventory' },
        { value: 'Confirm', label: 'Price sheet' },
      ],
      title: 'D.R. Horton — Villages at Tule Springs',
      image: siteImages.drHorton,
      description:
        'Compare Tule Springs new homes with Aliante resale. D.R. Horton is adjacent to Aliante, not inside the master plan. Confirm live inventory before you tour.',
      communities: [
        'Villages at Tule Springs, North Las Vegas',
        'Not currently a substitute for an Aliante 89084 address',
        'Independent buyer agency on the Horton contract',
      ],
      incentives: [
        'Confirm today’s incentive sheet with me',
        'I will not quote a stale median or “homes sold in 8 days” figure',
        'Register before the model tour so representation is documented',
      ],
      primaryCTA: { text: 'D.R. Horton buyer notes', href: '/builders/dr-horton' },
      secondaryCTA: { text: 'Schedule Tule Springs tour', href: '/contact' },
      featured: true,
    },
    {
      name: 'TRI POINTE',
      badge: 'Not inside 89084',
      stats: [
        { value: 'NW LV', label: 'Current map' },
        { value: 'Live', label: 'Inventory' },
        { value: 'Confirm', label: 'Community' },
      ],
      title: 'Tri Pointe Homes — northwest Las Vegas',
      image: siteImages.triPointe,
      description:
        'Tri Pointe is not currently listing a community inside the Aliante master plan. Active collections are northwest (Kyle Pointe and Citrine near Skye Canyon).',
      communities: [
        'Kyle Pointe and Citrine — northwest Las Vegas, not ZIP 89084',
        'Compare with Lennar and Aliante resale if you need an Aliante address',
      ],
      incentives: [
        'Confirm live inventory at the community you will actually tour',
        'Do not assume an Aliante Highlands collection exists',
      ],
      primaryCTA: { text: 'Tri Pointe buyer notes', href: '/builders/tri-pointe' },
      secondaryCTA: { text: 'Book Showing', href: '/contact' },
    },
    {
      name: 'DEL WEBB',
      badge: 'Sun City 55+',
      stats: [
        { value: '55+', label: 'Age qualified' },
        { value: '89084', label: 'ZIP' },
        { value: 'Confirm', label: 'Inventory' },
      ],
      title: 'Del Webb — Sun City Aliante',
      image: siteImages.delWebb,
      description:
        'Age-qualified Del Webb inside ZIP 89084 — not Ardiente (89081), not Del Webb Summerlin. Confirm live inventory and age occupancy rules before you offer.',
      communities: [
        'Sun City Aliante 55+ inside the Aliante master plan',
        'Ardiente is a different 55+ community in ZIP 89081',
      ],
      incentives: [
        'Confirm today’s Del Webb sheet',
        'I will not publish a stale price range as current',
      ],
      primaryCTA: { text: 'Del Webb buyer notes', href: '/builders/del-webb' },
      secondaryCTA: { text: 'Sun City Aliante', href: '/sun-city-aliante' },
    },
    {
      name: 'TOLL BROTHERS',
      badge: 'Not inside 89084',
      stats: [
        { value: '89131', label: 'Elkhorn Grove' },
        { value: 'Live', label: 'Inventory' },
        { value: 'Confirm', label: 'Rate sheet' },
      ],
      title: 'Toll Brothers — Elkhorn Grove',
      image: siteImages.tollBrothers,
      description:
        'Toll Brothers is not currently building inside Aliante ZIP 89084. Closest community: Elkhorn Grove, 5819 Kings Bluff Ave, Las Vegas NV 89131.',
      communities: [
        'Elkhorn Grove, Las Vegas 89131 — not Aliante 89084',
        'Confirm live inventory before you tour',
      ],
      incentives: [
        'Confirm today’s buydown and credit sheet — I will not quote a stale rate',
        'Register with me before the model so representation is documented',
      ],
      primaryCTA: { text: 'Toll Brothers buyer notes', href: '/builders/toll-brothers' },
      secondaryCTA: { text: 'Schedule Private Tour', href: '/contact' },
      featured: true,
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 bg-[var(--lux-stone)]/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold text-[var(--lux-champagne-deep)] mb-4">
            New construction · ZIP 89084
          </p>
          <h2 className="lux-display text-3xl sm:text-4xl md:text-5xl text-[var(--lux-ink)] mb-4">
            New-home builders near Aliante 89084
          </h2>
          <p className="text-lg sm:text-xl text-[var(--lux-slate)] mb-8 max-w-3xl mx-auto">
            Independent buyer’s agent. Confirm live inventory — I will not publish a stale count.
          </p>
          <div className="max-w-4xl mx-auto text-left">
            <HeadingPhoto
              image={siteImages.builders}
              caption="Builders active near Aliante 89084 — confirm the live map before you tour"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {builders.map((builder) => (
            <BuilderCard key={builder.name} {...builder} />
          ))}
        </div>
      </div>
    </section>
  );
}

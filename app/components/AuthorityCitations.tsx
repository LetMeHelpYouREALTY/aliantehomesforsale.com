import { siteConfig } from '../../lib/site-config';

type Citation = {
  href: string;
  label: string;
  note: string;
};

const LICENSE_LOOKUP = 'https://red.prod.secure.nv.gov/Lookup/LicenseLookup.aspx';

const CITATIONS: Record<'about' | 'contact' | 'property-management', Citation[]> = {
  about: [
    {
      href: LICENSE_LOOKUP,
      label: 'Nevada Real Estate Division license lookup',
      note: `Verify license ${siteConfig.agentLicense}`,
    },
    {
      href: 'https://www.bhhsnv.com/real-estate-agent/4986/dr-jan-duffy',
      label: 'Berkshire Hathaway HomeServices Nevada Properties profile',
      note: 'Brokerage agent page',
    },
    {
      href: 'https://www.linkedin.com/in/drjanduffy',
      label: 'Dr. Jan Duffy on LinkedIn',
      note: 'Professional profile',
    },
  ],
  contact: [
    {
      href: siteConfig.maps.directionsUrl,
      label: 'Google Maps directions to Suite 275',
      note: '2590 Nature Park Drive, North Las Vegas 89084',
    },
    {
      href: siteConfig.calendly.events.consultation.url,
      label: 'Schedule on Calendly',
      note: '15-minute consultation',
    },
    {
      href: 'https://www.bhhsnv.com/real-estate-agent/4986/dr-jan-duffy',
      label: 'BHHS Nevada Properties agent page',
      note: 'Brokerage listing',
    },
  ],
  'property-management': [
    {
      href: 'https://www.fsresidential.com/',
      label: 'FirstService Residential',
      note: 'Aliante Master Association management — Suite 100',
    },
    {
      href: '/homes-for-sale',
      label: 'Aliante homes for sale',
      note: 'Buy or sell with Suite 275 — we do not manage leases',
    },
    {
      href: '/contact',
      label: 'Contact Dr. Jan Duffy',
      note: 'Listing and buyer representation only',
    },
  ],
};

type AuthorityCitationsProps = {
  variant: keyof typeof CITATIONS;
  heading?: string;
};

/**
 * Sparse outbound (and a few internal) citations for E-E-A-T.
 * External URLs open in a new tab with noopener; they do not inflate GSC “External links”
 * (that report is inbound-only) but they clarify entities for users and crawlers.
 */
export default function AuthorityCitations({
  variant,
  heading = 'Verified references',
}: AuthorityCitationsProps) {
  const items = CITATIONS[variant];

  return (
    <section className="py-12 px-4">
      <div className="max-w-3xl mx-auto border border-[var(--lux-mist)] bg-[var(--lux-stone)] p-6 md:p-8">
        <h2 className="lux-display text-2xl text-[var(--lux-ink)] mb-4">{heading}</h2>
        <ul className="space-y-3">
          {items.map((item) => {
            const external = item.href.startsWith('http');
            return (
              <li key={item.href} className="text-sm leading-relaxed">
                <a
                  href={item.href}
                  className="font-semibold text-[var(--lux-navy)] hover:underline"
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {item.label}
                </a>
                <span className="text-[var(--lux-slate)]"> — {item.note}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

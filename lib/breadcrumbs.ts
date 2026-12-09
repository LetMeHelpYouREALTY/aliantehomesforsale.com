import { siteConfig } from './site-config';

const SEGMENT_LABELS: Record<string, string> = {
  about: 'About',
  accessibility: 'Accessibility',
  builders: 'Builders',
  'buyer-guide': 'Buyer Guide',
  contact: 'Contact',
  compare: 'Compare Villages',
  'club-aliante': 'Club Aliante',
  'del-webb': 'Del Webb',
  'desert-willows': 'Desert Willows',
  'dr-horton': 'D.R. Horton',
  'fair-housing': 'Fair Housing',
  'gated-communities': 'Gated Communities',
  'golf-homes': 'Golf Homes',
  'home-valuation': 'Home Valuation',
  'homes-for-sale': 'Homes for Sale',
  incentives: 'Builder Incentives',
  'investment-analysis': 'Investment Analysis',
  lennar: 'Lennar',
  'market-report': 'Market Report',
  'mortgage-calculator': 'Mortgage Calculator',
  neighborhoods: 'Neighborhoods',
  'new-construction': 'New Construction',
  paseos: 'The Paseos',
  'privacy-policy': 'Privacy Policy',
  prominence: 'The Prominence',
  'property-management': 'Property Management',
  'richmond-american': 'Richmond American',
  schools: 'Schools',
  search: 'Search',
  'seller-checklist': 'Seller Checklist',
  'sun-city': 'Sun City Aliante',
  'sun-city-aliante': 'Sun City Aliante',
  'terms-of-service': 'Terms of Service',
  'toll-brothers': 'Toll Brothers',
  'tri-pointe': 'Tri Pointe',
  'tule-springs': 'Villages at Tule Springs',
};

export type BreadcrumbItem = {
  name: string;
  url: string;
};

/** Path segments allowed in crumbs — blocks XSS payloads in unknown routes / 404s. */
const SAFE_SEGMENT = /^[a-z0-9][a-z0-9-]{0,80}$/i;

export function segmentLabel(segment: string): string {
  return (
    SEGMENT_LABELS[segment] ??
    segment
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  );
}

/** Build crumb trail for a pathname (homepage returns empty — no crumbs on `/`). */
export function breadcrumbsForPath(pathname: string): BreadcrumbItem[] {
  if (!pathname || pathname === '/') return [];

  const pathSegments = pathname
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    })
    .filter((segment) => SAFE_SEGMENT.test(segment));

  if (pathSegments.length === 0) return [];

  return [
    { name: 'Home', url: '/' },
    ...pathSegments.map((segment, index) => ({
      name: segmentLabel(segment),
      url: `/${pathSegments.slice(0, index + 1).join('/')}`,
    })),
  ];
}

export function breadcrumbListSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.url === '/' ? '' : item.url}`,
    })),
  };
}

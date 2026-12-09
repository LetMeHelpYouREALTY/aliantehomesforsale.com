import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import CommunityAmenities from '../components/CommunityAmenities';
import ContextualLinks from '../components/ContextualLinks';
import NeighborhoodCards from '../components/NeighborhoodCards';
import NeighborhoodComparison from '../components/NeighborhoodComparison';
import NeighborhoodsCTA from '../components/NeighborhoodsCTA';
import NeighborhoodsHero from '../components/NeighborhoodsHero';
import PageFAQ from '../components/PageFAQ';

export const metadata = pageMetadata({
  title: 'Aliante Neighborhoods Guide | Club Aliante, Prominence, Sun City',
  description:
    'Compare Aliante neighborhoods in North Las Vegas 89084 — Club Aliante, The Prominence, Desert Willows, The Paseos, Sun City 55+, and Tule Springs. Call (702) 500-1332.',
  path: '/neighborhoods',
  keywords:
    'aliante neighborhoods, aliante north las vegas real estate, club aliante, sun city aliante, gated communities 89084',
});

export default function Neighborhoods() {
  return (
    <>
      {/* Neighborhood ItemList lives in sitewide EntityGraphSchema — no duplicate StructuredData. */}
      <main className="neighborhoods-page">
        {/* Hero Section */}
        <NeighborhoodsHero
          title="Aliante neighborhoods guide — gated, golf, and 55+"
          subtitle="Compare Club Aliante, The Prominence, Desert Willows, The Paseos, Sun City Aliante, and nearby Tule Springs. Call (702) 500-1332."
          image={pageHero('/neighborhoods')}
        />

        {/* Neighborhood Cards */}
        <NeighborhoodCards />

        {/* Contextual Links */}
        <div className="px-4">
          <ContextualLinks variant="neighborhoods" />
        </div>

        {/* Community Amenities */}
        <CommunityAmenities />

        {/* Neighborhood Comparison Table */}
        <NeighborhoodComparison
          heading="Aliante villages in ZIP 89084"
          subheading="Club Aliante, Prominence, Desert Willows, The Paseos, Sun City Aliante 55+, and nearby Tule Springs. Confirm live MLS prices."
        />

        {/* CTA Section */}
        <PageFAQ path="/neighborhoods" title="Aliante neighborhoods FAQ" />
        <NeighborhoodsCTA />
      </main>
    </>
  );
}

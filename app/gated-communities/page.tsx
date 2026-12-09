import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import EnhancedFeaturedProperties from '../components/EnhancedFeaturedProperties';
import GatedCommunitiesContent from '../components/GatedCommunitiesContent';
import HomesCTA from '../components/HomesCTA';
import NeighborhoodCards from '../components/NeighborhoodCards';
import PageFAQ from '../components/PageFAQ';
import PageHero from '../components/PageHero';

export const metadata = pageMetadata({
  title: 'Gated Communities in Aliante Las Vegas | Club Aliante & Prominence',
  description:
    'Gated communities inside Aliante, North Las Vegas 89084 — Club Aliante, The Prominence, Courts at Aliante. Controlled access + live MLS. Call (702) 500-1332.',
  path: '/gated-communities',
  keywords:
    'gated community, gated communities aliante, club aliante, the prominence, courts at aliante, north las vegas 89084',
});

export default function GatedCommunities() {
  return (
    <main>
      <PageHero
        eyebrow="Controlled access · Aliante master plan"
        title="Gated communities inside Aliante, North Las Vegas 89084"
        subtitle="Staffed and controlled-access villages with recreation campuses. Call (702) 500-1332 to tour current listings."
        image={pageHero('/gated-communities')}
      />
      <GatedCommunitiesContent />
      <NeighborhoodCards />
      <EnhancedFeaturedProperties />
      <PageFAQ path="/gated-communities" title="Aliante gated communities FAQ" />
      <HomesCTA />
    </main>
  );
}

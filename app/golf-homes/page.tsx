import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import GolfHomesContent from '../components/GolfHomesContent';
import HomesCTA from '../components/HomesCTA';
import NeighborhoodCards from '../components/NeighborhoodCards';
import PageFAQ from '../components/PageFAQ';
import PageHero from '../components/PageHero';

export const metadata = pageMetadata({
  title: 'Aliante Golf Homes | Fairway Lots North Las Vegas 89084',
  description:
    'Luxury fairway-lot homes next to Aliante Golf Club in North Las Vegas 89084. Lot position, public course facts, Club Aliante. Call (702) 500-1332.',
  path: '/golf-homes',
});

export default function GolfHomes() {
  return (
    <main>
      <PageHero
        eyebrow="Golf-course living · ZIP 89084"
        title="Aliante golf homes along a city-owned championship course"
        subtitle="Fairway and near-fairway lots next to Aliante Golf Club. I represent you on the purchase. Call (702) 500-1332."
        image={pageHero('/golf-homes')}
      />
      <GolfHomesContent />
      <NeighborhoodCards />
      <PageFAQ path="/golf-homes" title="Golf-course lot FAQ" />
      <HomesCTA />
    </main>
  );
}

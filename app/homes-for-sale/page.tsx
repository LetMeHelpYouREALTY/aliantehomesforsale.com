import { pageMetadata } from '../../lib/seo-utils';
import CalendlyAfterListings from '../components/CalendlyAfterListings';
import HomesCTA from '../components/HomesCTA';
import HomesForSaleHero from '../components/HomesForSaleHero';
import HomesMarketSnapshot from '../components/HomesMarketSnapshot';
import HomesSearchTips from '../components/HomesSearchTips';
import HubLinkBand from '../components/HubLinkBand';
import PageFAQ from '../components/PageFAQ';
import PropertyCategories from '../components/PropertyCategories';
import RealScoutSearchSection from '../components/RealScoutSearchSection';

export const metadata = pageMetadata({
  title: 'Homes for Sale Aliante Las Vegas | Live MLS in ZIP 89084',
  description:
    'Homes for sale Aliante Las Vegas — live MLS for Club Aliante, gated villages, golf lots, and Sun City 55+. Not a portal scrape. Updates about every 15 minutes. Call (702) 500-1332.',
  path: '/homes-for-sale',
  keywords:
    'homes for sale aliante las vegas, aliante las vegas homes for sale, aliante homes for sale, aliante las vegas, sun city aliante',
});

export default function HomesForSale() {
  return (
    <main className="homes-for-sale-page">
      <HomesForSaleHero />

      <RealScoutSearchSection />
      <CalendlyAfterListings />

      <PropertyCategories />

      <HomesMarketSnapshot />

      <HomesSearchTips />

      <HubLinkBand heading="Related Aliante searches people ask next" />

      <PageFAQ path="/homes-for-sale" title="Aliante Las Vegas homes for sale — FAQ" />

      <HomesCTA />
    </main>
  );
}

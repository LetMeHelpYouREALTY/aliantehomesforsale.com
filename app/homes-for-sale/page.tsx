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
  title: 'Aliante Las Vegas Homes for Sale | Live MLS in ZIP 89084',
  description:
    'Aliante Las Vegas homes for sale on live MLS — not a stale portal scrape. Club Aliante, gated villages, golf lots, Sun City 55+. Updates about every 15 minutes. Call (702) 500-1332.',
  path: '/homes-for-sale',
  keywords:
    'aliante las vegas homes, aliante homes for sale, aliante las vegas, north las vegas 89084 mls, sun city aliante',
});

export default function HomesForSale() {
  return (
    <>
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
    </>
  );
}

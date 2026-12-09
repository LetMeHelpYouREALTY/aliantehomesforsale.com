import { pageMetadata } from '../../lib/seo-utils';
import AlianteFAQ from '../components/AlianteFAQ';
import CalendlyAfterListings from '../components/CalendlyAfterListings';
import HomesCTA from '../components/HomesCTA';
import HomesForSaleHero from '../components/HomesForSaleHero';
import HomesMarketSnapshot from '../components/HomesMarketSnapshot';
import HomesSearchTips from '../components/HomesSearchTips';
import PropertyCategories from '../components/PropertyCategories';
import RealScoutSearchSection from '../components/RealScoutSearchSection';

export const metadata = pageMetadata({
  title: 'Aliante Homes for Sale | Live MLS Listings North Las Vegas 89084',
  description:
    'Browse Aliante homes for sale on live MLS — Club Aliante, gated villages, golf lots, Sun City 55+. Updates about every 15 minutes. Call (702) 500-1332.',
  path: '/homes-for-sale',
  keywords:
    'aliante homes for sale, aliante homes, north las vegas 89084 mls, club aliante, sun city aliante',
});

export default function HomesForSale() {
  return (
    <>
      <main className="homes-for-sale-page">
        {/* Hero Section */}
        <HomesForSaleHero />

        {/* RealScout search: right below hero (primary lead-gen) */}
        <RealScoutSearchSection />
        <CalendlyAfterListings />

        {/* Property Categories */}
        <PropertyCategories />

        {/* Market Snapshot */}
        <HomesMarketSnapshot />

        {/* Search Tips */}
        <HomesSearchTips />

        {/* FAQ Section */}
        <AlianteFAQ />

        {/* CTA Section */}
        <HomesCTA />
      </main>
    </>
  );
}

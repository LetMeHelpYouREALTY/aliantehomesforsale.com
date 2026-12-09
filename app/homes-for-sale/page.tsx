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
  title: 'Aliante Homes for Sale | Luxury MLS Listings, North Las Vegas 89084',
  description:
    'Luxury Aliante homes for sale in North Las Vegas 89084. MLS about every 15 minutes — gated, golf, Sun City 55+. Call (702) 500-1332.',
  path: '/homes-for-sale',
  keywords:
    'Aliante homes for sale, luxury North Las Vegas homes, 89084 MLS, Club Aliante, Sun City Aliante',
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

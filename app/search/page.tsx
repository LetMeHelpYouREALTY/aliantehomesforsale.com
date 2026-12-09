import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import CalendlyAfterListings from '../components/CalendlyAfterListings';
import HomesCTA from '../components/HomesCTA';
import HomesForSaleHero from '../components/HomesForSaleHero';
import HomesSearchTips from '../components/HomesSearchTips';
import PageFAQ from '../components/PageFAQ';
import PropertyCategories from '../components/PropertyCategories';
import RealScoutSearchSection from '../components/RealScoutSearchSection';
import SearchPageContent from '../components/SearchPageContent';

export const metadata = pageMetadata({
  title: 'Search Aliante MLS | Realtor Filters, North Las Vegas 89084',
  description:
    'Search Aliante homes for sale with MLS filters. ZIP 89084. Updated about every 15 minutes. Call (702) 500-1332.',
  path: '/search',
  // Tool UI — keep crawlable links, stop competing with /homes-for-sale in SERPs.
  noindex: true,
});

export default function Search() {
  return (
    <main>
      <HomesForSaleHero
        title="Search Aliante MLS | Realtor Filters for North Las Vegas 89084"
        subtitle="Filter Club Aliante, gated villages, and Sun City Aliante. Listings update about every 15 minutes."
        image={pageHero('/search')}
      />
      <RealScoutSearchSection />
      <CalendlyAfterListings />
      <SearchPageContent />
      <PropertyCategories />
      <HomesSearchTips />
      <PageFAQ path="/search" title="Aliante MLS search FAQ" />
      <HomesCTA />
    </main>
  );
}

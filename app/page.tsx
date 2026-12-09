import { pageMetadata } from '../lib/seo-utils';
import { HomeSectionsBottom, HomeSectionsTop } from './components/HomeSections';
import LatestNewsSection from './components/LatestNewsSection';

export const metadata = pageMetadata({
  title: 'Aliante Las Vegas | Luxury Homes for Sale, North Las Vegas 89084',
  description:
    'Luxury Aliante homes for sale in North Las Vegas 89084 — Club Aliante, golf-course lots, Sun City 55+. MLS about every 15 minutes. Call (702) 500-1332.',
  path: '/',
  keywords:
    'Aliante North Las Vegas homes for sale, luxury Aliante real estate, Club Aliante, Sun City Aliante, golf homes 89084, gated Aliante',
});

export default function Home() {
  return (
    <main>
      <HomeSectionsTop />
      <LatestNewsSection />
      <HomeSectionsBottom />
    </main>
  );
}

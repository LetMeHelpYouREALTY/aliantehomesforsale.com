import { Suspense } from 'react';
import { pageMetadata } from '../lib/seo-utils';
import { HomeSectionsBottom, HomeSectionsTop } from './components/HomeSections';
import LatestNewsSection from './components/LatestNewsSection';

export const metadata = pageMetadata({
  title: 'Aliante Homes for Sale | North Las Vegas 89084 Luxury MLS',
  description:
    'Aliante homes for sale in North Las Vegas 89084. Live MLS for Club Aliante, The Prominence, Desert Willows, and Sun City 55+. Call (702) 500-1332.',
  path: '/',
  keywords:
    'aliante homes, aliante homes for sale, homes for sale aliante las vegas, new homes for sale in aliante las vegas, sun city aliante, aliante real estate 89084',
});

function LatestNewsFallback() {
  return (
    <section
      className="py-16 px-4 bg-[#f7f9fc]"
      aria-hidden
      aria-busy="true"
    >
      <div className="max-w-7xl mx-auto min-h-[280px]" />
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <HomeSectionsTop />
      <Suspense fallback={<LatestNewsFallback />}>
        <LatestNewsSection />
      </Suspense>
      <HomeSectionsBottom />
    </main>
  );
}

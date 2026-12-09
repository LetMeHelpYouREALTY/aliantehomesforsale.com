import { type SiteImage, siteImages } from '../../lib/content/site-images';
import PageHero from './PageHero';

type HomesForSaleHeroProps = {
  title?: string;
  subtitle?: string;
  image?: SiteImage;
};

export default function HomesForSaleHero({
  title = 'Homes for sale Aliante Las Vegas — live MLS in ZIP 89084',
  subtitle = 'Club Aliante, gated villages, fairway lots, and Sun City Aliante 55+. MLS feed — not a portal scrape. Updates about every 15 minutes. Call (702) 500-1332.',
  image = siteImages.luxuryHero,
}: HomesForSaleHeroProps) {
  return <PageHero eyebrow="MLS · ZIP 89084" title={title} subtitle={subtitle} image={image} />;
}

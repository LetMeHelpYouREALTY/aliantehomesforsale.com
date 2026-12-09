import { type SiteImage, siteImages } from '../../lib/content/site-images';
import PageHero from './PageHero';

type HomesForSaleHeroProps = {
  title?: string;
  subtitle?: string;
  image?: SiteImage;
};

export default function HomesForSaleHero({
  title = 'Aliante homes for sale — live MLS in North Las Vegas 89084',
  subtitle = 'Club Aliante, gated villages, fairway lots, and Sun City Aliante 55+. Listings refresh about every 15 minutes. Call (702) 500-1332.',
  image = siteImages.luxuryHero,
}: HomesForSaleHeroProps) {
  return <PageHero eyebrow="MLS · ZIP 89084" title={title} subtitle={subtitle} image={image} />;
}

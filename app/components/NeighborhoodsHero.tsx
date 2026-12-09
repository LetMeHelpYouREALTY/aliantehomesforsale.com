import { type SiteImage, siteImages } from '../../lib/content/site-images';
import PageHero from './PageHero';

type NeighborhoodsHeroProps = {
  title?: string;
  subtitle?: string;
  image?: SiteImage;
};

export default function NeighborhoodsHero({
  title = 'Aliante neighborhoods — gated, golf, and 55+ villages',
  subtitle = 'Club Aliante, The Prominence, Desert Willows, The Paseos, Sun City Aliante, and nearby Tule Springs. Call (702) 500-1332.',
  image = siteImages.luxuryMasterplan,
}: NeighborhoodsHeroProps) {
  return (
    <PageHero
      eyebrow="Villages inside the master plan"
      title={title}
      subtitle={subtitle}
      image={image}
    />
  );
}

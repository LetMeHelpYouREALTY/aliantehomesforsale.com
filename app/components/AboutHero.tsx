import { type SiteImage, siteImages } from '../../lib/content/site-images';
import { siteConfig } from '../../lib/site-config';
import PageHero from './PageHero';

type AboutHeroProps = {
  title?: string;
  subtitle?: string;
  image?: SiteImage;
};

export default function AboutHero({
  title = 'Dr. Jan Duffy — Aliante luxury realtor, North Las Vegas 89084',
  subtitle = `Buyer agency, listings, new-construction representation, and Sun City Aliante 55+. Licensed since 2008 · 35 years in Las Vegas. Call ${siteConfig.phone}.`,
  image = siteImages.about,
}: AboutHeroProps) {
  return (
    <PageHero
      eyebrow="BHHS Nevada Properties · S.0197614.LLC"
      title={title}
      subtitle={subtitle}
      image={image}
    />
  );
}

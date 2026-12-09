import { type SiteImage, siteImages } from '../../lib/content/site-images';
import { siteConfig } from '../../lib/site-config';
import PageHero from './PageHero';

type ContactHeroProps = {
  title?: string;
  subtitle?: string;
  image?: SiteImage;
};

export default function ContactHero({
  title = 'Contact your Aliante realtor — North Las Vegas 89084',
  subtitle = `Buyer or seller representation in ZIP 89084. Office at 2590 Nature Park Drive, Suite 275. Call ${siteConfig.phone}.`,
  image = siteImages.contact,
}: ContactHeroProps) {
  return <PageHero eyebrow="Office · Suite 275" title={title} subtitle={subtitle} image={image} />;
}

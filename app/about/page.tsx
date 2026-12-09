import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import AboutCommitment from '../components/AboutCommitment';
import AboutCTA from '../components/AboutCTA';
import AboutExpertise from '../components/AboutExpertise';
import AboutFAQ from '../components/AboutFAQ';
import AboutHero from '../components/AboutHero';
import AboutStats from '../components/AboutStats';
import AboutWhyChooseUs from '../components/AboutWhyChooseUs';
import AuthorityCitations from '../components/AuthorityCitations';
import HubLinkBand from '../components/HubLinkBand';

export const metadata = pageMetadata({
  title: 'Aliante Realtor | Dr. Jan Duffy, North Las Vegas 89084',
  description:
    'Meet Dr. Jan Duffy, Aliante realtor licensed since 2008 · 35 years in Las Vegas. Buyer and seller representation in ZIP 89084. Call (702) 500-1332.',
  path: '/about',
});

export default function About() {
  return (
    <main className="about-page">
      {/* Hero Section */}
      <AboutHero image={pageHero('/about')} />

      {/* Stats Section */}
      <AboutStats />

      {/* Expertise Section */}
      <AboutExpertise />

      {/* Why Choose Us Section */}
      <AboutWhyChooseUs />

      {/* Commitment Section */}
      <AboutCommitment />

      {/* FAQ with schema (AEO) */}
      <AboutFAQ />

      <AuthorityCitations variant="about" heading="License, brokerage, and profiles" />
      <HubLinkBand heading="Aliante pages clients ask for next" />

      {/* CTA Section */}
      <AboutCTA />
    </main>
  );
}

import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import AuthorityCitations from '../components/AuthorityCitations';
import ContactFAQ from '../components/ContactFAQ';
import ContactHero from '../components/ContactHero';
import ContactMethods from '../components/ContactMethods';
import ContactWhyChoose from '../components/ContactWhyChoose';
import EnhancedContactForm from '../components/EnhancedContactForm';
import HubLinkBand from '../components/HubLinkBand';
import NearbyLocatorMap from '../components/NearbyLocatorMap';
import OfficeLocation from '../components/OfficeLocation';

export const metadata = pageMetadata({
  title: 'Contact Aliante Real Estate Agent | Call (702) 500-1332',
  description:
    'Talk with Dr. Jan Duffy about Aliante real estate in North Las Vegas 89084. Call (702) 500-1332 or visit 2590 Nature Park Drive, Suite 275.',
  path: '/contact',
  keywords: 'aliante real estate, contact aliante realtor, dr jan duffy phone, 89084',
});

export default function Contact() {
  return (
    <main className="contact-page">
      {/* Hero Section */}
      <ContactHero
        title="Contact Aliante Realtor | Call (702) 500-1332"
        subtitle="Buyer or seller representation in ZIP 89084. Office at 2590 Nature Park Drive, Suite 275, North Las Vegas."
        image={pageHero('/contact')}
      />

      {/* Contact Methods Grid */}
      <ContactMethods />

      <EnhancedContactForm event="consultation" />

      {/* Why Choose Us */}
      <ContactWhyChoose />

      {/* FAQ with schema (AEO) */}
      <ContactFAQ />

      <AuthorityCitations variant="contact" heading="Maps, scheduling, and brokerage" />
      <HubLinkBand heading="Browse Aliante before you call" />

      {/* Office Location & Map */}
      <OfficeLocation />

      {/* GBP: Show what’s nearby with Google Maps */}
      <NearbyLocatorMap />
    </main>
  );
}

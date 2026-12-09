import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import AuthorityCitations from '../components/AuthorityCitations';
import HubLinkBand from '../components/HubLinkBand';
import OfficeLocation from '../components/OfficeLocation';
import PageHero from '../components/PageHero';
import PropertyManagementContent from '../components/PropertyManagementContent';
import PropertyManagementFAQ from '../components/PropertyManagementFAQ';

export const metadata = pageMetadata({
  title: 'Aliante Property Management | FirstService HOA vs Realtor Suite 275',
  description:
    'Searching Aliante property management? FirstService Residential runs the master HOA from Suite 100. Dr. Jan Duffy lists and sells homes from Suite 275. Call (702) 500-1332.',
  path: '/property-management',
  keywords:
    'aliante property management, firstservice residential aliante, aliante hoa, aliante realtor suite 275',
});

export default function PropertyManagementPage() {
  return (
    <main>
      <PageHero
        eyebrow="Aliante · North Las Vegas 89084"
        title="Aliante Property Management | We Sell Homes, Not Leases"
        subtitle="FirstService Residential runs the Aliante Master Association from Suite 100 in this building. I list and sell homes from Suite 275. Call (702) 500-1332."
        image={pageHero('/property-management')}
      />
      <PropertyManagementContent />
      <PropertyManagementFAQ />
      <AuthorityCitations
        variant="property-management"
        heading="Who manages Aliante vs who sells homes"
      />
      <HubLinkBand heading="Looking to buy or sell in Aliante instead?" />
      <OfficeLocation />
    </main>
  );
}

import AgentWelcomeSection from './AgentWelcomeSection';
import AlianteFAQ from './AlianteFAQ';
import EnhancedHero from './EnhancedHero';
import EnhancedTrustAuthority from './EnhancedTrustAuthority';
import FeaturedCommunities from './FeaturedCommunities';
import GbpPhotoStrip from './GbpPhotoStrip';
import HomeCTAStrip from './HomeCTAStrip';
import HubLinkBand from './HubLinkBand';
import LuxuryAlianteIntro from './LuxuryAlianteIntro';
import NearbyLocatorMap from './NearbyLocatorMap';
import OfficeLocation from './OfficeLocation';
import RealScoutSearchSection from './RealScoutSearchSection';
import TestimonialsSection from './TestimonialsSection';

/** Top half: Hero → search → research editorial → communities. Latest News sits between top/bottom. */
export function HomeSectionsTop() {
  return (
    <>
      {/* EnhancedHero → AfterHeroListings already mounts office MLS + one Calendly strip */}
      <EnhancedHero />
      <RealScoutSearchSection />
      <LuxuryAlianteIntro />
      <HubLinkBand />
      <FeaturedCommunities />
      <AgentWelcomeSection />
      <EnhancedTrustAuthority />
      <TestimonialsSection />
      <GbpPhotoStrip />
    </>
  );
}

/** Bottom half: CTA, NAP, map, FAQ. */
export function HomeSectionsBottom() {
  return (
    <>
      <HomeCTAStrip />
      <OfficeLocation />
      <NearbyLocatorMap />
      <AlianteFAQ />
    </>
  );
}

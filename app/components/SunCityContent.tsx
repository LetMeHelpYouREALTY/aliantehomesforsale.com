import Link from 'next/link';
import { alianteResearch } from '../../lib/content/aliante-research';
import { siteImages } from '../../lib/content/site-images';
import LuxuryEditorialSection from './LuxuryEditorialSection';

export default function SunCityContent() {
  return (
    <>
      <LuxuryEditorialSection
        eyebrow="55+ · Del Webb · ZIP 89084"
        heading="Sun City Aliante — active adult inside the Aliante master plan"
        lead={`${alianteResearch.sunCity.homes.toLocaleString()} homes under HOPA age rules, with a recreation campus (fitness, tennis, pickleball) and the city-owned ${alianteResearch.golf.name} running through the community — public play, not a private equity club on the deed.`}
        image={siteImages.sunCity}
        imageCaption="Sun City Aliante 55+ product in North Las Vegas 89084 — not Ardiente 89081"
      >
        <p>
          Confirm occupancy rules with the {alianteResearch.sunCity.association} at{' '}
          {alianteResearch.sunCity.associationAddress}. Ardiente (89081) is a different 55+ product.
          Browse live inventory on <Link href="/homes-for-sale">Aliante homes for sale</Link> or
          compare with <Link href="/builders/del-webb">Del Webb</Link>.
        </p>
      </LuxuryEditorialSection>

      <LuxuryEditorialSection
        eyebrow="Buyer representation"
        heading="How I tour Sun City Aliante with you"
        lead="Single-story inventory, HOA dues, and age-occupancy paperwork are the three files I open before you write."
        image={siteImages.sunCityRec}
        imageCaption="Recreation campus context for Sun City Aliante dues and amenities"
        tone="mist"
      >
        <h3 className="lux-display text-2xl sm:text-3xl mb-3 text-[var(--lux-ink)]">
          Golf adjacency vs. HOA amenities
        </h3>
        <p>
          The 18-hole course is owned by the City of North Las Vegas. Fairway lots are a
          lot-position decision; tee times are booked through the city course. Call (702) 500-1332
          to set a tour that matches the floor plan and age rules you need.
        </p>
      </LuxuryEditorialSection>
    </>
  );
}

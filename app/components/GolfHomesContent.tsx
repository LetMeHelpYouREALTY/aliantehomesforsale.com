import Link from 'next/link';
import { alianteResearch } from '../../lib/content/aliante-research';
import { siteImages } from '../../lib/content/site-images';
import LuxuryEditorialSection from './LuxuryEditorialSection';

export default function GolfHomesContent() {
  return (
    <>
      <LuxuryEditorialSection
        eyebrow="Aliante Golf Club · public 18 holes"
        heading="Fairway lots next to a city-owned championship course"
        lead={`${alianteResearch.golf.name} at ${alianteResearch.golf.address} is an ${alianteResearch.golf.holes}-hole public course owned by the ${alianteResearch.golf.owner} — not a private club membership that transfers with the deed.`}
        image={siteImages.golfFairway}
        imageCaption="Fairway-adjacent home setting near Aliante Golf Club"
      >
        <p>
          Lot position drives value: frontage, errant-ball exposure, and view angle. Confirm
          easements and CC&Rs in the resale package. Start with live inventory on{' '}
          <Link href="/homes-for-sale">Aliante homes for sale</Link> or the gated fairway village{' '}
          <Link href="/neighborhoods/club-aliante">Club Aliante</Link>.
        </p>
      </LuxuryEditorialSection>

      <LuxuryEditorialSection
        eyebrow="Buyer representation"
        heading="How I shop a golf-course address with you"
        lead="I represent you — not the listing desk — on fairway and near-fairway purchases inside Aliante 89084."
        image={siteImages.luxuryInterior}
        imageCaption="Interior quality buyers compare when paying for lot position"
        tone="mist"
      >
        <h3 className="lux-display text-2xl sm:text-3xl mb-3 text-[var(--lux-ink)]">
          Membership vs. the deed
        </h3>
        <p>
          Golf play is booked through the city course. Resident rates may apply with North Las Vegas
          proof of residency — confirm current city policy. The deed conveys the lot and HOA stack,
          not a guaranteed tee time. Call (702) 500-1332 before you write.
        </p>
      </LuxuryEditorialSection>
    </>
  );
}

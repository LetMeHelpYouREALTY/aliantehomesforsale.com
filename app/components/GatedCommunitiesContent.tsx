import Link from 'next/link';
import { alianteResearch } from '../../lib/content/aliante-research';
import { siteImages } from '../../lib/content/site-images';
import LuxuryEditorialSection from './LuxuryEditorialSection';

export default function GatedCommunitiesContent() {
  return (
    <>
      <LuxuryEditorialSection
        eyebrow="Controlled access · Aliante 89084"
        heading="Gated villages inside the Aliante master plan"
        lead="Club Aliante, The Prominence, Courts at Aliante, Terrasini, and related controlled-access products sit inside North Las Vegas ZIP 89084 — each with its own gate system and HOA stack."
        image={siteImages.gated}
        imageCaption="Guard-gated entrance character in Aliante"
      >
        <p>
          Inventory changes throughout the day — confirm live MLS rather than a stale count. I
          represent you on the purchase: HOA documents, lot position, and offer terms. Browse{' '}
          <Link href="/homes-for-sale">current Aliante listings</Link>.
        </p>
      </LuxuryEditorialSection>

      <LuxuryEditorialSection
        eyebrow="Club Aliante"
        heading="The all-ages gated village on the golf course"
        lead={`About ${alianteResearch.clubAliante.homesApprox} freestanding homes (${alianteResearch.clubAliante.sizeRange}) with a ~${alianteResearch.clubAliante.recCenterSqFt.toLocaleString()} sq ft recreation center — fitness, pool and spa, tennis and basketball, and a community park.`}
        image={siteImages.golf}
        imageCaption="Fairway adjacency near Club Aliante"
        tone="mist"
      >
        <h3 className="lux-display text-2xl sm:text-3xl mb-3 text-[var(--lux-ink)]">
          Gate systems and guest procedures
        </h3>
        <p>
          Guard stations or electronic entry mean only residents, guests, and authorized vendors
          enter. That reduces through-traffic and solicitation — and it means your visitors wait at
          the gate. Review guest procedures before you buy. Detail page:{' '}
          <Link href="/neighborhoods/club-aliante">Club Aliante</Link>.
        </p>
      </LuxuryEditorialSection>

      <LuxuryEditorialSection
        eyebrow="Compare before you tour"
        heading="Gated vs open-access vs Sun City Aliante"
        lead="Sun City Aliante is a separate 55+ Del Webb village (HOPA) with its own association — not interchangeable with Club Aliante’s all-ages gate."
        image={siteImages.luxuryNaturePark}
        imageCaption="Master-plan recreation beyond the gate — Nature Discovery Park"
        tone="light"
      >
        <h3 className="lux-display text-2xl sm:text-3xl mb-3 text-[var(--lux-ink)]">
          HOA dues and amenity stacks
        </h3>
        <p>
          Gated villages often carry a village association on top of the Aliante master HOA. Confirm
          the current stack in the resale documents for that address. Compare villages on{' '}
          <Link href="/neighborhoods">Aliante neighborhoods</Link> or call (702) 500-1332.
        </p>
      </LuxuryEditorialSection>
    </>
  );
}

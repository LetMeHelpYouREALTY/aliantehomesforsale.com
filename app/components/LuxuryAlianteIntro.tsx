import Link from 'next/link';
import { alianteResearch, formatUsd } from '../../lib/content/aliante-research';
import { siteImages } from '../../lib/content/site-images';
import LuxuryEditorialSection from './LuxuryEditorialSection';

/**
 * Homepage research-backed H2/H3 editorial after search — luxury Aliante positioning.
 */
export default function LuxuryAlianteIntro() {
  const m = alianteResearch.marketYearTo2026Sep30;

  return (
    <>
      <LuxuryEditorialSection
        eyebrow="Aliante · North Las Vegas 89084"
        heading="A 1,900-acre master plan built around golf, parks, and private villages"
        lead={`Opened in ${alianteResearch.opened} on roughly ${alianteResearch.acres.toLocaleString()} acres, Aliante was planned for about ${alianteResearch.plannedHomes.toLocaleString()} homes with a required recreation set-aside — which is why the golf course, trails, and Nature Discovery Park still define daily life here.`}
        image={siteImages.luxuryMasterplan}
        imageCaption="Aliante master plan rooftops at twilight — North Las Vegas 89084"
        tone="light"
      >
        <p>
          Buyers come for three concrete reasons: the city-owned{' '}
          <Link href="/golf-homes">{alianteResearch.golf.name}</Link> ({alianteResearch.golf.holes}{' '}
          public holes at {alianteResearch.golf.address}), the {alianteResearch.naturePark.acres}
          -acre <strong>{alianteResearch.naturePark.name}</strong>, and village choices from
          open-access streets to guard-gated Club Aliante and 55+ Sun City Aliante. Confirm live
          inventory on <Link href="/homes-for-sale">Aliante homes for sale</Link>.
        </p>
      </LuxuryEditorialSection>

      <LuxuryEditorialSection
        eyebrow="Fairway & gate"
        heading="Club Aliante and golf-course lots"
        lead="Club Aliante is the guard-gated, all-ages village inside the master plan — not the same place as Sun City Aliante."
        image={siteImages.golf}
        imageCaption="Fairway-oriented homes near Aliante Golf Club"
        tone="mist"
      >
        <h3 className="lux-display text-2xl sm:text-3xl mb-3 mt-2 text-[var(--lux-ink)]">
          What the gate and the course actually deliver
        </h3>
        <p>
          Club Aliante holds roughly {alianteResearch.clubAliante.homesApprox} freestanding homes (
          {alianteResearch.clubAliante.sizeRange}) with a private recreation center of about{' '}
          {alianteResearch.clubAliante.recCenterSqFt.toLocaleString()} sq ft — fitness room, pool
          and spa, tennis and basketball courts, and a community park. Fairway frontage on the
          public Aliante Golf Club is a lot-position decision, not an HOA membership. Tour options
          on <Link href="/neighborhoods/club-aliante">Club Aliante</Link> and{' '}
          <Link href="/gated-communities">gated villages</Link>.
        </p>
      </LuxuryEditorialSection>

      <LuxuryEditorialSection
        eyebrow="Parks & resort"
        heading="Nature Discovery Park and resort adjacency"
        lead={`${alianteResearch.naturePark.name} covers about ${alianteResearch.naturePark.acres} acres at ${alianteResearch.naturePark.address}, with a lake, waterfall, paths, and courts — a short drive from ${alianteResearch.resort.name} (~${alianteResearch.resort.roomsApprox} rooms).`}
        image={siteImages.luxuryNaturePark}
        imageCaption="Aliante Nature Discovery Park — lake and desert backdrop"
        tone="light"
      >
        <h3 className="lux-display text-2xl sm:text-3xl mb-3 text-[var(--lux-ink)]">
          Commute and valley position
        </h3>
        <p>
          Commute anchors include I-215 Beltway access, about 14 miles north of the Las Vegas Strip,
          and Tule Springs Fossil Beds to the north. Compare villages on{' '}
          <Link href="/neighborhoods">Aliante neighborhoods</Link>.
        </p>
      </LuxuryEditorialSection>

      <LuxuryEditorialSection
        eyebrow="Market context · year to Sep 30, 2026"
        heading="Recent sales context for Aliante house resales"
        lead="Use these as orientation only — live MLS prices move. I confirm comps for the village and lot you are actually buying or listing."
        image={siteImages.luxuryInterior}
        imageCaption="Interior staging quality buyers expect on upper-tier Aliante resale"
        tone="ink"
      >
        <h3 className="lux-display text-2xl sm:text-3xl mb-3 text-white">
          Outside Sun City vs Sun City Aliante
        </h3>
        <p>
          In the year to September 30, 2026, Aliante recorded {m.outsideSunCityHouseSales} house
          sales outside Sun City at a {formatUsd(m.outsideSunCityMedian)} median, and{' '}
          {m.sunCityHouseSales} Sun City Aliante sales at a {formatUsd(m.sunCityMedian)} median (
          {m.sourceNote}). For 55+ product and occupancy rules, see{' '}
          <Link href="/sun-city-aliante">Sun City Aliante</Link> (
          {alianteResearch.sunCity.homes.toLocaleString()} homes). Call (702) 500-1332 for a
          village-level CMA.
        </p>
      </LuxuryEditorialSection>
    </>
  );
}

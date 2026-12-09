/**
 * Verified Aliante / North Las Vegas facts for luxury page copy.
 * Date-stamp claims; do not invent prices. Fair Housing: amenities & commute only.
 * Sources reviewed Dec 8, 2026 (PT): City of North Las Vegas park/golf pages,
 * Sun City Aliante association, Flores Group Aliante guide (updated 2026-09-28),
 * North Las Vegas master-plan ranking report (2026).
 */

export const alianteResearch = {
  asOf: '2026-12-08',
  zip: '89084',
  acres: 1900,
  opened: 'May 2003',
  plannedHomes: 7500,
  golf: {
    name: 'Aliante Golf Club',
    holes: 18,
    address: '3100 W. Elkhorn Road',
    owner: 'City of North Las Vegas',
    public: true,
  },
  naturePark: {
    name: 'Aliante Nature Discovery Park',
    acres: 20,
    address: '2627 Nature Park Drive',
  },
  resort: {
    name: 'Aliante Casino + Hotel',
    roomsApprox: 202,
  },
  clubAliante: {
    type: 'Guard-gated, all-ages',
    homesApprox: 328,
    sizeRange: 'about 2,200–3,700 sq ft',
    recCenterSqFt: 5000,
  },
  sunCity: {
    type: '55+ active adult (HOPA)',
    homes: 2028,
    association: 'Sun City Aliante Community Association',
    associationAddress: '7394 N. Aliante Parkway',
  },
  /** Year to Sep 30, 2026 — cite the window; do not present as current live MLS. */
  marketYearTo2026Sep30: {
    outsideSunCityHouseSales: 105,
    outsideSunCityMedian: 535000,
    sunCityHouseSales: 97,
    sunCityMedian: 375000,
    sourceNote: 'North Las Vegas master-plan ranking, year to September 30, 2026',
  },
  commuteAnchors: [
    'I-215 Beltway access along the northwest valley',
    'About 14 miles north of the Las Vegas Strip',
    'Tule Springs Fossil Beds National Monument to the north',
  ],
} as const;

export function formatUsd(n: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);
}

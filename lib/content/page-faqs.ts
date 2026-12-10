import { builderGuides } from './builder-guides';
import { type GuideFaq, neighborhoodGuides } from './neighborhood-guides';

export const pageFaqs: Record<string, GuideFaq[]> = {
  '/': [
    {
      question: 'Which Aliante neighborhoods can I tour in ZIP 89084?',
      answer:
        '<a href="/neighborhoods/desert-willows" class="text-[var(--lux-navy)] hover:underline font-semibold">Desert Willows</a> and <a href="/neighborhoods/paseos" class="text-[var(--lux-navy)] hover:underline font-semibold">The Paseos</a> are open-access villages with parks and community pools. <a href="/neighborhoods/prominence" class="text-[var(--lux-navy)] hover:underline font-semibold">The Prominence</a> and <a href="/neighborhoods/club-aliante" class="text-[var(--lux-navy)] hover:underline font-semibold">Club Aliante</a> are gated. Confirm live MLS prices before you offer.',
    },
    {
      question: 'How do I confirm new-construction prices near Aliante?',
      answer:
        'Confirm live inventory and incentive sheets with <a href="/builders/lennar" class="text-[var(--lux-navy)] hover:underline font-semibold">Lennar</a>, <a href="/builders/dr-horton" class="text-[var(--lux-navy)] hover:underline font-semibold">D.R. Horton</a>, and <a href="/builders/del-webb" class="text-[var(--lux-navy)] hover:underline font-semibold">Del Webb</a>. I will not publish a stale dollar amount. Check the <a href="/builders/incentives" class="text-[var(--lux-navy)] hover:underline font-semibold">Builder Incentives</a> page or call (702) 500-1332.',
    },
    {
      question: 'What is Sun City Aliante and what are the occupancy rules?',
      answer:
        '<a href="/sun-city-aliante" class="text-[var(--lux-navy)] hover:underline font-semibold">Sun City Aliante</a> is a Del Webb 55+ community inside ZIP 89084 — not Ardiente (89081). At least one resident must be 55 or older (HOPA age restriction). Amenities include fitness, pools, clubs, and nearby <a href="/golf-homes" class="text-[var(--lux-navy)] hover:underline font-semibold">Aliante Golf Club</a>. Confirm live MLS before you offer.',
    },
    {
      question: 'Are there gated communities in Aliante?',
      answer:
        'Yes. Gated villages inside the Aliante master plan include <a href="/neighborhoods/prominence" class="text-[var(--lux-navy)] hover:underline font-semibold">The Prominence</a> and <a href="/neighborhoods/club-aliante" class="text-[var(--lux-navy)] hover:underline font-semibold">Club Aliante</a>. Browse <a href="/gated-communities" class="text-[var(--lux-navy)] hover:underline font-semibold">gated communities</a> and confirm live MLS listings rather than a stale count.',
    },
    {
      question: 'How often are MLS listings updated on this site?',
      answer:
        '<a href="/homes-for-sale" class="text-[var(--lux-navy)] hover:underline font-semibold">MLS listings</a> refresh about every 15 minutes from the Las Vegas MLS feed. Inventory changes daily — use <a href="/search" class="text-[var(--lux-navy)] hover:underline font-semibold">advanced search</a> or call (702) 500-1332 for current addresses.',
    },
    {
      question: 'What are current home prices in Aliante?',
      answer:
        'I will not quote a stale median in this answer. Confirm live prices on the MLS widgets and the <a href="/market-report" class="text-[var(--lux-navy)] hover:underline font-semibold">Aliante market report</a>. Villages range from open-access homes in <a href="/neighborhoods/paseos" class="text-[var(--lux-navy)] hover:underline font-semibold">The Paseos</a> to gated lots in <a href="/neighborhoods/prominence" class="text-[var(--lux-navy)] hover:underline font-semibold">The Prominence</a>.',
    },
    {
      question: 'Does working with Dr. Jan Duffy cost me anything as a buyer?',
      answer:
        'Buyer representation is typically at no extra cost to you on participating sales — the seller or builder pays the cooperating fee from its marketing budget. Confirm the fee arrangement in writing before you tour. <a href="/contact" class="text-[var(--lux-navy)] hover:underline font-semibold">Contact me</a> so representation is documented.',
    },
    {
      question: 'What is Dr. Jan Duffy’s focus in Aliante real estate?',
      answer:
        'I have been licensed since 2008 · 35 years in Las Vegas and specialize in Aliante and North Las Vegas 89084. I represent buyers and sellers on Club Aliante, gated villages, Sun City Aliante, and Tule Springs new construction. Read more <a href="/about" class="text-[var(--lux-navy)] hover:underline font-semibold">about my work</a>.',
    },
    {
      question: 'Where do I find new homes for sale in Aliante Las Vegas?',
      answer:
        'Start with <a href="/new-construction" class="text-[var(--lux-navy)] hover:underline font-semibold">new homes for sale in Aliante Las Vegas</a> for buyer agency on builder contracts, or browse <a href="/homes-for-sale" class="text-[var(--lux-navy)] hover:underline font-semibold">Aliante Las Vegas homes for sale</a> on live MLS for resale and specs. Call (702) 500-1332.',
    },
    {
      question: 'Do you list Aliante homes for rent?',
      answer:
        'No. This site is for buying and selling Aliante homes, not rentals. <a href="/property-management" class="text-[var(--lux-navy)] hover:underline font-semibold">Aliante property management</a> for the master HOA is FirstService Residential in Suite 100. To purchase instead, use <a href="/homes-for-sale" class="text-[var(--lux-navy)] hover:underline font-semibold">Aliante homes for sale</a>.',
    },
    {
      question: 'Is Aliante the same as Centennial Hills?',
      answer:
        'No. Aliante is a master-planned community in North Las Vegas ZIP 89084. Centennial Hills is a different northwest Las Vegas area. I focus on Aliante villages, Sun City Aliante, and nearby Tule Springs — not Centennial Hills inventory. Call (702) 500-1332 if you need the ZIP confirmed for an address.',
    },
    {
      question: 'How close is Aliante Casino to the homes?',
      answer:
        'Aliante Casino + Hotel sits at the edge of the master plan. Drive time depends on the village and the lot. I confirm commute from the address you will tour — see <a href="/contact#nearby" class="text-[var(--lux-navy)] hover:underline font-semibold">what’s nearby</a> on the contact page. Call (702) 500-1332.',
    },
    {
      question: 'How is this site different from Zillow for Aliante Las Vegas?',
      answer:
        'Listings here refresh from the Las Vegas MLS about every 15 minutes through RealScout. Portal cards can lag. For current Aliante Las Vegas homes, use <a href="/homes-for-sale" class="text-[var(--lux-navy)] hover:underline font-semibold">live MLS search</a> or call (702) 500-1332 before you write an offer.',
    },
  ],
  '/about': [
    {
      question: 'Who is Dr. Jan Duffy?',
      answer:
        'Dr. Jan Duffy is a licensed Nevada real estate professional, licensed since 2008 · 35 years in Las Vegas, specializing in Aliante and North Las Vegas 89084. She represents buyers and sellers on Club Aliante, gated villages, Sun City Aliante, and Tule Springs new construction.',
    },
    {
      question: 'What areas do you serve?',
      answer:
        'Aliante and North Las Vegas, Nevada — including Sun City Aliante, The Prominence, Desert Willows, Club Aliante, The Paseos, nearby Tule Springs, and new construction in ZIP 89084 and adjacent streets.',
    },
    {
      question: 'Why work with a local Aliante expert?',
      answer:
        'A local agent knows builder incentive sheets, village HOAs, and live MLS comps. I help buyers negotiate and document representation before model tours, and I help sellers price from neighborhood comps — not a valley-wide average.',
    },
  ],
  '/contact': [
    {
      question: 'How do I contact the Aliante real estate team?',
      answer:
        'Call (702) 500-1332, email DrDuffy@AlianteHomesForSale.com, or visit our office at 2590 Nature Park Drive, Suite 275, North Las Vegas, NV 89084. Office hours are Mon–Fri 8:00 AM – 7:00 PM and Sat–Sun 9:00 AM – 6:00 PM.',
    },
    {
      question: 'Is there a cost for buyer representation?',
      answer:
        'Buyer representation is typically at no extra cost to you on participating sales — the seller or builder pays the cooperating fee from its marketing budget. Confirm the fee arrangement in writing before you tour.',
    },
    {
      question: 'How quickly can I get a response?',
      answer:
        'Call (702) 500-1332 for the fastest reply on a specific listing. I return messages during office hours and will not publish a same-day or two-hour response promise.',
    },
  ],
  '/property-management': [
    {
      question: 'Who handles Aliante property management and HOA billing?',
      answer:
        'Aliante Master Association has been managed by FirstService Residential since 2003. Their North Las Vegas office is at 2590 Nature Park Drive, Suite 100. Dr. Jan Duffy’s real estate office is Suite 275 in the same building. Call FirstService for HOA and community management. Call (702) 500-1332 to buy or sell a home.',
    },
    {
      question: 'Do you manage rental homes in Aliante?',
      answer:
        'No. This site is for buying and selling Aliante real estate, not tenant screening or rent collection. If you want to purchase instead of rent, start with <a href="/homes-for-sale" class="text-[var(--lux-navy)] hover:underline font-semibold">Aliante homes for sale</a>.',
    },
    {
      question: 'Can you help me sell a rental I already own in Aliante?',
      answer:
        'Yes. That is a listing, not property management. Use the <a href="/seller-checklist" class="text-[var(--lux-navy)] hover:underline font-semibold">seller checklist</a> or request a <a href="/home-valuation" class="text-[var(--lux-navy)] hover:underline font-semibold">home valuation</a>.',
    },
  ],
  '/neighborhoods': [
    {
      question: 'Which Aliante villages are gated?',
      answer:
        '<a href="/neighborhoods/prominence" class="text-blue-600 hover:underline font-semibold">The Prominence</a> and <a href="/neighborhoods/club-aliante" class="text-blue-600 hover:underline font-semibold">Club Aliante</a> use controlled entry. Desert Willows and The Paseos are open-access. Confirm live MLS before you tour.',
    },
    {
      question: 'Is Sun City Aliante inside the Aliante master plan?',
      answer:
        'Yes. <a href="/sun-city-aliante" class="text-blue-600 hover:underline font-semibold">Sun City Aliante</a> is Del Webb 55+ in ZIP 89084 — not Ardiente (89081). At least one resident must be 55 or older.',
    },
    {
      question: 'How do I compare villages?',
      answer:
        'Use the <a href="/neighborhoods/compare" class="text-blue-600 hover:underline font-semibold">comparison page</a> for gate, golf, 55+, and parks. I tour two villages on live listings — I do not rank a “best” neighborhood. Call (702) 500-1332.',
    },
  ],
  '/builders': [
    {
      question: 'Which builders are inside Aliante 89084?',
      answer:
        '<a href="/builders/lennar" class="text-blue-600 hover:underline font-semibold">Lennar</a> and <a href="/builders/del-webb" class="text-blue-600 hover:underline font-semibold">Del Webb</a> are the 89084 desks I start with. <a href="/builders/dr-horton" class="text-blue-600 hover:underline font-semibold">D.R. Horton</a> is the Tule Springs comparison. Toll, Richmond, and Tri Pointe are not inside Aliante.',
    },
    {
      question: 'Do I pay extra to use a buyer’s agent at a builder?',
      answer:
        'On participating builder sales the cooperating commission typically comes from the builder’s marketing budget. Confirm the fee in writing before you tour. Call (702) 500-1332.',
    },
    {
      question: 'Where do I see current incentives?',
      answer:
        'Incentives change by community and week. See <a href="/builders/incentives" class="text-blue-600 hover:underline font-semibold">builder incentives</a>. I confirm the live sheet — I will not publish a stale dollar amount.',
    },
  ],
  '/builders/incentives': [
    {
      question: 'Why don’t you list today’s incentive dollar amounts?',
      answer:
        'Builder credits, rate buydowns, and upgrades change with inventory and corporate directives. A number on this page would be stale. I confirm the live sheet for the community you will tour. Call (702) 500-1332.',
    },
    {
      question: 'Do I have to use the builder’s lender?',
      answer:
        'Preferred lenders are optional on most contracts I review. Compare at least two written quotes. Using the preferred lender can be required to keep a specific credit — I read that clause with you.',
    },
    {
      question: 'Which builders still have credits near Aliante?',
      answer:
        'Lennar, D.R. Horton, and Del Webb all run promotions that change. Confirm today’s sheet. Register me before the first model tour so representation is on the file.',
    },
  ],
  '/builders/tri-pointe': [
    {
      question: 'Does Tri Pointe build new homes inside Aliante 89084?',
      answer:
        'As of December 8, 2026, Tri Pointe’s published Las Vegas map does not list an active community inside Aliante 89084. Kyle Pointe and Citrine (near Skye Canyon) are the northwest collections shoppers usually mean. For new homes inside Aliante, start with <a href="/builders/lennar" class="text-blue-600 hover:underline font-semibold">Lennar</a> or <a href="/homes-for-sale" class="text-blue-600 hover:underline font-semibold">Aliante MLS listings</a>. Confirm the live map before you tour. Call (702) 500-1332.',
    },
    {
      question: 'Should I still tour Tri Pointe if I want Aliante?',
      answer:
        'Yes if you want a side-by-side on price, lot, and commute. I represent you — not the builder — and will compare those models with <a href="/homes-for-sale" class="text-blue-600 hover:underline font-semibold">Aliante MLS listings</a> and <a href="/builders/lennar" class="text-blue-600 hover:underline font-semibold">Lennar in 89084</a>.',
    },
    {
      question: 'Can I still use a buyer’s agent for Tri Pointe Homes Las Vegas?',
      answer:
        'Yes. Register with Dr. Jan Duffy before you tour so representation is documented. Call (702) 500-1332. On participating sales, the builder pays the cooperating fee from its marketing budget. Confirm the fee arrangement in writing before you tour.',
    },
  ],
  '/gated-communities': [
    {
      question: 'Which Aliante villages are gated?',
      answer:
        'Club Aliante and The Prominence are the gated villages most buyers tour. Courts at Aliante and Terrasini are additional controlled-access products inside the master plan. Confirm live MLS — I will not publish a stale count.',
    },
    {
      question: 'Does a gate change HOA dues?',
      answer:
        'Gated villages often carry a village association on top of the Aliante master HOA. Confirm the current stack in the resale documents for that address. Call (702) 500-1332.',
    },
    {
      question: 'Is Sun City Aliante gated?',
      answer:
        'Sun City Aliante is a Del Webb 55+ village with its own access and amenity rules. Confirm entry procedures for the address you will tour. See <a href="/sun-city-aliante" class="text-blue-600 hover:underline font-semibold">Sun City Aliante</a>.',
    },
  ],
  '/golf-homes': [
    {
      question: 'Is golf membership included when I buy a fairway lot?',
      answer:
        'No. Aliante Golf Club is a city-owned public course. Membership and tee-time rules are separate from the deed. Confirm current club policies. Village details: <a href="/neighborhoods/club-aliante" class="text-blue-600 hover:underline font-semibold">Club Aliante</a>.',
    },
    {
      question: 'Do fairway lots always sell for more?',
      answer:
        'Not always. Lot position, errant-ball exposure, and a smaller buyer pool can lengthen days on market. I confirm live comps for that lot — I will not publish a golf premium.',
    },
    {
      question: 'Fairway, green, or interior street — what is the difference?',
      answer:
        'Fairway lots see play and errant balls. Green-adjacent lots see more foot traffic on some holes. Interior Club Aliante streets are a different product. I map the lot before you tour. Call (702) 500-1332.',
    },
  ],
  '/homes-for-sale': [
    {
      question: 'Where do I browse homes for sale Aliante Las Vegas?',
      answer:
        'This page is the live MLS view for homes for sale Aliante Las Vegas / North Las Vegas 89084. Use the RealScout search above to filter by beds, price, and village, or call (702) 500-1332 for an address that just hit the market.',
    },
    {
      question: 'Are these the same listings I see on Zillow for Aliante Las Vegas?',
      answer:
        'Addresses often overlap, but timing differs. This page pulls Las Vegas MLS through RealScout and refreshes about every 15 minutes. Confirm status here or by phone before you write an offer. Call (702) 500-1332.',
    },
    {
      question: 'Can I filter for new homes for sale in Aliante Las Vegas?',
      answer:
        'Use the MLS filters on this page for specs and resales, and use <a href="/new-construction" class="text-[var(--lux-navy)] hover:underline font-semibold">new homes for sale in Aliante Las Vegas</a> when you need buyer agency on a builder contract. Call (702) 500-1332.',
    },
    {
      question: 'Do you show Aliante homes for rent here?',
      answer:
        'No. This is a for-sale MLS view. See <a href="/property-management" class="text-[var(--lux-navy)] hover:underline font-semibold">Aliante property management</a> for who runs the HOA — not leases.',
    },
  ],
  '/sun-city-aliante': [
    {
      question: 'What are the occupancy rules at Sun City Aliante?',
      answer:
        'Sun City Aliante is Del Webb 55+ under HOPA. At least one resident must be 55 or older. Confirm current occupancy rules in the community documents. This is not Ardiente (ZIP 89081).',
    },
    {
      question: 'Is this new construction or resale?',
      answer:
        'Both exist. Del Webb may still sell new homes; resale inventory is on MLS. For the builder contract see <a href="/builders/del-webb" class="text-blue-600 hover:underline font-semibold">Del Webb buyer agency</a>. Confirm live inventory.',
    },
    {
      question: 'Is Sun City Aliante the same as Del Webb Summerlin?',
      answer:
        'No. This village is inside Aliante ZIP 89084. Del Webb Summerlin and Mesquite are different communities.',
    },
  ],
  '/schools': [
    {
      question: 'Which campuses serve Aliante 89084?',
      answer:
        'I name the campus that currently serves an address. Boundaries change. Confirm with Clark County School District before you offer. I do not rank campuses or use them as a housing preference.',
    },
    {
      question: 'Can you guarantee a school assignment?',
      answer:
        'No. Attendance zones change. Confirm with CCSD for the specific address and school year. Call (702) 500-1332 and I will help you match the listing to the current boundary map.',
    },
  ],
  '/market-report': [
    {
      question: 'Why don’t you publish a median sale price here?',
      answer:
        'A median on this page would be stale by the next closing. Use the live MLS widgets on this page and <a href="/homes-for-sale" class="text-blue-600 hover:underline font-semibold">homes for sale</a>. Call (702) 500-1332 for a village-level read.',
    },
    {
      question: 'Is this the whole Las Vegas valley?',
      answer:
        'No. This report is Aliante / North Las Vegas 89084. Valley-wide averages do not price Club Aliante or Sun City Aliante lots.',
    },
  ],
  '/home-valuation': [
    {
      question: 'Is this an automated value?',
      answer:
        'No. I prepare a comparative market analysis from Aliante village comps — not a valley AVM. Call (702) 500-1332 or submit the form on this page.',
    },
    {
      question: 'Do you charge for a CMA?',
      answer:
        'A listing CMA is part of seller representation. Confirm the listing agreement in writing. I do not quote a number from this FAQ.',
    },
  ],
  '/buyer-guide': [
    {
      question: 'What does buyer representation cost in Aliante?',
      answer:
        'On participating sales the cooperating commission typically comes from the seller or builder marketing budget. Confirm the fee in writing before you tour. Call (702) 500-1332.',
    },
    {
      question: 'Can you represent me at a new-construction desk?',
      answer:
        'Yes. Register me before the first model tour at Lennar, D.R. Horton, or Del Webb. See <a href="/new-construction" class="text-blue-600 hover:underline font-semibold">new-construction buyer agency</a>.',
    },
  ],
  '/seller-checklist': [
    {
      question: 'How do you price an Aliante listing?',
      answer:
        'Village comps — Prominence, Paseos, Club Aliante, Sun City — not a valley average. I will not quote a list price in this FAQ. Call (702) 500-1332 for a CMA.',
    },
    {
      question: 'Do I need HOA documents before listing?',
      answer:
        'Yes. Resale packages, CC&Rs, and HOA demand letters are part of an Aliante listing. I order and review them with you before we go live on MLS.',
    },
  ],
  '/search': [
    {
      question: 'How often does this search update?',
      answer:
        'MLS data on this site refreshes about every 15 minutes. Inventory changes daily. Call (702) 500-1332 for an address that just hit the market.',
    },
    {
      question: 'Can you save a search for me?',
      answer:
        'Yes. Use the RealScout tools on this page or <a href="/contact" class="text-blue-600 hover:underline font-semibold">contact me</a> and I will set alerts for the villages you actually want.',
    },
  ],
  '/mortgage-calculator': [
    {
      question: 'Does this include taxes, insurance, and HOA?',
      answer:
        'The estimator is principal and interest from the rate your lender quoted. Aliante master-plan homes often stack village HOA on top of the master association — confirm both. Property tax and insurance are separate. I am not a lender.',
    },
    {
      question: 'Can you get me a loan?',
      answer:
        'No. I am a realtor. I can introduce licensed lenders. Compare at least two written quotes. Call (702) 500-1332.',
    },
    {
      question: 'How should I use this with Aliante new construction?',
      answer:
        'Run the payment on the price and rate the builder desk quoted, then compare with a third-party lender quote. Builder buydowns change the first-year payment only — confirm the permanent rate. See <a href="/builders/incentives" class="text-blue-600 hover:underline font-semibold">builder incentives</a>.',
    },
  ],
  '/investment-analysis': [
    {
      question: 'Do you manage rentals in Aliante?',
      answer:
        'No. I sell the property. HOA and rental management is a different company. See <a href="/property-management" class="text-blue-600 hover:underline font-semibold">property management</a> for who sits in Suite 100.',
    },
    {
      question: 'Will you project a cap rate?',
      answer:
        'I review buy-and-hold math from numbers you and your CPA provide. I will not publish a guaranteed return. Call (702) 500-1332.',
    },
  ],
  '/new-construction': [
    {
      question: "Do I need a buyer's agent for new construction?",
      answer:
        "The builder's sales agent represents the builder, not you. Buyer representation is typically at no extra cost to you on participating builder contracts — the builder pays the cooperating commission from its marketing budget. Confirm the fee arrangement in writing before you tour. I review incentives, options, and walk-throughs on your side of the table. Call (702) 500-1332.",
    },
    {
      question: 'How long does the new construction process take?',
      answer:
        'Build calendars vary by builder, plan, and whether the home is already framed. Spec and quick-move-in homes can close faster than a to-be-built lot. Confirm the current close date on that contract — I will not publish a 4–8 month or 30–60 day promise.',
    },
    {
      question: 'What incentives are currently available?',
      answer:
        'Confirm today’s closing-cost, upgrade, and rate-buydown sheet with me. I will not publish a stale dollar range as current. See <a href="/builders/incentives" class="text-[var(--lux-navy)] hover:underline font-semibold">builder incentives</a>.',
    },
    {
      question: 'Can I negotiate with builders?',
      answer:
        'Base prices are often set, but upgrades, lot premiums, incentives, and closing dates can still move. I review what that builder will actually change on the contract you will sign.',
    },
    {
      question: 'Should I get a home inspection on new construction?',
      answer:
        'Yes. Pre-drywall and pre-closing inspections catch issues while they are still the builder’s to fix. Third-party inspections are a separate cost you confirm with the inspector.',
    },
    {
      question: 'Which builders are in Aliante versus nearby?',
      answer:
        '<a href="/builders/lennar" class="text-[var(--lux-navy)] hover:underline font-semibold">Lennar</a> and <a href="/builders/del-webb" class="text-[var(--lux-navy)] hover:underline font-semibold">Del Webb</a> are the 89084 desks. <a href="/builders/dr-horton" class="text-[var(--lux-navy)] hover:underline font-semibold">D.R. Horton</a> is Tule Springs. Toll, Richmond, and Tri Pointe are not inside Aliante. Confirm live inventory.',
    },
  ],
};

for (const [slug, guide] of Object.entries(neighborhoodGuides)) {
  const path =
    slug === 'tule-springs' || slug === 'compare' || slug === 'club-aliante'
      ? `/neighborhoods/${slug}`
      : `/neighborhoods/${slug}`;
  pageFaqs[path] = guide.faqs;
}

for (const [slug, guide] of Object.entries(builderGuides)) {
  pageFaqs[`/builders/${slug}`] = guide.faqs;
}

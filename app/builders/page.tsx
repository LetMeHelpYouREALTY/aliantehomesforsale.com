import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import BuilderAdvantages from '../components/BuilderAdvantages';
import BuilderComparison from '../components/BuilderComparison';
import BuilderIncentivesInfo from '../components/BuilderIncentivesInfo';
import BuildersIntro from '../components/BuildersIntro';
import ContextualLinks from '../components/ContextualLinks';
import NewConstructionCTA from '../components/NewConstructionCTA';
import NewConstructionHero from '../components/NewConstructionHero';
import PageFAQ from '../components/PageFAQ';
import TopBuilders from '../components/TopBuilders';

export const metadata = pageMetadata({
  title: 'Home Builders Near Aliante Las Vegas | Lennar, Horton, Del Webb',
  description:
    'Compare home builders near Aliante and North Las Vegas 89084 — Lennar, D.R. Horton, Del Webb. Independent buyer’s agent. Confirm live incentives. Call (702) 500-1332.',
  path: '/builders',
  keywords:
    'home builders las vegas, las vegas new home builders, aliante builders, lennar, dr horton, del webb',
});

export default function Builders() {
  return (
    <main className="builders-page">
      <NewConstructionHero
        title="Home builders near Aliante Las Vegas — Lennar, Horton, Del Webb"
        subtitle="Independent buyer representation in Aliante 89084 and nearby Tule Springs. Call (702) 500-1332."
        filterHeading="Compare Aliante and Tule Springs builders"
        image={pageHero('/builders')}
      />
      <BuildersIntro />
      <TopBuilders />
      <div className="px-4">
        <ContextualLinks variant="builders" />
      </div>
      <BuilderAdvantages />
      <BuilderComparison
        heading="Where each builder sits relative to Aliante ZIP 89084"
        subheading="Lennar and Del Webb inside Aliante. D.R. Horton in nearby Tule Springs."
        showBuildersCta={false}
      />
      <BuilderIncentivesInfo
        heading="Builder credits when you buy in Aliante 89084"
        subheading="I confirm live Lennar, D.R. Horton, and Del Webb sheets before you write."
      />
      <PageFAQ path="/builders" title="Aliante builders FAQ" />
      <NewConstructionCTA />
    </main>
  );
}

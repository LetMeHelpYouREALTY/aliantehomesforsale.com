import { constructionProcess } from '../../lib/content/construction-process';
import { pageHero } from '../../lib/content/site-images';
import { pageMetadata } from '../../lib/seo-utils';
import BuilderComparison from '../components/BuilderComparison';
import ConstructionProcess from '../components/ConstructionProcess';
import ContextualLinks from '../components/ContextualLinks';
import HowToSchema from '../components/HowToSchema';
import HubLinkBand from '../components/HubLinkBand';
import NewConstructionCTA from '../components/NewConstructionCTA';
import NewConstructionFAQ from '../components/NewConstructionFAQ';
import NewConstructionHero from '../components/NewConstructionHero';
import QuickMoveInHomes from '../components/QuickMoveInHomes';
import TopBuilders from '../components/TopBuilders';
import WhyNewConstruction from '../components/WhyNewConstruction';
import WhyWorkWithUs from '../components/WhyWorkWithUs';

export const metadata = pageMetadata({
  title: 'New Homes for Sale in Aliante Las Vegas | Buyer Agency 89084',
  description:
    'New homes for sale in Aliante, Las Vegas / North Las Vegas 89084. Independent buyer’s agent for Lennar, D.R. Horton, Del Webb. Confirm live incentives. Call (702) 500-1332.',
  path: '/new-construction',
  keywords:
    'new homes for sale in aliante las vegas, aliante new homes, north las vegas home builders, lennar aliante, del webb sun city aliante',
});

export default function NewConstruction() {
  return (
    <>
      <HowToSchema
        name={constructionProcess.heading}
        description={constructionProcess.subheading}
        steps={constructionProcess.steps.map(({ title, description }) => ({
          name: title,
          text: description,
        }))}
      />
      <main className="new-construction-page">
        <NewConstructionHero
          title="New homes for sale in Aliante Las Vegas — buyer agency in 89084"
          subtitle="Independent representation for new construction with Lennar, D.R. Horton, Del Webb, and nearby Tule Springs. Call (702) 500-1332."
          filterHeading="Filter Aliante and Tule Springs new construction"
          image={pageHero('/new-construction')}
        />
        <TopBuilders />
        <WhyNewConstruction />
        <ConstructionProcess />
        <QuickMoveInHomes />
        <BuilderComparison
          heading="Lennar, D.R. Horton, and Del Webb near Aliante 89084"
          subheading="Independent buyer agency. Confirm live inventory and incentive sheets."
        />
        <WhyWorkWithUs />
        <ContextualLinks variant="builders" />
        <HubLinkBand heading="Related Aliante searches people also ask" />
        <NewConstructionFAQ />
        <NewConstructionCTA />
      </main>
    </>
  );
}

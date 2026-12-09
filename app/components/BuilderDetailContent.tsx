import { builderGuides } from '../../lib/content/builder-guides';
import { headingMatchedImage } from '../../lib/content/section-photos';
import { type SiteImage, siteImages } from '../../lib/content/site-images';
import HeadingPhoto from './HeadingPhoto';

type BuilderDetailContentProps = {
  builder: string;
};

const builderHeadingPhotos: Record<string, SiteImage> = {
  lennar: siteImages.lennar,
  'dr-horton': siteImages.drHorton,
  'richmond-american': siteImages.richmondAmerican,
  'toll-brothers': siteImages.tollBrothers,
  'del-webb': siteImages.delWebb,
  'tri-pointe': siteImages.triPointe,
};

/** Builder H2 + H3 editorial — luxury type with heading-matched photos. */
export default function BuilderDetailContent({ builder }: BuilderDetailContentProps) {
  const guide = builderGuides[builder];
  const headingPhoto = builderHeadingPhotos[builder];
  if (!guide) return null;

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold text-[var(--lux-champagne-deep)] mb-4">
          New construction · buyer agency
        </p>
        <h2 className="lux-display text-3xl sm:text-4xl md:text-5xl leading-tight text-[var(--lux-ink)] mb-6">
          {guide.heading}
        </h2>
        {headingPhoto ? (
          <HeadingPhoto
            image={headingPhoto}
            caption={`${guide.heading} — North Las Vegas / Aliante corridor`}
          />
        ) : null}

        <div className="prose prose-lg max-w-none prose-p:text-[var(--lux-slate)] prose-a:text-[var(--lux-navy)] space-y-4">
          {guide.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="leading-relaxed">
              {paragraph}
            </p>
          ))}

          {guide.sections.map((section, index) => (
            <div
              key={section.heading}
              className={`mt-12 pt-10 ${index > 0 ? 'border-t border-[var(--lux-mist)]' : ''}`}
            >
              <h3 className="lux-display text-2xl sm:text-3xl text-[var(--lux-ink)] mb-4 !mt-0">
                {section.heading}
              </h3>
              <HeadingPhoto image={headingMatchedImage(section.heading, headingPhoto)} />
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

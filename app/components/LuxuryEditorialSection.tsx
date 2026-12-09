import type { ReactNode } from 'react';
import type { SiteImage } from '../../lib/content/site-images';
import HeadingPhoto from './HeadingPhoto';

type LuxuryEditorialSectionProps = {
  id?: string;
  eyebrow?: string;
  heading: string;
  headingLevel?: 2 | 3;
  lead?: string;
  image?: SiteImage;
  imageCaption?: string;
  children: ReactNode;
  tone?: 'light' | 'ink' | 'mist';
};

/**
 * Shared H2/H3 editorial block: luxury type, optional heading-matched photo, body copy.
 * One job per section — heading + short lead + body.
 * Link/paragraph styles live in `.lux-editorial` (globals.css) — no typography plugin.
 */
export default function LuxuryEditorialSection({
  id,
  eyebrow,
  heading,
  headingLevel = 2,
  lead,
  image,
  imageCaption,
  children,
  tone = 'light',
}: LuxuryEditorialSectionProps) {
  const HeadingTag = headingLevel === 3 ? 'h3' : 'h2';
  const surface =
    tone === 'ink'
      ? 'bg-[var(--lux-ink)] text-white'
      : tone === 'mist'
        ? 'bg-[var(--lux-mist)] text-[var(--lux-ink)]'
        : 'bg-transparent text-[var(--lux-ink)]';
  const headingColor = tone === 'ink' ? 'text-white' : 'text-[var(--lux-ink)]';
  const leadColor = tone === 'ink' ? 'text-white/85' : 'text-[var(--lux-slate)]';
  const eyebrowColor =
    tone === 'ink' ? 'text-[var(--lux-champagne)]' : 'text-[var(--lux-champagne-deep)]';
  const bodyClass = tone === 'ink' ? 'lux-editorial lux-editorial-ink' : 'lux-editorial';
  const photoTone = tone === 'ink' ? 'ink' : 'light';

  return (
    <section id={id} className={`py-16 md:py-24 px-4 ${surface}`}>
      <div className="max-w-5xl mx-auto">
        {eyebrow ? (
          <p
            className={`text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold mb-4 ${eyebrowColor}`}
          >
            {eyebrow}
          </p>
        ) : null}
        <HeadingTag
          className={`lux-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-5 ${headingColor}`}
        >
          {heading}
        </HeadingTag>
        {lead ? (
          <p className={`speakable text-lg sm:text-xl leading-relaxed max-w-3xl mb-8 ${leadColor}`}>
            {lead}
          </p>
        ) : null}
        {image ? (
          <HeadingPhoto
            image={image}
            tone={photoTone}
            {...(imageCaption ? { caption: imageCaption } : {})}
          />
        ) : null}
        <div className={bodyClass}>{children}</div>
      </div>
    </section>
  );
}

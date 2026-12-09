'use client';

import type { SiteImage } from '../../lib/content/site-images';
import MediaImage from './MediaImage';

type HeadingPhotoProps = {
  image: SiteImage;
  caption?: string;
  priority?: boolean;
  /** Match parent editorial surface so captions stay readable on ink sections. */
  tone?: 'light' | 'ink';
};

/** H2/H3 section photo — full-bleed edge treatment, no floating card chrome. */
export default function HeadingPhoto({
  image,
  caption,
  priority = false,
  tone = 'light',
}: HeadingPhotoProps) {
  const captionColor = tone === 'ink' ? 'text-white/75' : 'text-[var(--lux-slate)]';

  return (
    <figure className="mb-10 -mx-4 sm:mx-0 overflow-hidden">
      <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
        <MediaImage
          src={image.src}
          alt={image.alt}
          width={1600}
          height={900}
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority={priority}
          quality={80}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(11,22,40,0.18) 0%, transparent 40%)',
          }}
          aria-hidden
        />
      </div>
      {caption ? (
        <figcaption className={`px-4 sm:px-0 pt-3 text-sm tracking-wide ${captionColor}`}>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

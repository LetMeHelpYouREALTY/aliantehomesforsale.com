'use client';

import { siteImages } from '../../lib/content/site-images';
import CardPhoto from './CardPhoto';
import HeadingPhoto from './HeadingPhoto';

export default function AboutCommitment() {
  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold text-[var(--lux-champagne-deep)] mb-4">
            Representation · Aliante 89084
          </p>
          <h2 className="lux-display text-3xl sm:text-4xl md:text-5xl text-[var(--lux-ink)] mb-6">
            Our Commitment
          </h2>
          <HeadingPhoto
            image={siteImages.licenseCredential}
            caption="Dr. Jan Duffy, Aliante realtor at 2590 Nature Park Drive, Suite 275"
          />
        </div>

        <div className="border border-[var(--lux-mist)] bg-[var(--lux-stone)]/30 p-8 sm:p-12">
          <p className="text-lg sm:text-xl text-[var(--lux-slate)] leading-relaxed text-center mb-8">
            We believe in <strong className="text-[var(--lux-ink)]">transparency</strong>,{' '}
            <strong className="text-[var(--lux-ink)]">integrity</strong>, and{' '}
            <strong className="text-[var(--lux-ink)]">putting our clients first</strong>. Every
            decision we make is guided by what&apos;s best for you — whether that means negotiating
            harder for a better price, walking away from the wrong deal, or connecting you with
            trusted service providers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center p-6 bg-white border border-[var(--lux-mist)]">
              <CardPhoto image={siteImages.licenseCredential} />
              <h3 className="lux-display text-xl text-[var(--lux-ink)] mb-2">Transparency</h3>
              <p className="text-[var(--lux-slate)]">Clear communication at every step</p>
            </div>

            <div className="text-center p-6 bg-white border border-[var(--lux-mist)]">
              <CardPhoto image={siteImages.fairHousing} />
              <h3 className="lux-display text-xl text-[var(--lux-ink)] mb-2">Integrity</h3>
              <p className="text-[var(--lux-slate)]">Honest advice you can trust</p>
            </div>

            <div className="text-center p-6 bg-white border border-[var(--lux-mist)]">
              <CardPhoto image={siteImages.scheduleConsult} />
              <h3 className="lux-display text-xl text-[var(--lux-ink)] mb-2">Client-First</h3>
              <p className="text-[var(--lux-slate)]">Your success is our success</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

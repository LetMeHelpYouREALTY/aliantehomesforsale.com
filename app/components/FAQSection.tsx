import { headingMatchedImage } from '../../lib/content/section-photos';
import { safeJsonLd } from '../../lib/safe-json-ld';
import HeadingPhoto from './HeadingPhoto';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title: string;
  faqs: FAQItem[];
}

function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Visible FAQ + FAQPage JSON-LD (plain-text answers).
 * FAQ rich results are no longer shown in Google Search (removed mid-2026), but
 * FAQ blocks still help AEO/GEO answer extraction and on-page clarity.
 */
export default function FAQSection({ title, faqs }: FAQSectionProps) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainText(faq.answer),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />

      <section className="py-16 md:py-24 px-4 bg-[var(--lux-stone)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold text-[var(--lux-champagne-deep)] mb-4 text-center">
            FAQ · Aliante 89084
          </p>
          <h2 className="lux-display text-3xl sm:text-4xl md:text-5xl text-[var(--lux-ink)] mb-8 text-center">
            {title}
          </h2>
          <HeadingPhoto
            image={headingMatchedImage(title)}
            caption="Typical Aliante 89084 questions — answers from Suite 275, North Las Vegas"
          />

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="border border-[var(--lux-mist)] bg-white p-6 group"
              >
                <summary className="lux-display text-xl list-none flex justify-between items-center gap-4 cursor-pointer text-[var(--lux-ink)]">
                  <span className="speakable">{faq.question}</span>
                  <svg
                    className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180 text-[var(--lux-champagne-deep)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <div
                  className="mt-4 text-[var(--lux-slate)] leading-relaxed speakable lux-editorial"
                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                />
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

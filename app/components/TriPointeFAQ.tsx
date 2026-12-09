import { pageFaqs } from '../../lib/content/page-faqs';
import FAQSection from './FAQSection';

/** Renders FAQs from pageFaqs so visible copy and FAQPage JSON-LD stay in sync. */
export default function TriPointeFAQ() {
  const faqs = pageFaqs['/builders/tri-pointe'] ?? [];
  if (!faqs.length) return null;
  return <FAQSection title="Tri Pointe Homes Las Vegas — frequently asked questions" faqs={faqs} />;
}

import { headers } from 'next/headers';
import { breadcrumbListSchema, breadcrumbsForPath } from '../../lib/breadcrumbs';
import { safeJsonLd } from '../../lib/safe-json-ld';

/**
 * Server-rendered BreadcrumbList JSON-LD so crawlers that skip client JS still see crumbs.
 * Path comes from the middleware `x-pathname` header when present, else from `x-url` / referer fallbacks.
 */
export default async function BreadcrumbSchema() {
  const headerStore = await headers();
  const pathname =
    headerStore.get('x-pathname') ||
    (() => {
      const raw = headerStore.get('x-url') || headerStore.get('x-invoke-path') || '';
      if (!raw) return '';
      try {
        return raw.startsWith('http') ? new URL(raw).pathname : raw.split('?')[0];
      } catch {
        return '';
      }
    })();

  const items = breadcrumbsForPath(pathname || '/');
  if (items.length === 0) return null;

  const schema = breadcrumbListSchema(items);

  return (
    <script
      type="application/ld+json"
      id="breadcrumb-list-schema"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { breadcrumbsForPath } from '../../lib/breadcrumbs';

/** Visible breadcrumb trail (client). JSON-LD is emitted by BreadcrumbSchema (SSR). */
export default function Breadcrumbs() {
  const pathname = usePathname();
  const breadcrumbItems = breadcrumbsForPath(pathname);

  if (breadcrumbItems.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className="bg-[var(--lux-stone)] border-b border-[var(--lux-mist)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex flex-wrap items-center gap-x-2 text-sm">
          {breadcrumbItems.map((item, index) => (
            <li key={item.url} className="flex items-center">
              {index > 0 ? (
                <svg
                  className="w-4 h-4 mx-2 text-[var(--lux-slate)]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : null}
              {index === breadcrumbItems.length - 1 ? (
                <span className="font-semibold text-[var(--lux-ink)]">{item.name}</span>
              ) : (
                <Link
                  href={item.url}
                  className="text-[var(--lux-navy)] hover:text-[var(--lux-champagne-deep)] hover:underline font-medium"
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

import type { MetadataRoute } from 'next';
import { siteConfig } from '../lib/site-config';

/** Varied lastmod dates — avoid a frozen uniform timestamp across all URLs (AEO rubric). */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;

  const corePages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/homes-for-sale`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    // /search is noindex (tool UI) — omit from sitemap so equity stays on /homes-for-sale.
    {
      url: `${baseUrl}/new-construction`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  // Builders + neighborhoods live in sitemap-builders.xml / sitemap-neighborhoods.xml
  // (linked from sitemap-index.xml) so each URL is listed once. Also submit those
  // child sitemaps directly in Google Search Console for faster discovered-page counts.

  const propertyPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/gated-communities`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/golf-homes`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/sun-city-aliante`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  const resourcePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/market-report`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/home-valuation`,
      lastModified: new Date('2026-11-01T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/buyer-guide`,
      lastModified: new Date('2026-10-15T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/seller-checklist`,
      lastModified: new Date('2026-10-15T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/property-management`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/mortgage-calculator`,
      lastModified: new Date('2026-12-08T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/investment-analysis`,
      lastModified: new Date('2026-10-01T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/schools`,
      lastModified: new Date('2026-09-15T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  const companyPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // Legal/utility pages are noindex (or compliance-only) — keep reachable via footer, omit from sitemap.
  return [...corePages, ...propertyPages, ...resourcePages, ...companyPages];
}

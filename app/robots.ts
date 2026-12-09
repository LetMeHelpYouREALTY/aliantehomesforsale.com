import type { MetadataRoute } from 'next';
import { siteConfig } from '../lib/site-config';

/**
 * robots.txt for Google / crawlers.
 * Do NOT disallow /_next/ — Google needs /_next/static and /_next/image to render pages.
 * @see https://developers.google.com/search/docs/crawling-indexing/robots/intro
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.siteUrl;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: '/',
      },
    ],
    // Index lists main + builders + neighborhoods; avoids GSC only seeing one child.
    sitemap: `${baseUrl}/sitemap-index.xml`,
    host: baseUrl,
  };
}

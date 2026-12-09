import type { MetadataRoute } from 'next';
import { siteConfig } from '../lib/site-config';

/**
 * robots.txt for Google / crawlers + explicit AI crawler allowlist (AEO/GEO 2026).
 * Do NOT disallow /_next/ — Google needs /_next/static and /_next/image to render pages.
 * @see https://developers.google.com/search/docs/crawling-indexing/robots/intro
 */
const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'cohere-ai',
  'Applebot-Extended',
  'Amazonbot',
  'meta-externalagent',
  'meta-externalfetcher',
  'YouBot',
  'Diffbot',
  'CCBot',
  'Bytespider',
] as const;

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
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/api/', '/admin/'],
      })),
    ],
    // Index lists main + builders + neighborhoods; submit children in GSC for faster counts.
    sitemap: `${baseUrl}/sitemap-index.xml`,
    host: baseUrl,
  };
}

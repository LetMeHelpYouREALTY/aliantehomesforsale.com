import type { MetadataRoute } from 'next';

export async function GET() {
  const baseUrl = 'https://www.aliantehomesforsale.com';
  const neighborhoodPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/neighborhoods`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/neighborhoods/prominence`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/neighborhoods/desert-willows`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/neighborhoods/club-aliante`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/neighborhoods/paseos`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/neighborhoods/tule-springs`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/neighborhoods/compare`,
      lastModified: new Date('2026-11-01T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${neighborhoodPages
  .map((page) => {
    const lastmod = page.lastModified
      ? `\n    <lastmod>${new Date(page.lastModified).toISOString().slice(0, 10)}</lastmod>`
      : '';
    return `  <url>
    <loc>${page.url}</loc>${lastmod}
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  });
}

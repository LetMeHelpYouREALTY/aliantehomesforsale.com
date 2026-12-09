import type { MetadataRoute } from 'next';

export async function GET() {
  const baseUrl = 'https://www.aliantehomesforsale.com';
  const builderPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/builders`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/builders/lennar`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/dr-horton`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/tri-pointe`,
      lastModified: new Date('2026-12-08T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/builders/del-webb`,
      lastModified: new Date('2026-12-09T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/toll-brothers`,
      lastModified: new Date('2026-11-20T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/richmond-american`,
      lastModified: new Date('2026-11-20T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/incentives`,
      lastModified: new Date('2026-12-08T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${builderPages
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

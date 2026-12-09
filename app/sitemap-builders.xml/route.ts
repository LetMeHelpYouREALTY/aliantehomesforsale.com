import type { MetadataRoute } from 'next';

export async function GET() {
  const baseUrl = 'https://www.aliantehomesforsale.com';
  const builderPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/builders`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/builders/lennar`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/dr-horton`,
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
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/toll-brothers`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/richmond-american`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/builders/incentives`,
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

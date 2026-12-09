export async function GET() {
  const baseUrl = 'https://www.aliantehomesforsale.com';
  // lastmod hints for GSC — bump when child sitemap content changes
  const children = [
    { loc: `${baseUrl}/sitemap.xml`, lastmod: '2026-12-09' },
    { loc: `${baseUrl}/sitemap-builders.xml`, lastmod: '2026-12-09' },
    { loc: `${baseUrl}/sitemap-neighborhoods.xml`, lastmod: '2026-12-09' },
  ] as const;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${children
  .map(
    (child) => `  <sitemap>
    <loc>${child.loc}</loc>
    <lastmod>${child.lastmod}</lastmod>
  </sitemap>`
  )
  .join('\n')}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  });
}

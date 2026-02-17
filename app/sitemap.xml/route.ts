import { getSiteSettings } from '@/lib/content';
import { createSitemapIndexXml } from '@/lib/sitemap';

export async function GET() {
  const settings = await getSiteSettings();
  const now = new Date().toISOString();

  const xml = createSitemapIndexXml([
    {
      loc: new URL('/sitemap-pages.xml', settings.siteUrl).toString(),
      lastmod: now
    },
    {
      loc: new URL('/sitemap-blog.xml', settings.siteUrl).toString(),
      lastmod: now
    }
  ]);

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
    }
  });
}

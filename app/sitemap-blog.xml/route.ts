import { getAllBlogPosts, getSiteSettings } from '@/lib/content';
import { createSitemapXml } from '@/lib/sitemap';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [settings, posts] = await Promise.all([getSiteSettings(), getAllBlogPosts()]);

  const xml = createSitemapXml(
    posts.map((post) => ({
      loc: new URL(`/blog/${post.slug}`, settings.siteUrl).toString(),
      lastmod: new Date(post.date).toISOString(),
      changefreq: 'weekly',
      priority: 0.7
    }))
  );

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=86400'
    }
  });
}

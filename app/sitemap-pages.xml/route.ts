import { getAllBlogPosts, getAllServices, getSiteSettings } from '@/lib/content';
import { createSitemapXml } from '@/lib/sitemap';

export async function GET() {
  const [settings, services, posts] = await Promise.all([getSiteSettings(), getAllServices(), getAllBlogPosts()]);
  const now = new Date().toISOString();

  const staticRoutes = ['/', '/about', '/contact', '/services', '/blog'];
  const serviceRoutes = services.map((service) => `/services/${service.slug}`);
  const blogPageCount = Math.max(1, Math.ceil(posts.length / 9));
  const paginationRoutes = Array.from({ length: Math.max(0, blogPageCount - 1) }, (_, index) => `/blog/page/${index + 2}`);

  const xml = createSitemapXml(
    [...staticRoutes, ...serviceRoutes, ...paginationRoutes].map((route) => ({
      loc: new URL(route, settings.siteUrl).toString(),
      lastmod: now,
      changefreq: route.startsWith('/blog/page/') ? 'weekly' : 'monthly',
      priority: route === '/' ? 1 : 0.8
    }))
  );

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
    }
  });
}

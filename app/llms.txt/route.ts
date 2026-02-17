import { getAllBlogPosts, getAllServices, getSiteSettings } from '@/lib/content';

export async function GET() {
  const [settings, services, posts] = await Promise.all([getSiteSettings(), getAllServices(), getAllBlogPosts()]);

  const topPosts = posts.slice(0, 10);

  const lines = [
    `site_name: ${settings.siteName}`,
    `site_url: ${settings.siteUrl}`,
    `description: ${settings.defaultDescription}`,
    '',
    'primary_pages:',
    `- ${new URL('/', settings.siteUrl).toString()}`,
    `- ${new URL('/about', settings.siteUrl).toString()}`,
    `- ${new URL('/services', settings.siteUrl).toString()}`,
    `- ${new URL('/blog', settings.siteUrl).toString()}`,
    `- ${new URL('/contact', settings.siteUrl).toString()}`,
    '',
    'service_pages:'
  ];

  for (const service of services) {
    lines.push(`- ${new URL(`/services/${service.slug}`, settings.siteUrl).toString()}`);
  }

  lines.push('', 'recent_blog_posts:');

  for (const post of topPosts) {
    lines.push(`- ${new URL(`/blog/${post.slug}`, settings.siteUrl).toString()} | ${post.title} | ${post.date}`);
  }

  lines.push('', 'sitemaps:', `- ${new URL('/sitemap.xml', settings.siteUrl).toString()}`, `- ${new URL('/sitemap-blog.xml', settings.siteUrl).toString()}`);

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
    }
  });
}

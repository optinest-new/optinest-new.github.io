import type { MetadataRoute } from 'next';
import { getSiteSettings } from '@/lib/content';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSiteSettings();

  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: [
      new URL('/sitemap.xml', settings.siteUrl).toString(),
      new URL('/sitemap-blog.xml', settings.siteUrl).toString()
    ]
  };
}

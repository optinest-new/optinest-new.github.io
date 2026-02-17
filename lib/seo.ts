import type { Metadata } from 'next';
import type { SiteSettings } from '@/lib/content';

export function absoluteUrl(siteUrl: string, route: string): string {
  const normalizedRoute = route.startsWith('/') ? route : `/${route}`;
  return new URL(normalizedRoute, siteUrl).toString();
}

export function buildMetadata(params: {
  settings: SiteSettings;
  title?: string;
  description?: string;
  route?: string;
  image?: string;
  type?: 'website' | 'article';
}): Metadata {
  const {
    settings,
    title = settings.defaultTitle,
    description = settings.defaultDescription,
    route = '/',
    image = settings.ogImageDefault,
    type = 'website'
  } = params;

  const canonical = absoluteUrl(settings.siteUrl, route);
  const imageUrl = image.startsWith('http') ? image : absoluteUrl(settings.siteUrl, image);

  return {
    title,
    description,
    metadataBase: new URL(settings.siteUrl),
    alternates: {
      canonical
    },
    openGraph: {
      type,
      title,
      description,
      url: canonical,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title
        }
      ],
      siteName: settings.siteName
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl]
    }
  };
}

export function buildBlogPostingSchema(params: {
  siteUrl: string;
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  author: string;
  image: string;
}): Record<string, unknown> {
  const { siteUrl, title, description, slug, datePublished, author, image } = params;
  const url = absoluteUrl(siteUrl, `/blog/${slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished,
    dateModified: datePublished,
    author: {
      '@type': 'Person',
      name: author
    },
    mainEntityOfPage: url,
    image: image.startsWith('http') ? image : absoluteUrl(siteUrl, image),
    url
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

export function buildBreadcrumbSchema(params: {
  siteUrl: string;
  items: Array<{ name: string; path: string }>;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: params.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(params.siteUrl, item.path)
    }))
  };
}

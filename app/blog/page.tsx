import type { Metadata } from 'next';
import { BlogListingPage } from '@/components/BlogListingPage';
import { getAllBlogPosts, getPageContent, getSiteSettings, paginatePosts, type SocialLink } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

interface HomeBlogData {
  blogTags?: Array<{ label: string; image: string }>;
  authorPanel?: {
    name: string;
    bio: string;
    image: string;
    socialLinks: SocialLink[];
  };
  galleryImages?: string[];
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({
    settings,
    title: `Blog | ${settings.siteName}`,
    description: 'Guides on web design, development, SEO, and conversion optimization.',
    route: '/blog'
  });
}

export default async function BlogPage() {
  const [posts, homePage] = await Promise.all([getAllBlogPosts(), getPageContent('home')]);
  const featuredPosts = posts.filter((post) => post.featured);
  const paginated = paginatePosts(posts, 1, 9);
  const homeData = homePage.frontmatter as unknown as HomeBlogData;

  return (
    <BlogListingPage
      title="Actionable digital growth insights"
      description="Practical notes from our web design and development team on SEO, conversion architecture, and content systems."
      posts={paginated.posts}
      featuredPosts={featuredPosts}
      currentPage={1}
      totalPages={paginated.totalPages}
      tagCards={homeData.blogTags || []}
      authorPanel={homeData.authorPanel}
      galleryImages={homeData.galleryImages || []}
    />
  );
}

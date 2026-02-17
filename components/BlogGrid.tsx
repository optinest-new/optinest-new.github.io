import { BlogCard } from '@/components/BlogCard';
import type { BlogPost } from '@/lib/content';

interface BlogGridProps {
  posts: BlogPost[];
}

export function BlogGrid({ posts }: BlogGridProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <BlogCard key={post.slug} post={post} priority={index < 3} />
      ))}
    </div>
  );
}

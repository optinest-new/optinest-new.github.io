import Image from 'next/image';
import Link from 'next/link';
import { formatDisplayDate, type BlogPost } from '@/lib/content';

interface BlogCardProps {
  post: BlogPost;
  priority?: boolean;
}

export function BlogCard({ post, priority = false }: BlogCardProps) {
  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} prefetch={false} className="block overflow-hidden rounded-[10px] border border-line bg-white shadow-card">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            priority={priority}
          />
          <span className="absolute left-3 top-3 rounded-md bg-white px-3 py-1 text-[11px] font-semibold text-ink">
            {formatDisplayDate(post.date)}
          </span>
        </div>
        <div className="space-y-3 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{post.category}</p>
          <h3 className="line-clamp-2 text-[23px]/[1.2] font-semibold tracking-tight text-ink md:text-[24px] lg:text-[26px]">
            {post.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-7 text-body">{post.description}</p>
          <p className="text-xs font-semibold text-body">{post.readingTime}</p>
        </div>
      </Link>
    </article>
  );
}

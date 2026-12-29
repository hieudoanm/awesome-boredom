import Link from 'next/link';
import type { FC } from 'react';
import { PiArrowRight } from 'react-icons/pi';
import BlogPostMeta from '@/components/blog/BlogPostMeta';
import type { BlogPost } from '@/lib/blog';

const BlogPostCard: FC<{ post: BlogPost }> = ({ post }) => (
  <article className="border-base-content/10 bg-base-100 hover:border-base-content/25 group rounded-2xl border p-6 transition-colors sm:p-7">
    <BlogPostMeta
      date={post.date}
      dateLabel={post.dateLabel}
      wordCount={post.wordCount}
      readingTimeMinutes={post.readingTimeMinutes}
    />
    <h2 className="text-base-content mt-4 text-2xl font-semibold tracking-tight text-balance">
      <Link
        href={`/blog/${post.slug}`}
        className="group-hover:text-primary no-underline transition-colors">
        {post.title}
      </Link>
    </h2>
    <p className="text-base-content/65 mt-3 leading-7">{post.summary}</p>
    <Link
      href={`/blog/${post.slug}`}
      className="text-base-content hover:text-primary mt-5 inline-flex items-center gap-2 text-sm font-semibold no-underline transition-colors">
      Read article
      <PiArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  </article>
);

export default BlogPostCard;

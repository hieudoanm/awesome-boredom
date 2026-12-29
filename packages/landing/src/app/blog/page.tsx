import type { Metadata } from 'next';
import { PiNotebook } from 'react-icons/pi';
import BlogPostCard from '@/components/blog/BlogPostCard';
import { getBlogPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Writing about boredom — literature reviews and essays.',
  alternates: { canonical: '/blog' },
};

const BlogIndex = () => {
  const posts = getBlogPosts();
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-12 sm:py-16">
      <header className="border-base-content/10 border-b pb-8">
        <p className="text-base-content/50 m-0 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase">
          <PiNotebook aria-hidden="true" className="h-4 w-4" />
          Blog
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-base-content m-0 font-serif text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Notes on boredom
            </h1>
            <p className="text-base-content/65 m-0 mt-3 max-w-2xl text-lg leading-8">
              Long-form writing about the science, philosophy, and deliberate
              practice of boredom.
            </p>
          </div>
          <p className="text-base-content/50 m-0 text-sm">
            {posts.length} {posts.length === 1 ? 'article' : 'articles'}
          </p>
        </div>
      </header>

      {posts.length > 0 ? (
        <div className="mt-8 grid gap-5">
          {posts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="border-base-content/10 text-base-content/60 mt-8 rounded-2xl border border-dashed p-8 text-center">
          No articles published yet.
        </div>
      )}
    </main>
  );
};

export default BlogIndex;

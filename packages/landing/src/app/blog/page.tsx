import type { Metadata } from 'next';
import Link from 'next/link';
import { getBlogPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Writing about boredom — literature reviews and essays.',
  alternates: { canonical: '/blog' },
};

const BlogIndex = () => {
  const posts = getBlogPosts();
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-12">
      <h1 className="text-base-content m-0 text-3xl font-bold">Blog</h1>
      <p className="text-base-content/60 mt-2">
        Long-form writing about the science and philosophy of boredom.
      </p>
      <ul className="m-0 mt-8 list-none space-y-6 p-0">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group no-underline">
              <h2 className="text-base-content group-hover:text-primary m-0 text-xl font-semibold transition-colors">
                {post.title}
              </h2>
            </Link>
            {post.date && (
              <p className="text-base-content/40 m-0 mt-1 text-sm">
                {post.date}
              </p>
            )}
            <p className="text-base-content/60 m-0 mt-1">{post.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default BlogIndex;

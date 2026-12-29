import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PiArrowLeft } from 'react-icons/pi';
import BlogPostMeta from '@/components/blog/BlogPostMeta';
import { getBlogPost, getBlogPosts } from '@/lib/blog';

export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = () =>
  getBlogPosts().map((post) => ({ slug: post.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${slug}` },
  };
};

const BlogPostPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-10 sm:py-14">
      <nav aria-label="Blog navigation">
        <Link
          href="/blog"
          className="text-base-content/55 hover:text-primary inline-flex items-center gap-2 text-sm font-semibold no-underline transition-colors">
          <PiArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to blog
        </Link>
      </nav>

      <article className="mt-8">
        <header className="border-base-content/10 border-b pb-8">
          <h1 className="text-base-content m-0 font-serif text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            {post.title}
          </h1>
          {post.summary && (
            <p className="text-base-content/65 m-0 mt-5 text-xl leading-9 text-pretty">
              {post.summary}
            </p>
          )}
          <BlogPostMeta
            date={post.date}
            dateLabel={post.dateLabel}
            wordCount={post.wordCount}
            readingTimeMinutes={post.readingTimeMinutes}
            className="mt-6"
          />
        </header>

        <div
          className="blog-article mt-10"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        <footer className="border-base-content/10 mt-12 border-t pt-6">
          <Link
            href="/blog"
            className="text-base-content/55 hover:text-primary inline-flex items-center gap-2 text-sm font-semibold no-underline transition-colors">
            <PiArrowLeft aria-hidden="true" className="h-4 w-4" />
            More articles
          </Link>
        </footer>
      </article>
    </main>
  );
};

export default BlogPostPage;

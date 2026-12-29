import { notFound } from 'next/navigation';
import { getBlogPost, getBlogPosts } from '@/lib/blog';

export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = () =>
  getBlogPosts().map((p) => ({ slug: p.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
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
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-12">
      <article className="prose prose-lg max-w-none">
        <h1>{post.title}</h1>
        {post.date && (
          <p className="text-base-content/40 text-sm">{post.date}</p>
        )}
        <div dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </main>
  );
};

export default BlogPostPage;

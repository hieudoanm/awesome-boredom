import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  html: string;
}

const BLOG_DIR = path.join(process.cwd(), 'blog');

const parseFrontmatter = (raw: string) => {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {} as Record<string, string>, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1]!.split('\n')) {
    const idx = line.indexOf(':');
    if (idx > 0) meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return { meta, body: match[2]! };
};

export const getBlogPosts = (): BlogPost[] => {
  let files: string[] = [];
  try {
    files = readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md'));
  } catch {
    return [];
  }
  return files
    .map((file) => {
      const { meta, body } = parseFrontmatter(
        readFileSync(path.join(BLOG_DIR, file), 'utf8')
      );
      return {
        slug: file.replace(/\.md$/, ''),
        title: meta.title ?? file.replace(/\.md$/, ''),
        date: meta.date ?? '',
        summary: meta.summary ?? '',
        html: marked.parse(body) as string,
      };
    })
    .sort((a, b) => b.slug.localeCompare(a.slug));
};

export const getBlogPost = (slug: string): BlogPost | undefined =>
  getBlogPosts().find((p) => p.slug === slug);

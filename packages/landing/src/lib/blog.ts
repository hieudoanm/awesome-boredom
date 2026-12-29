import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { parse as parseYaml } from 'yaml';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  summary: string;
  html: string;
  wordCount: number;
  readingTimeMinutes: number;
}

const BLOG_DIR = path.join(process.cwd(), 'blog');
const WORDS_PER_MINUTE = 200;

const asText = (value: unknown): string => {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return String(value);
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return '';
};

const parseFrontmatter = (raw: string) => {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {} as Record<string, unknown>, body: raw };
  const parsed: unknown = parseYaml(match[1] ?? '');
  const meta =
    parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  return { meta, body: match[2] ?? '' };
};

const markdownToPlainText = (markdown: string): string =>
  markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(?:#{1,6}|>|[-+*]|\d+\.)\s+/gm, '');

export const countWords = (markdown: string): number =>
  markdownToPlainText(markdown).match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)?/gu)
    ?.length ?? 0;

export const readingTimeFor = (wordCount: number): number =>
  Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));

export const formatBlogDate = (date: string): string => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
};

export const getBlogPosts = (): BlogPost[] => {
  let files: string[] = [];
  try {
    files = readdirSync(BLOG_DIR).filter((file) => file.endsWith('.md'));
  } catch {
    return [];
  }
  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const { meta, body } = parseFrontmatter(
        readFileSync(path.join(BLOG_DIR, file), 'utf8')
      );
      const date = asText(meta.date);
      const wordCount = countWords(body);
      return {
        slug,
        title: asText(meta.title) || slug,
        date,
        dateLabel: formatBlogDate(date),
        summary: asText(meta.summary),
        html: marked.parse(body) as string,
        wordCount,
        readingTimeMinutes: readingTimeFor(wordCount),
      };
    })
    .sort(
      (a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug)
    );
};

export const getBlogPost = (slug: string): BlogPost | undefined =>
  getBlogPosts().find((post) => post.slug === slug);

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

// Markdown 内容目录(项目根 content/)
const contentDir = path.join(process.cwd(), 'content');

export interface PostMeta {
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  category: string;
  tags: string[];
  cover?: string;
  excerpt: string;
  order: number;
}

export interface Post extends PostMeta {
  contentHtml: string;
}

/** 读取所有篇章的元数据(frontmatter),按 order 排序 */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(contentDir)) return [];
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith('.md'));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(contentDir, file), 'utf8');
    const { data, content } = matter(raw);
    const excerpt = extractExcerpt(content);
    return {
      slug,
      title: data.title ?? slug,
      subtitle: data.subtitle,
      date: formatDate(data.date),
      category: data.category ?? '篇章',
      tags: data.tags ?? [],
      cover: data.cover,
      excerpt,
      order: Number(data.order ?? 999),
    } as PostMeta;
  });

  return posts.sort((a, b) => a.order - b.order);
}

/** 读取单篇正文并转 HTML */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filePath = path.join(contentDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);

  const processed = await remark().use(remarkHtml).process(content);
  const contentHtml = processed.toString();

  return {
    slug,
    title: data.title ?? slug,
    subtitle: data.subtitle,
    date: formatDate(data.date),
    category: data.category ?? '篇章',
    tags: data.tags ?? [],
    cover: data.cover,
    excerpt: extractExcerpt(content),
    order: Number(data.order ?? 999),
    contentHtml,
  };
}

/** 为静态导出生成所有 slug */
export async function getAllSlugs(): Promise<{ slug: string }[]> {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

/** 将 frontmatter 中的 date(YAML 会被 gray-matter 解析为 Date 对象)格式化为字符串 */
function formatDate(d: unknown): string {
  if (!d) return '';
  if (typeof d === 'string') return d;
  if (d instanceof Date) {
    // YAML date-only 会被解析为 UTC,用 UTC 方法避免时区偏移
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
  return String(d);
}

/** 从 Markdown 正文提取摘要(首段非标题文本) */
function extractExcerpt(content: string): string {
  const lines = content.split('\n');
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith('#') || t.startsWith('>') || t.startsWith('!')) continue;
    // 去掉 Markdown 链接/加粗等标记
    const plain = t
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*`_~]/g, '');
    if (plain.length > 10) {
      return plain.length > 120 ? plain.slice(0, 120) + '…' : plain;
    }
  }
  return '';
}

/** 字数统计(粗略,中文字按字数) */
export function wordCount(html: string): number {
  const text = html.replace(/<[^>]+>/g, '').replace(/\s+/g, '');
  return text.length;
}

/** 阅读时长(分钟) */
export function readingTime(html: string): number {
  return Math.max(1, Math.ceil(wordCount(html) / 400));
}

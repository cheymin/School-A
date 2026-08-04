import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPosts, getAllSlugs, getPostBySlug, readingTime } from '@/lib/posts';

// 静态导出:预生成所有篇章路径
export async function generateStaticParams() {
  return getAllSlugs();
}

// 动态元数据
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: '未找到篇章' };
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
  };
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  // 上一篇 / 下一篇
  const all = getAllPosts();
  const idx = all.findIndex((p) => p.slug === post.slug);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx < all.length - 1 ? all[idx + 1] : null;

  const minutes = readingTime(post.contentHtml);

  return (
    <article className="post-detail">
      <header className="post-detail-header">
        <span className="post-detail-category">{post.category}</span>
        <h1 className="post-detail-title">{post.title}</h1>
        {post.subtitle && <p className="post-detail-subtitle">{post.subtitle}</p>}
        <div className="post-detail-meta">
          {post.date && (
            <span className="post-detail-meta-item">
              <CalendarIcon /> {post.date}
            </span>
          )}
          <span className="post-detail-meta-item">
            <ClockIcon /> 约 {minutes} 分钟
          </span>
          <span className="post-detail-meta-item">
            <TagIcon /> {post.tags.join(' · ')}
          </span>
        </div>
      </header>

      <div
        className="post-detail-body article-content"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      <div className="post-detail-copyright">
        <p>
          <strong>篇章:</strong>《{post.title}》 · 属于《王朴精魂》校本科程
        </p>
        <p>
          <strong>声明:</strong>内容基于王朴烈士公开史料整理,仅供学习纪念之用。
          如有侵权或史实偏差,请联系课程组更正。
        </p>
      </div>

      <nav className="post-detail-nav">
        {prev ? (
          <Link href={`/posts/${prev.slug}/`}>
            <span className="nav-label">← 上一篇</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/posts/${next.slug}/`} style={{ textAlign: 'right' }}>
            <span className="nav-label">下一篇 →</span>
            {next.title}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: '-2px' }}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: '-2px' }}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}
function TagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: '-2px' }}>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

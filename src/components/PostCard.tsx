import Link from 'next/link';
import type { PostMeta } from '@/lib/posts';

interface Props {
  post: PostMeta;
  index?: number;
}

/** 文章卡片(对标 anzhiyu article_double_row 双列卡片) */
export function PostCard({ post, index = 0 }: Props) {
  return (
    <Link
      href={`/posts/${post.slug}/`}
      className="post-card card-hover animate-slide-in"
      style={{ animationDelay: `${0.1 + index * 0.08}s` }}
    >
      <div className="post-card-cover">
        {post.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover} alt={post.title} loading="lazy" />
        ) : (
          <div className="post-card-cover-fallback">
            <span>{post.category}</span>
          </div>
        )}
        <span className="post-card-category">{post.category}</span>
      </div>

      <div className="post-card-info">
        <h2 className="post-card-title">{post.title}</h2>
        {post.subtitle && <p className="post-card-subtitle">{post.subtitle}</p>}
        <p className="post-card-excerpt limit-more-line">{post.excerpt}</p>
        <div className="post-card-meta">
          {post.date && <span className="post-card-date">{post.date}</span>}
          <div className="post-card-tags">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="post-card-tag">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

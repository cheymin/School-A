import Link from 'next/link';
import type { PostMeta } from '@/lib/posts';
import { siteConfig } from '@/data/site';

interface Props {
  posts: PostMeta[];
}

/** 右侧栏(对标 anzhiyu aside:作者卡 + 公告 + 最近文章 + 标签云) */
export function Sidebar({ posts }: Props) {
  // 聚合所有标签
  const tagCount = new Map<string, number>();
  posts.forEach((p) => p.tags.forEach((t) => tagCount.set(t, (tagCount.get(t) ?? 0) + 1)));
  const tags = Array.from(tagCount.entries()).sort((a, b) => b[1] - a[1]).slice(0, 20);

  const recentPosts = posts.slice(0, 5);

  return (
    <aside className="sidebar" id="aside-content">
      {/* 纪念卡(对标 author card) */}
      <section className="card-widget card-info card-hover">
        <div className="card-info-avatar">
          <div className="card-info-avatar-circle">朴</div>
        </div>
        <h3 className="card-info-name">王朴</h3>
        <p className="card-info-desc">1921 — 1949 · 红岩英烈</p>
        <p className="card-info-bio">
          重庆江北人,复旦大学肄业,中共重庆地下党学运特委委员。
          变卖家产资助革命,1949 年 10 月 28 日牺牲于重庆大坪,年仅 28 岁。
        </p>
        <Link href="/posts/chuanlue/" className="card-info-btn">
          阅读传略
        </Link>
      </section>

      {/* 公告卡 */}
      <section className="card-widget card-announcement card-hover">
        <div className="card-widget-title">
          <span className="card-widget-icon">◆</span>
          <span>纪念公告</span>
        </div>
        <div className="card-announcement-content">
          缅怀红岩英烈王朴烈士。
          <br />
          传承红色基因,赓续精神血脉。
        </div>
      </section>

      {/* 最近篇章 */}
      <section className="card-widget card-recent-post card-hover">
        <div className="card-widget-title">
          <span className="card-widget-icon">▹</span>
          <span>篇章导览</span>
        </div>
        <ul className="aside-list">
          {recentPosts.map((p) => (
            <li key={p.slug}>
              <Link href={`/posts/${p.slug}/`} className="aside-list-item">
                <div className="aside-list-item-thumbnail">
                  <span>{p.order}</span>
                </div>
                <div className="aside-list-item-content">
                  <span className="aside-list-item-title limit-one-line">{p.title}</span>
                  <span className="aside-list-item-category">{p.category}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 标签云 */}
      <section className="card-widget card-tags card-hover">
        <div className="card-widget-title">
          <span className="card-widget-icon">#</span>
          <span>关键词</span>
        </div>
        <div className="card-tag-cloud">
          {tags.map(([tag, count]) => (
            <span key={tag} className="card-tag">
              {tag}
              <sup>{count}</sup>
            </span>
          ))}
        </div>
      </section>

      {/* 站点信息 */}
      <section className="card-widget card-webinfo card-hover">
        <div className="card-widget-title">
          <span className="card-widget-icon">i</span>
          <span>站点信息</span>
        </div>
        <div className="card-webinfo-list">
          <div className="card-webinfo-item">
            <span className="card-webinfo-name">篇章总数</span>
            <span className="card-webinfo-count">{posts.length}</span>
          </div>
          <div className="card-webinfo-item">
            <span className="card-webinfo-name">关键词</span>
            <span className="card-webinfo-count">{tagCount.size}</span>
          </div>
          <div className="card-webinfo-item">
            <span className="card-webinfo-name">建站年份</span>
            <span className="card-webinfo-count">{siteConfig.footerSince}</span>
          </div>
        </div>
      </section>
    </aside>
  );
}

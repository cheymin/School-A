import { getAllPosts } from '@/lib/posts';
import { PostCard } from '@/components/PostCard';
import { Sidebar } from '@/components/Sidebar';
import { siteConfig } from '@/data/site';

// 大事年表(基于王朴烈士公开史料)
const timeline = [
  { date: '1921年', title: '出生于重庆江北', desc: '王朴生于重庆江北县悦来场(今渝北区),出身富商之家。' },
  { date: '1930年代', title: '求学之路', desc: '先后就读于重庆广益中学、南京金陵中学,接受新式教育。' },
  { date: '1944年', title: '考入复旦大学', desc: '考入复旦大学新闻系,在校期间阅读进步书刊,投身学生运动。' },
  { date: '1946年', title: '加入中国共产党', desc: '在重庆加入中共地下组织,从事学运与统战工作。' },
  { date: '1947年', title: '变卖家产助革命', desc: '说服母亲金永华变卖田产,所得巨款悉数交党作活动经费。' },
  { date: '1948年4月', title: '不幸被捕', desc: '因叛徒出卖,在重庆被国民党特务逮捕,关押于白公馆。' },
  { date: '1949年10月28日', title: '英勇就义', desc: '在重庆大坪刑场英勇就义,年仅 28 岁。' },
  { date: '1949年后', title: '精神永存', desc: '母亲金永华继续奉献,将全部家产捐予国家,践行母子两代信仰。' },
];

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div className="layout">
      <div className="layout-main">
        {/* Hero */}
        <section className="home-hero">
          <div className="home-hero-eyebrow">校本科程 · 红岩英烈纪念</div>
          <h1 className="home-hero-title">{siteConfig.title}</h1>
          <p className="home-hero-subtitle">
            {siteConfig.subtitle}
            <br />
            缅怀王朴烈士(1921—1949),传承红岩精神,赓续红色血脉。
          </p>
          <div className="home-hero-meta">
            <span className="home-hero-meta-item">1921 — 1949</span>
            <span className="home-hero-meta-item">红岩英烈</span>
            <span className="home-hero-meta-item">{posts.length} 个篇章</span>
          </div>
        </section>

        {/* 篇章列表 */}
        <section id="chapters">
          <h2 className="section-title">
            篇章导览 <small>共 {posts.length} 章</small>
          </h2>
          <div className="post-grid">
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </section>

        {/* 大事年表 */}
        <section id="timeline">
          <h2 className="section-title">
            大事年表 <small>1921 — 1949</small>
          </h2>
          <div className="timeline">
            {timeline.map((item) => (
              <div className="timeline-item" key={item.date}>
                <div className="timeline-date">{item.date}</div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 关于 */}
        <section id="about">
          <h2 className="section-title">关于本站</h2>
          <div className="about-section">
            <p>
              《王朴精魂》是为校本科程制作的纪念网站,旨在缅怀红岩英烈王朴烈士,
              展示其生平传略、家书选辑、亲友缅怀等内容,传承红岩精神。
            </p>
            <p>
              网站视觉风格复刻自 Hexo 主题 <strong>cheymin/minblog(anzhiyu 安知鱼)</strong>,
              基于 Next.js(App Router)静态站点生成(SSG)构建,输出纯静态 HTML。
            </p>
            <p>
              内容基于王朴烈士公开史料整理,如有疏漏或建议,欢迎联系课程组。
            </p>
          </div>
        </section>
      </div>

      <div className="layout-aside">
        <Sidebar posts={posts} />
      </div>
    </div>
  );
}

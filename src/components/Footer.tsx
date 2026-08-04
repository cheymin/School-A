import { siteConfig } from '@/data/site';
import { FooterRuntime } from './FooterRuntime';

/** 页脚(对标 anzhiyu footer:运行时间 + 链接组 + 版权) */
export function Footer() {
  const year = new Date().getFullYear();
  const since = siteConfig.footerSince;

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner container-content">
        <div className="footer-groups">
          {siteConfig.footerGroups.map((group) => (
            <div key={group.title} className="footer-group">
              <h4 className="footer-group-title">{group.title}</h4>
              <ul className="footer-group-list">
                {group.links.map((link) => (
                  <li key={link.title}>
                    <a href={link.href} className="footer-group-link">
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-runtime">
          <FooterRuntime launchDate={siteConfig.launchDate} />
        </div>

        <div className="footer-copyright">
          <p>
            © {since}
            {year > since ? `—${year}` : ''} {siteConfig.footerOwner}
          </p>
          <p className="footer-subtitle">
            《王朴精魂》校本科程 · 缅怀红岩英烈 · 传承红色基因
          </p>
        </div>
      </div>
    </footer>
  );
}

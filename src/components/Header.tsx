import Link from 'next/link';
import { siteConfig } from '@/data/site';
import { ThemeToggle } from './ThemeToggle';
import { BackToTop } from './BackToTop';

/** 顶部导航栏(对标 anzhiyu #nav) */
export function Header() {
  return (
    <header className="site-header" id="page-header">
      <nav className="site-nav" id="nav">
        <div className="nav-group nav-left">
          <Link href="/" className="nav-site-name" id="site-name">
            <span className="title">{siteConfig.title}</span>
          </Link>
        </div>

        <div className="nav-group nav-center" id="menus">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-menu-item">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-group nav-right" id="nav-right">
          <BackToTop />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

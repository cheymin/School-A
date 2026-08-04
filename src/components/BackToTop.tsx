'use client';

import { useEffect, useState } from 'react';

/** 返回顶部按钮 + 滚动进度(对标 anzhiyu nav-totop) */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const p = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setPercent(p);
      setVisible(scrollTop > 200);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="nav-totop"
      aria-label="返回顶部"
      title="返回顶部"
    >
      <span className="nav-totop-percent">{percent}%</span>
    </button>
  );
}

'use client';

import { useEffect, useState } from 'react';

interface Props {
  launchDate: string;
}

/** 网页运行时间计数器(对标 anzhiyu runtimeshow) */
export function FooterRuntime({ launchDate }: Props) {
  const [runtime, setRuntime] = useState('');

  useEffect(() => {
    const start = new Date(launchDate).getTime();
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, now - start);
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      setRuntime(`本站已运行 ${days} 天 ${hours} 时 ${mins} 分 ${secs} 秒`);
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [launchDate]);

  return <span className="footer-runtime-text">{runtime || '本站已运行 …'}</span>;
}

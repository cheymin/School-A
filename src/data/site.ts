// 站点配置 ——《王朴精魂》校本科程纪念网站

export const siteConfig = {
  title: '王朴精魂',
  subtitle: '红岩英烈 王朴烈士纪念',
  description:
    '《王朴精魂》校本科程 —— 缅怀红岩英烈王朴烈士(1921—1949),传承红岩精神,赓续红色血脉。',
  author: '王朴精魂课程组',
  // 顶部导航菜单(对标 anzhiyu menu)
  nav: [
    { label: '首页', href: '/' },
    { label: '篇章', href: '/#chapters' },
    { label: '年表', href: '/#timeline' },
    { label: '关于', href: '/#about' },
  ],
  // 页脚导航分组(对标 anzhiyu footer.list)
  footerGroups: [
    {
      title: '导航',
      links: [
        { title: '首页', href: '/' },
        { title: '篇章列表', href: '/#chapters' },
        { title: '大事年表', href: '/#timeline' },
      ],
    },
    {
      title: '篇章',
      links: [
        { title: '烈士传略', href: '/posts/chuanlue/' },
        { title: '家书选辑', href: '/posts/jiashu/' },
        { title: '亲友缅怀', href: '/posts/huainian/' },
      ],
    },
    {
      title: '关于',
      links: [
        { title: '关于本站', href: '/#about' },
        { title: '红岩精神', href: '/posts/jingshen/' },
        { title: '版权声明', href: '/#about' },
      ],
    },
  ],
  // 页脚文字
  footerOwner: '王朴精魂课程组',
  footerSince: 2025,
  launchDate: '2025-10-28T00:00:00',
} as const;

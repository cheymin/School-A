import type { Config } from 'tailwindcss';

// 复刻 anzhiyu(minblog)主题:将 Stylus 变量映射为 Tailwind 扩展
const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 主题色
        theme: 'var(--anzhiyu-theme)',
        'theme-deep': 'var(--anzhiyu-theme-deep)',
        main: 'var(--anzhiyu-main)',
        // 背景
        bg: 'var(--global-bg)',
        background: 'var(--anzhiyu-background)',
        secondbg: 'var(--anzhiyu-secondbg)',
        // 卡片
        card: 'var(--anzhiyu-card-bg)',
        'card-border': 'var(--anzhiyu-card-border)',
        // 文字
        fontcolor: 'var(--anzhiyu-fontcolor)',
        secondtext: 'var(--anzhiyu-secondtext)',
        lighttext: 'var(--anzhiyu-lighttext)',
        // 强调
        blue: 'var(--anzhiyu-blue)',
        red: 'var(--anzhiyu-red)',
        green: 'var(--anzhiyu-green)',
        pink: 'var(--anzhiyu-pink)',
        yellow: 'var(--anzhiyu-yellow)',
        // 反色
        white: 'var(--anzhiyu-white)',
        black: 'var(--anzhiyu-black)',
      },
      fontFamily: {
        sans: [
          'YunFont',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'PingFang SC',
          'Microsoft YaHei',
          'sans-serif',
        ],
        code: ['consolas', 'Menlo', 'PingFang SC', 'Microsoft YaHei', 'monospace'],
      },
      fontSize: {
        base: ['var(--global-font-size)', { lineHeight: '2' }],
      },
      borderRadius: {
        anzhiyu: '8px',
        card: '12px',
        pill: '50px',
      },
      boxShadow: {
        card: 'var(--card-box-shadow)',
        'card-hover': 'var(--card-hover-box-shadow)',
        border: 'var(--anzhiyu-shadow-border)',
        main: 'var(--anzhiyu-shadow-main)',
        theme: 'var(--anzhiyu-shadow-theme)',
        nav: 'var(--anzhiyu-shadow-nav)',
      },
      maxWidth: {
        content: '1400px',
      },
      transitionTimingFunction: {
        anzhiyu: 'cubic-bezier(.6, .2, .25, 1)',
      },
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'slide-in': 'slide-in 0.6s var(--animation-in) backwards',
        'fade-in': 'fade-in 0.5s var(--animation-in) backwards',
      },
    },
  },
  plugins: [],
};

export default config;

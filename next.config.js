/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静态站点生成:输出纯静态 HTML,可直接部署到任意静态托管
  output: 'export',
  // Markdown 图片等静态资源走默认 /public
  images: {
    unoptimized: true,
  },
  // 末尾斜杠,便于静态文件直接打开
  trailingSlash: true,
  reactStrictMode: true,
};

module.exports = nextConfig;

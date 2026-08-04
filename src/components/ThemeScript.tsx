// 在 hydration 前设置主题,避免深色模式闪烁(FOUC)
// 通过内联脚本读取 localStorage 并在 <html> 上设置 data-theme
export function ThemeScript() {
  const script = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

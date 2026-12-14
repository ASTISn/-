import { bindTranslations, onLanguageChange, text } from '../assets/language.js';
bindTranslations([
  {selector: 'title', en: 'Wei Suyang — AI Short Drama Portfolio', zh: '魏苏扬 — AI 短剧作品集'},
  {selector: '.journey-skip', en: 'Skip to selected films', zh: '跳到精选短片'},
  {selector: '.homepage', attribute: 'aria-label', en: 'Wei Suyang homepage', zh: '魏苏扬 首页'},
  {selector: '.languages', attribute: 'aria-label', en: 'Language', zh: '语言'},
  {selector: '#device-story', attribute: 'aria-label', en: 'Films to About', zh: '从作品到关于'},
  {selector: '#home-loader', attribute: 'aria-label', en: 'Loading homepage', zh: '正在加载首页'},
  {selector: '.loader-error p', en: 'Unable to finish loading. Please try again.', zh: '加载未完成，请重试。'},
  {selector: '.loader-error button', en: 'Retry', zh: '重新加载'},
  {selector: 'meta[name="description"]', attribute: 'content', en: 'AI short drama portfolio by Wei Suyang: eight short dramas, including the finished films Borrowed Shadow and Ten Seconds of Truth, from script and storyboard to generation and edit.', zh: '魏苏扬的 AI 短剧作品集：八部东方题材短片，含已完成作品《借影》《十秒真相》，从剧本、分镜到生成与剪辑。'},
]);

// Preserve the current loading/error state when the language changes.
onLanguageChange(() => {
  const status = document.querySelector('#status');
  const messages = [
    ['Loading…', '正在加载…'],
    ['The graphics context was interrupted. Please refresh the page.', '图形上下文已中断，请刷新页面。'],
    ['The point cloud could not be loaded. Please refresh to try again.', '点云加载失败，请刷新重试。'],
  ];
  const message = messages.find(pair => pair.includes(status?.textContent));
  if (message) status.textContent = text(...message);
});

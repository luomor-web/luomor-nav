export const site = {
  name: '烙馍网导航',
  tagline: '实用网址导航',
  description: '收录 AI、开发、设计和效率工具，让常用网站触手可及。',
  homeUrl: '/',
  logoMark: '/assets/brand/logo-mark.svg',
  githubUrl: 'https://github.com/luomor-web/luomor-nav',
  contributeUrl: '#contribute',
};

export const engines = [
  { id: 'local', name: '站内', url: '', placeholder: '搜索工具名称或功能' },
  { id: 'baidu', name: '百度', url: 'https://www.baidu.com/s?wd=', placeholder: '百度一下' },
  { id: 'google', name: 'Google', url: 'https://www.google.com/search?q=', placeholder: '使用 Google 搜索' },
  { id: 'bing', name: 'Bing', url: 'https://cn.bing.com/search?q=', placeholder: '使用 Bing 搜索' },
  { id: 'perplexity', name: 'AI 搜索', url: 'https://www.perplexity.ai/search?q=', placeholder: '使用 AI 搜索' },
];

export const options = {
  detailsPage: true,
  lazyload: true,
};

export const footer = {
  year: new Date().getFullYear(),
  icp: '京ICP备16044936号-1',
  icpUrl: 'https://beian.miit.gov.cn/',
  police: '',
  policeUrl: '',
};

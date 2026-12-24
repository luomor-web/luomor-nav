import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = ['luomor', 'util', 'fe', 'design', 'learn', 'funny'];
const iconService = 'https://t3.gstatic.cn/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&size=256&url=';
const iconMap = {
  'fa-lightbulb-o': 'sparkles',
  'fa-wrench': 'briefcase',
  'fa-html5': 'code',
  'fa-paint-brush': 'image',
  'fa-book': 'folder',
  'fa-gamepad': 'video',
};

const imageFor = (site) => {
  if (site.logo?.startsWith('http')) return site.logo;
  if (site.logo) return `/assets/logos/${site.logo}`;
  return `${iconService}${encodeURIComponent(site.url)}`;
};

const groups = [];
for (const file of files) {
  const source = parse(readFileSync(resolve(root, `src/config/websites/${file}.yml`), 'utf8'));
  const subMenus = source.subMenu?.length ? source.subMenu : [{ title: source.title, links: source.links || [] }];
  subMenus.forEach((subMenu, index) => {
    const key = `${file}-${index}`;
    groups.push({
      id: key,
      key,
      name: subMenus.length === 1 ? source.title : `${source.title} / ${subMenu.title}`,
      slug: key,
      url: '',
      iconName: iconMap[source.icon] || 'folder',
      sites: (subMenu.links || []).map((site, siteIndex) => ({
        id: `${key}-${siteIndex}`,
        title: site.title,
        url: site.url,
        description: site.description || '',
        image: imageFor(site),
        permalink: `#site-${key}-${siteIndex}`,
      })),
    });
  });
}

const aiTools = JSON.parse(readFileSync(resolve(root, 'src/data/ai-tools.json'), 'utf8'));
const aiGroups = aiTools.map(group => ({
  id: group.slug,
  key: group.slug,
  name: group.name,
  slug: group.slug,
  url: '',
  sites: group.sites.map((site, index) => ({
    id: `${group.slug}-${index}`,
    title: site.title,
    url: site.url,
    description: site.description,
    image: `${iconService}${encodeURIComponent(site.url)}`,
    permalink: `#site-${group.slug}-${index}`,
  })),
}));

const output = [...aiGroups, ...groups].filter(group => group.sites.length);
writeFileSync(
  resolve(root, 'src/data/sites.json'),
  `${JSON.stringify(output, null, 2)}\n`,
);
console.log(`Built ${output.length} categories with ${output.reduce((total, group) => total + group.sites.length, 0)} sites`);

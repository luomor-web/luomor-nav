<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import AppHeader from './navhub/components/AppHeader.vue';
import CategorySidebar from './navhub/components/CategorySidebar.vue';
import SearchHero from './navhub/components/SearchHero.vue';
import SiteSection from './navhub/components/SiteSection.vue';
import AppFooter from './navhub/components/AppFooter.vue';
import IconBase from './navhub/components/IconBase.vue';
import SiteDetailModal from './navhub/components/SiteDetailModal.vue';
import FavoritesDrawer from './navhub/components/FavoritesDrawer.vue';
import ContributeModal from './navhub/components/ContributeModal.vue';
import { initGithubAuth } from './navhub/github.js';
import rawCategories from './data/sites.json';
import { site, engines, options, footer as footerConfig } from './data/config.js';

const categories = ref(rawCategories);
const query = ref('');
const activeCategory = ref(categories.value[0]?.key || '');
const activeSite = ref(null);
const sidebarOpen = ref(false);
const favoritesOpen = ref(false);
const contributeOpen = ref(false);
const favoriteIds = ref([]);
const showBackTop = ref(false);
const theme = ref('light');

const allSites = computed(() => categories.value.flatMap(category => category.sites.map(site => ({
  ...site,
  categoryKey: category.key,
  categoryName: category.name,
}))));
const totalTools = computed(() => allSites.value.length);
const hotSites = computed(() => allSites.value.slice(0, 5));
const filteredCategories = computed(() => {
  const term = query.value.trim().toLocaleLowerCase();
  if (!term) return categories.value;
  return categories.value.map(category => ({
    ...category,
    sites: category.sites.filter(site => `${site.title} ${site.description} ${site.url}`.toLocaleLowerCase().includes(term)),
  })).filter(category => category.sites.length);
});
const resultCount = computed(() => filteredCategories.value.reduce((total, category) => total + category.sites.length, 0));
const favoriteSites = computed(() => allSites.value.filter(site => favoriteIds.value.includes(site.id)));
const activeCategoryInfo = computed(() => categories.value.find(category => category.key === activeSite.value?.categoryKey));
const relatedSites = computed(() => {
  if (!activeSite.value) return [];
  const siblings = activeCategoryInfo.value?.sites || allSites.value;
  return siblings.filter(item => item.id !== activeSite.value.id).slice(0, 6);
});
const hasOverlay = computed(() => Boolean(activeSite.value || favoritesOpen.value || contributeOpen.value || sidebarOpen.value));
const bulletin = computed(() => `已收录 ${totalTools.value} 个实用网站，支持本地收藏和 Cmd/Ctrl+K 搜索`);
const footer = computed(() => ({ ...footerConfig, year: new Date().getFullYear() }));

try {
  const savedTheme = localStorage.getItem('navhub-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') theme.value = savedTheme;
} catch {}
const applyTheme = () => {
  const dark = theme.value === 'dark';
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101724' : '#ffffff');
};
applyTheme();
watch(theme, value => {
  applyTheme();
  try { localStorage.setItem('navhub-theme', value); } catch {}
});
watch(hasOverlay, value => { document.body.style.overflow = value ? 'hidden' : ''; });
watch(favoriteIds, value => {
  try { localStorage.setItem('luomor-nav-favorites', JSON.stringify(value)); } catch {}
}, { deep: true });

const toggleFavorite = (site) => {
  favoriteIds.value = favoriteIds.value.includes(site.id)
    ? favoriteIds.value.filter(id => id !== site.id)
    : [...favoriteIds.value, site.id];
};
const openSite = (item) => {
  activeSite.value = item;
  favoritesOpen.value = false;
  window.history.replaceState(null, '', `#site-${item.id}`);
};
const closeSite = () => {
  activeSite.value = null;
  window.history.replaceState(null, '', '#directory');
};
const openFavorites = () => {
  favoritesOpen.value = true;
  sidebarOpen.value = false;
};
const openContribute = () => {
  activeSite.value = null;
  favoritesOpen.value = false;
  contributeOpen.value = true;
  window.history.replaceState(null, '', '#contribute');
};
const closeContribute = () => {
  contributeOpen.value = false;
  window.history.replaceState(null, '', '#directory');
};
const clearSearch = () => { query.value = ''; };
const backToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
const focusSearch = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  nextTick(() => document.getElementById('navhub-search-input')?.focus());
};
const navigate = (category) => {
  activeCategory.value = category.key;
  sidebarOpen.value = false;
  query.value = '';
  nextTick(() => {
    document.getElementById(`category-${category.key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#category-${category.key}`);
  });
};
const handleSearch = ({ query: value, engine }) => {
  query.value = value;
  if (!engine || engine.id === 'local') {
    nextTick(() => document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    return;
  }
  if (value && engine.url) {
    const opened = window.open(`${engine.url}${encodeURIComponent(value)}`, '_blank', 'noopener,noreferrer');
    if (opened) opened.opener = null;
  }
};
const onGlobalKey = (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    focusSearch();
  }
  if (event.key === 'Escape') {
    activeSite.value = null;
    favoritesOpen.value = false;
    contributeOpen.value = false;
    sidebarOpen.value = false;
  }
};

let ticking = false;
const updateOnScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    showBackTop.value = window.scrollY > 600;
    if (!query.value) {
      let current = categories.value[0]?.key || '';
      for (const category of categories.value) {
        const section = document.getElementById(`category-${category.key}`);
        if (section && section.getBoundingClientRect().top <= 180) current = category.key;
      }
      activeCategory.value = current;
    }
    ticking = false;
  });
};

onMounted(() => {
  try {
    const stored = JSON.parse(localStorage.getItem('luomor-nav-favorites') || '[]');
    if (Array.isArray(stored)) favoriteIds.value = stored.filter(id => typeof id === 'string');
  } catch {}
  initGithubAuth();
  window.addEventListener('keydown', onGlobalKey);
  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();
  nextTick(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#site-')) {
      const match = allSites.value.find(item => item.id === hash.slice(6));
      if (match) activeSite.value = match;
    } else if (hash === '#contribute') {
      contributeOpen.value = true;
    } else if (hash.startsWith('#category-')) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
    }
  });
});
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKey);
  window.removeEventListener('scroll', updateOnScroll);
  document.body.style.overflow = '';
});
</script>

<template>
  <div class="navhub-app" :class="{ dark: theme === 'dark' }">
    <a href="#directory" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-nav-blue focus:px-4 focus:py-2 focus:text-white">跳转到工具列表</a>
    <AppHeader
      :site="site"
      :theme="theme"
      :sidebar-open="sidebarOpen"
      :favorites-count="favoriteSites.length"
      @toggle-theme="theme = theme === 'dark' ? 'light' : 'dark'"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
      @search="focusSearch"
      @favorites="openFavorites"
      @contribute="openContribute"
    />

    <div class="mx-auto flex max-w-[1600px]">
      <CategorySidebar
        :categories="categories"
        :active-id="activeCategory"
        :open="sidebarOpen"
        @close="sidebarOpen = false"
        @navigate="navigate"
      />

      <main class="min-w-0 flex-1">
        <SearchHero
          v-model="query"
          :site="site"
          :engines="engines"
          :total-tools="totalTools"
          :total-categories="categories.length"
          :hot-sites="hotSites"
          @search="handleSearch"
        />

        <div id="directory" class="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-10 lg:pl-0 lg:pr-8 xl:pr-10">
          <aside class="mb-8 flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-sm dark:border-blue-900/60 dark:bg-blue-950/30">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-nav-blue dark:bg-slate-900 dark:text-blue-300"><IconBase name="info" :size="17" /></span>
            <div class="min-w-0 flex-1 truncate">{{ bulletin }}</div>
          </aside>

          <div v-if="query" class="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
            <p class="text-sm text-slate-600 dark:text-slate-300">找到 <strong class="text-nav-blue">{{ resultCount }}</strong> 个与“{{ query }}”相关的工具</p>
            <button type="button" class="shrink-0 text-xs font-medium text-slate-500 hover:text-nav-blue" @click="clearSearch">清除搜索</button>
          </div>

          <div class="space-y-10">
            <SiteSection
              v-for="category in filteredCategories"
              :key="category.key"
              :category="category"
              :sites="category.sites"
              :lazyload="options.lazyload"
              :favorite-ids="favoriteIds"
              @open="openSite"
              @favorite="toggleFavorite"
            />
          </div>

          <div v-if="!filteredCategories.length" class="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/50">
            <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800"><IconBase name="search" :size="23" /></div>
            <h2 class="text-lg font-semibold">没有找到匹配的工具</h2>
            <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">试试更短的关键词，或清除搜索浏览全部工具。</p>
            <button type="button" class="mt-5 rounded-xl bg-nav-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-nav-blue-dark" @click="clearSearch">浏览全部工具</button>
          </div>
        </div>
      </main>
    </div>

    <AppFooter :site="site" :footer="footer" />
    <FavoritesDrawer :open="favoritesOpen" :sites="favoriteSites" @close="favoritesOpen = false" @open-site="openSite" @remove="toggleFavorite" />
    <SiteDetailModal
      :site="activeSite"
      :category-name="activeCategoryInfo?.name || activeSite?.categoryName"
      :related="relatedSites"
      :favorite="activeSite ? favoriteIds.includes(activeSite.id) : false"
      @close="closeSite"
      @favorite="toggleFavorite"
      @open-related="openSite"
    />
    <ContributeModal :open="contributeOpen" @close="closeContribute" />

    <Transition name="fade">
      <button v-if="showBackTop" type="button" class="fixed bottom-6 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-lg hover:text-nav-blue sm:right-8 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300" aria-label="返回顶部" @click="backToTop"><IconBase name="arrowUp" :size="19" /></button>
    </Transition>
  </div>
</template>

<style scoped>
.fade-enter-active,.fade-leave-active{transition:opacity 160ms ease}.fade-enter-from,.fade-leave-to{opacity:0}
</style>

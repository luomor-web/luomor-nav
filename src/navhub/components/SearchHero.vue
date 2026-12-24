<script setup>
import { computed, ref } from 'vue';
import IconBase from './IconBase.vue';

const props = defineProps({
  site: { type: Object, required: true },
  engines: { type: Array, default: () => [] },
  totalTools: { type: Number, default: 0 },
  totalCategories: { type: Number, default: 0 },
  hotSites: { type: Array, default: () => [] },
  modelValue: { type: String, default: '' },
});

const emit = defineEmits(['update:modelValue', 'search']);
const selectedId = ref(props.engines[0]?.id || 'local');
const selectedEngine = computed(() => props.engines.find(engine => engine.id === selectedId.value) || props.engines[0] || { id: 'local', name: '站内' });
const query = computed({
  get: () => props.modelValue,
  set: value => emit('update:modelValue', value),
});

const submit = () => {
  emit('search', { query: query.value.trim(), engine: selectedEngine.value });
};

const searchHotSite = (site) => {
  const local = props.engines.find(engine => engine.id === 'local');
  if (local) selectedId.value = local.id;
  query.value = site.title;
  emit('search', { query: site.title, engine: local || selectedEngine.value });
};
</script>

<template>
  <section class="relative overflow-hidden border-b border-slate-200/70 px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20 dark:border-slate-800">
    <div class="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div class="pointer-events-none absolute left-1/2 top-10 hidden -translate-x-1/2 items-center gap-20 opacity-30 sm:flex" aria-hidden="true">
      <span class="h-2 w-2 rounded-full bg-nav-blue" />
      <span class="h-1.5 w-1.5 rounded-full bg-nav-blue" />
      <span class="h-2 w-2 rounded-full bg-nav-blue" />
    </div>

    <div class="relative mx-auto max-w-3xl text-center">
      <div class="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-nav-blue text-white shadow-lg shadow-blue-600/20">
        <IconBase name="compass" :size="25" />
      </div>
      <h1 class="text-balance text-3xl font-bold leading-tight tracking-[-0.035em] text-slate-900 sm:text-[42px] dark:text-white">
        发现好用的 AI 工具
      </h1>
      <p class="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
        {{ props.site.description || '精心筛选实用工具，让每一次搜索都更接近答案。' }}
      </p>

      <form class="search-shadow mt-8 flex items-center rounded-2xl border border-slate-200 bg-white p-2 text-left dark:border-slate-700 dark:bg-slate-900" role="search" @submit.prevent="submit">
        <label class="sr-only" for="navhub-search-engine">搜索引擎</label>
        <select
          id="navhub-search-engine"
          v-model="selectedId"
          class="h-11 w-[92px] shrink-0 cursor-pointer rounded-xl border-0 bg-transparent px-2 text-sm font-medium text-slate-600 focus:ring-0 sm:w-28 sm:px-3 dark:text-slate-300 dark:[&>option]:bg-slate-900"
        >
          <option v-for="engine in props.engines" :key="engine.id" :value="engine.id">{{ engine.name }}</option>
        </select>
        <div class="h-6 w-px shrink-0 bg-slate-200 dark:bg-slate-700" />
        <label class="sr-only" for="navhub-search-input">搜索工具</label>
        <input
          id="navhub-search-input"
          v-model="query"
          type="search"
          class="h-11 min-w-0 flex-1 border-0 bg-transparent px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-0 sm:px-4 sm:text-[15px] dark:text-white"
          :placeholder="selectedEngine.id === 'local' ? '搜索工具名称或功能' : selectedEngine.placeholder"
          autocomplete="off"
        >
        <button type="submit" class="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-nav-blue px-3.5 text-sm font-semibold text-white transition-colors hover:bg-nav-blue-dark sm:px-5">
          <IconBase name="search" :size="18" />
          <span class="hidden sm:inline">搜索</span>
        </button>
      </form>

      <div v-if="props.hotSites.length" class="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span class="mr-1 text-slate-400">常用：</span>
        <button
          v-for="site in props.hotSites"
          :key="site.id || site.title"
          type="button"
          class="rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-slate-600 transition-colors hover:border-nav-blue hover:text-nav-blue dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300"
          @click="searchHotSite(site)"
        >{{ site.title }}</button>
      </div>

      <div class="mt-7 flex items-center justify-center gap-8 text-left">
        <div>
          <div class="text-xl font-bold text-slate-800 dark:text-slate-100">{{ props.totalTools }}</div>
          <div class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">精选工具</div>
        </div>
        <div class="h-8 w-px bg-slate-200 dark:bg-slate-700" />
        <div>
          <div class="text-xl font-bold text-slate-800 dark:text-slate-100">{{ props.totalCategories }}</div>
          <div class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">实用分类</div>
        </div>
      </div>
    </div>
  </section>
</template>

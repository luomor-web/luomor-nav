<script setup>
import IconBase from './IconBase.vue';
import SiteCard from './SiteCard.vue';

const props = defineProps({
  category: { type: Object, required: true },
  sites: { type: Array, required: true },
  lazyload: { type: Boolean, default: true },
  favoriteIds: { type: Array, default: () => [] },
});
const emit = defineEmits(['open', 'favorite']);
</script>

<template>
  <section :id="`category-${props.category.key}`" class="scroll-mt-28" :aria-labelledby="`heading-${props.category.key}`">
    <div class="mb-4 flex items-end justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-nav-soft text-nav-blue dark:bg-blue-950/60 dark:text-blue-300">
          <IconBase :name="props.category.iconName" :size="19" />
        </div>
        <div>
          <h2 :id="`heading-${props.category.key}`" class="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100">{{ props.category.name }}</h2>
          <p class="mt-0.5 text-xs text-slate-400">{{ props.category.locked ? props.category.total : props.sites.length }} 个工具</p>
        </div>
      </div>
      <a
        v-if="props.category.url && props.sites.length"
        :href="props.category.url"
        class="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-nav-soft hover:text-nav-blue dark:text-slate-400 dark:hover:bg-slate-800"
      >查看全部<IconBase name="arrowRight" :size="14" /></a>
    </div>

    <div v-if="props.category.locked" class="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
      <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-nav-soft text-nav-blue dark:bg-blue-950/60 dark:text-blue-300"><IconBase name="lock" :size="19" /></span>
      <p class="text-sm text-slate-500 dark:text-slate-400">此分类需要登录后查看</p>
      <a :href="props.category.loginUrl" class="rounded-xl bg-nav-blue px-4 py-2 text-sm font-semibold text-white hover:bg-nav-blue-dark">立即登录</a>
    </div>
    <div v-else class="grid grid-cols-2 gap-3 xl:grid-cols-3 2xl:grid-cols-4">
      <SiteCard
        v-for="site in props.sites"
        :key="site.id || site.url"
        :site="site"
        :lazyload="props.lazyload"
        :favorite="props.favoriteIds.includes(site.id)"
        @open="emit('open', $event)"
        @favorite="emit('favorite', $event)"
      />
    </div>
  </section>
</template>

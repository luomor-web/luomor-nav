<script setup>
import IconBase from './IconBase.vue';

const props = defineProps({
  categories: { type: Array, required: true },
  activeId: { type: String, default: '' },
  open: { type: Boolean, default: false },
});

defineEmits(['close', 'navigate']);

const linkClasses = (category) => [
  'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors',
  props.activeId === category.key
    ? 'bg-nav-soft font-semibold text-nav-blue dark:bg-blue-950/60 dark:text-blue-300'
    : 'text-slate-600 hover:bg-slate-100 hover:text-nav-blue dark:text-slate-300 dark:hover:bg-slate-800',
];
</script>

<template>
  <aside class="hidden w-60 shrink-0 lg:block xl:w-64">
    <div class="sticky top-[96px] py-8 pl-8 xl:pl-10">
      <div class="mb-3 flex items-center gap-2 px-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
        <IconBase name="compass" :size="17" class="text-nav-blue" />
        分类导航
      </div>
      <nav class="thin-scrollbar max-h-[calc(100vh-160px)] space-y-1 overflow-y-auto pr-2" aria-label="工具分类">
        <button
          v-for="category in props.categories"
          :key="category.key"
          type="button"
          :class="linkClasses(category)"
          @click="$emit('navigate', category)"
        >
          <IconBase :name="category.iconName" :size="18" class="shrink-0 text-slate-400 group-hover:text-nav-blue" />
          <span class="min-w-0 flex-1 truncate">{{ category.name }}</span>
          <span class="text-xs font-normal text-slate-400">{{ category.total ?? category.sites.length }}</span>
        </button>
      </nav>
      <div class="mx-3 mt-6 border-t border-slate-200 pt-5 text-xs leading-6 text-slate-500 dark:border-slate-800 dark:text-slate-400">
        持续整理实用工具，让选择更简单。
      </div>
    </div>
  </aside>

  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="props.open" class="fixed inset-0 z-50 lg:hidden">
        <button type="button" class="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" aria-label="关闭分类导航" @click="$emit('close')" />
        <aside class="absolute inset-y-0 left-0 flex w-[min(84vw,320px)] flex-col bg-white shadow-2xl dark:bg-slate-950">
          <div class="flex h-[72px] items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
            <span class="flex items-center gap-2 font-semibold"><IconBase name="compass" class="text-nav-blue" />分类导航</span>
            <button type="button" class="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="关闭" @click="$emit('close')">
              <IconBase name="close" />
            </button>
          </div>
          <nav class="flex-1 space-y-1 overflow-y-auto p-4" aria-label="移动端工具分类">
            <button
              v-for="category in props.categories"
              :key="category.key"
              type="button"
              :class="linkClasses(category)"
              @click="$emit('navigate', category)"
            >
              <IconBase :name="category.iconName" :size="18" />
              <span class="min-w-0 flex-1 truncate">{{ category.name }}</span>
              <span class="text-xs font-normal text-slate-400">{{ category.total ?? category.sites.length }}</span>
            </button>
          </nav>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 180ms ease;
}
.drawer-enter-active aside,
.drawer-leave-active aside {
  transition: transform 180ms ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from aside,
.drawer-leave-to aside {
  transform: translateX(-100%);
}
</style>

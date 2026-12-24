<script setup>
import IconBase from './IconBase.vue';
import AccountMenu from './AccountMenu.vue';

const props = defineProps({
  site: { type: Object, required: true },
  theme: { type: String, required: true },
  sidebarOpen: { type: Boolean, default: false },
  favoritesCount: { type: Number, default: 0 },
});

defineEmits(['toggle-theme', 'toggle-sidebar', 'search', 'favorites', 'contribute']);
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
    <div class="mx-auto flex h-[72px] max-w-[1600px] items-center gap-3 px-4 sm:px-6 lg:px-8">
      <button
        type="button"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
        :aria-label="props.sidebarOpen ? '关闭分类导航' : '打开分类导航'"
        :aria-expanded="props.sidebarOpen"
        @click="$emit('toggle-sidebar')"
      >
        <IconBase :name="props.sidebarOpen ? 'close' : 'menu'" />
      </button>

      <a :href="props.site.homeUrl" class="flex min-w-0 items-center gap-3" aria-label="返回首页">
        <img :src="props.site.logoMark" alt="" class="h-10 w-10 shrink-0 rounded-[14px]">
        <span class="min-w-0">
          <span class="block truncate text-[17px] font-bold tracking-tight"><span class="sm:hidden">NavHub</span><span class="hidden sm:inline">{{ props.site.name }}</span></span>
          <span class="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">{{ props.site.tagline || 'AI 工具导航' }}</span>
        </span>
      </a>

      <nav class="ml-6 hidden items-center gap-1 lg:flex" aria-label="主导航">
        <a :href="props.site.homeUrl" class="rounded-lg px-3 py-2 text-sm font-medium text-nav-blue">首页</a>
        <a href="#directory" class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-nav-blue dark:text-slate-300 dark:hover:bg-slate-800">工具导航</a>
        <button v-if="props.site.contributeUrl" type="button" class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-nav-blue dark:text-slate-300 dark:hover:bg-slate-800" @click="$emit('contribute')">提交收录</button>
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button type="button" class="hidden h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-xs text-slate-400 hover:border-nav-blue hover:text-nav-blue xl:flex dark:border-slate-700" aria-label="全局搜索，快捷键 Command 或 Control 加 K" @click="$emit('search')">⌘ K</button>
        <button type="button" class="flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-amber-500 dark:text-slate-400 dark:hover:bg-slate-800" aria-label="打开收藏夹" @click="$emit('favorites')">
          <IconBase name="star" :size="17" :class="{ 'fill-current': props.favoritesCount > 0 }" />
          <span class="hidden sm:inline">收藏</span>
          <span v-if="props.favoritesCount" class="text-xs text-amber-500">{{ props.favoritesCount }}</span>
        </button>
        <a
          v-if="props.site.githubUrl"
          :href="props.site.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-nav-blue sm:flex dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label="在 GitHub 查看 NavHub"
        >
          <IconBase name="github" :size="19" />
        </a>
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-nav-blue dark:text-slate-400 dark:hover:bg-slate-800"
          :aria-label="props.theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'"
          @click="$emit('toggle-theme')"
        >
          <IconBase :name="props.theme === 'dark' ? 'sun' : 'moon'" :size="19" />
        </button>
        <div class="mx-1 hidden h-6 w-px bg-slate-200 sm:block dark:bg-slate-700" />
        <AccountMenu />
      </div>
    </div>
  </header>
</template>

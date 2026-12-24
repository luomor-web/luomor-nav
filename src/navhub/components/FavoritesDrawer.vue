<script setup>
import IconBase from './IconBase.vue';

const props = defineProps({
  open: { type: Boolean, default: false },
  sites: { type: Array, default: () => [] },
});
const emit = defineEmits(['close', 'open-site', 'remove']);
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="props.open" class="fixed inset-0 z-50">
        <button type="button" class="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" aria-label="关闭收藏夹" @click="emit('close')" />
        <aside class="absolute inset-y-0 right-0 flex w-[min(90vw,380px)] flex-col bg-white shadow-2xl dark:bg-slate-950">
          <div class="flex h-[72px] items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
            <span class="flex items-center gap-2 font-semibold"><IconBase name="star" class="text-amber-500" />我的收藏 <span class="text-sm font-normal text-slate-400">{{ props.sites.length }}</span></span>
            <button type="button" class="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="关闭" @click="emit('close')"><IconBase name="close" /></button>
          </div>
          <div v-if="props.sites.length" class="flex-1 space-y-2 overflow-y-auto p-4">
            <article v-for="site in props.sites" :key="site.id" class="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <button type="button" class="min-w-0 flex-1 text-left" @click="emit('open-site', site)">
                <h3 class="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{{ site.title }}</h3>
                <p class="mt-1 line-clamp-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{{ site.description }}</p>
              </button>
              <button type="button" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/40" :aria-label="`取消收藏${site.title}`" @click="emit('remove', site)"><IconBase name="close" :size="15" /></button>
            </article>
          </div>
          <div v-else class="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 dark:bg-amber-950/30"><IconBase name="star" :size="24" /></span>
            <h2 class="mt-4 font-semibold">还没有收藏网站</h2>
            <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">点击网址卡片右上角的星标，将常用网站保存在当前浏览器中。</p>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active,.drawer-leave-active{transition:opacity 180ms ease}.drawer-enter-active aside,.drawer-leave-active aside{transition:transform 180ms ease}.drawer-enter-from,.drawer-leave-to{opacity:0}.drawer-enter-from aside,.drawer-leave-to aside{transform:translateX(100%)}
</style>

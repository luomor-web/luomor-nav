<script setup>
import { nextTick, ref, watch } from 'vue';
import IconBase from './IconBase.vue';
import SiteCard from './SiteCard.vue';

const props = defineProps({
  site: { type: Object, default: null },
  categoryName: { type: String, default: '' },
  related: { type: Array, default: () => [] },
  favorite: { type: Boolean, default: false },
});
const emit = defineEmits(['close', 'favorite', 'open-related']);
const showQr = ref(false);
const imageFailed = ref(false);
const closeButton = ref(null);
const onImageError = () => {
  window.setTimeout(() => { imageFailed.value = true; }, 0);
};

watch(() => props.site?.id, async () => {
  showQr.value = false;
  imageFailed.value = false;
  await nextTick();
  closeButton.value?.focus();
});
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="props.site" class="fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" :aria-label="props.site.title" @click.self="emit('close')">
        <button ref="closeButton" type="button" class="fixed right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-600 shadow-lg hover:text-nav-blue dark:bg-slate-900 dark:text-slate-300" aria-label="关闭详情" @click="emit('close')">
          <IconBase name="close" />
        </button>
        <div class="relative mx-auto my-4 max-w-5xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:my-8 sm:p-8 dark:border-slate-700 dark:bg-slate-900">
          <div class="sm:flex sm:items-start sm:gap-7">
            <div class="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <img v-if="props.site.image && !imageFailed" :src="props.site.image" :alt="`${props.site.title} 图标`" class="h-full w-full object-contain" @error="onImageError">
              <span v-else class="text-3xl font-bold text-slate-400">{{ props.site.title.slice(0, 1) }}</span>
            </div>
            <div class="mt-5 min-w-0 flex-1 sm:mt-0">
              <span v-if="props.categoryName" class="inline-flex rounded-lg bg-nav-soft px-2.5 py-1 text-xs font-medium text-nav-blue dark:bg-blue-950/60 dark:text-blue-300">{{ props.categoryName }}</span>
              <h1 class="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">{{ props.site.title }}</h1>
              <p class="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">{{ props.site.description }}</p>
              <div class="mt-6 flex flex-wrap gap-3">
                <a :href="props.site.url" target="_blank" rel="noopener noreferrer" class="inline-flex h-11 items-center gap-2 rounded-xl bg-nav-blue px-5 text-sm font-semibold text-white hover:bg-nav-blue-dark">访问网站<IconBase name="external" :size="16" /></a>
                <button type="button" class="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-600 hover:border-nav-blue hover:text-nav-blue dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300" :aria-expanded="showQr" @click="showQr = !showQr"><IconBase name="qrCode" :size="17" />手机查看</button>
                <button type="button" class="inline-flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800" :class="props.favorite ? 'text-amber-500' : 'text-slate-500 dark:text-slate-400'" :aria-label="props.favorite ? '取消收藏' : '收藏网站'" @click="emit('favorite', props.site)">
                  <IconBase name="star" :size="18" :class="{ 'fill-current': props.favorite }" />{{ props.favorite ? '已收藏' : '收藏' }}
                </button>
              </div>
              <div v-if="showQr" class="mt-6 inline-flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                <img :src="`https://api.qrserver.com/v1/create-qr-code/?size=150x150&margin=10&data=${encodeURIComponent(props.site.url)}`" :alt="`${props.site.title}二维码`" class="h-36 w-36 rounded-lg bg-white object-contain" loading="lazy">
                <span class="mt-2 text-xs text-slate-500 dark:text-slate-400">使用手机扫码访问</span>
              </div>
            </div>
          </div>

          <section v-if="props.related.length" class="mt-8 border-t border-slate-200 pt-7 dark:border-slate-800" aria-labelledby="modal-related-title">
            <h2 id="modal-related-title" class="mb-4 flex items-center gap-2 text-lg font-bold"><IconBase name="compass" :size="19" class="text-nav-blue" />相关导航</h2>
            <div class="grid grid-cols-2 gap-3 md:grid-cols-3">
              <SiteCard v-for="item in props.related" :key="item.id" :site="item" :favoriteable="false" @open="emit('open-related', $event)" />
            </div>
          </section>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,.modal-leave-active{transition:opacity 160ms ease}.modal-enter-from,.modal-leave-to{opacity:0}
</style>

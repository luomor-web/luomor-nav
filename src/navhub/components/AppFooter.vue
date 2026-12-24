<script setup>
import IconBase from './IconBase.vue';

const props = defineProps({
  site: { type: Object, required: true },
  footer: { type: Object, default: () => ({}) },
});
</script>

<template>
  <footer class="border-t border-slate-200 bg-white px-4 py-8 sm:px-6 dark:border-slate-800 dark:bg-slate-950">
    <div class="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
      <div class="text-xs leading-6 text-slate-500 dark:text-slate-400">
        <p>Copyright © {{ props.footer.year }} {{ props.site.name }}</p>
        <p class="flex flex-wrap items-center justify-center gap-x-2 md:justify-start">
          <span>Design by <a href="https://github.com/zhangchunsheng/NavHub" target="_blank" rel="noopener noreferrer" class="font-semibold text-slate-700 hover:text-nav-blue dark:text-slate-200">NavHub</a></span>
          <span>Modify by <a :href="props.site.githubUrl" target="_blank" rel="noopener noreferrer" class="font-semibold text-slate-700 hover:text-nav-blue dark:text-slate-200">Peter</a></span>
        </p>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
        <a v-if="props.footer.icpUrl" :href="props.footer.icpUrl" target="_blank" rel="noopener noreferrer" class="hover:text-nav-blue">{{ props.footer.icp }}</a>
        <a v-if="props.footer.policeUrl" :href="props.footer.policeUrl" target="_blank" rel="noopener noreferrer" class="hover:text-nav-blue">{{ props.footer.police }}</a>
        <a v-if="props.site.contributeUrl" :href="props.site.contributeUrl" class="inline-flex items-center gap-1.5 hover:text-nav-blue"><IconBase name="plus" :size="14" />提交收录</a>
        <a v-if="props.site.githubUrl" :href="props.site.githubUrl" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-nav-blue"><IconBase name="github" :size="15" />GitHub</a>
      </div>
    </div>
  </footer>
</template>

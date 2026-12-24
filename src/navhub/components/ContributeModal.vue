<script setup>
import { reactive, ref } from 'vue';
import IconBase from './IconBase.vue';
import { useGithubAuth } from '../github.js';

const props = defineProps({
  open: { type: Boolean, default: false },
});
const emit = defineEmits(['close']);
const { token, login, createWebsite } = useGithubAuth();
const form = reactive({ title: '', url: '', description: '' });
const submitting = ref(false);
const success = ref(false);
const error = ref('');

const submit = async () => {
  error.value = '';
  if (!form.title.trim() || !form.url.trim()) {
    error.value = '请填写网站名称和链接';
    return;
  }
  try {
    const url = new URL(form.url);
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error('链接仅支持 http 或 https');
  } catch {
    error.value = '请输入完整有效的网站链接';
    return;
  }
  submitting.value = true;
  try {
    await createWebsite({
      title: form.title.trim(),
      url: form.url.trim(),
      description: form.description.trim(),
    });
    success.value = true;
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : '提交失败，请稍后重试';
  } finally {
    submitting.value = false;
  }
};
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="props.open" class="fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="提交收录" @click.self="emit('close')">
        <div class="relative mx-auto my-[8vh] max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
          <button type="button" class="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="关闭" @click="emit('close')"><IconBase name="close" :size="18" /></button>
          <div class="mb-5 flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-nav-soft text-nav-blue dark:bg-blue-950/60"><IconBase name="plus" /></span>
            <div><h2 class="text-lg font-bold">推荐实用网站</h2><p class="mt-0.5 text-xs text-slate-500">通过 GitHub 提交新的导航链接</p></div>
          </div>

          <div v-if="success" class="py-8 text-center">
            <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-950/40"><IconBase name="check" :size="24" /></span>
            <h3 class="mt-4 text-lg font-semibold">提交成功</h3>
            <p class="mt-2 text-sm text-slate-500">感谢推荐，后续会继续整理。</p>
            <button type="button" class="mt-5 rounded-xl bg-nav-blue px-5 py-2.5 text-sm font-semibold text-white" @click="emit('close')">完成</button>
          </div>

          <div v-else-if="!token" class="py-4 text-center">
            <IconBase name="github" :size="34" class="mx-auto text-slate-700 dark:text-slate-200" />
            <h3 class="mt-4 font-semibold">使用 GitHub 登录后提交</h3>
            <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">登录仅用于验证投稿来源。浏览、搜索和本地收藏无需登录。</p>
            <button type="button" class="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900" @click="login"><IconBase name="github" :size="17" />使用 GitHub 登录</button>
          </div>

          <form v-else class="space-y-4" @submit.prevent="submit">
            <div><label for="contribute-title" class="mb-1.5 block text-sm font-medium">网站名称 <span class="text-red-500">*</span></label><input id="contribute-title" v-model="form.title" type="text" maxlength="60" class="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-nav-blue focus:ring-2 focus:ring-nav-soft dark:border-slate-700 dark:bg-slate-950" placeholder="例如：NavHub"></div>
            <div><label for="contribute-url" class="mb-1.5 block text-sm font-medium">网站链接 <span class="text-red-500">*</span></label><input id="contribute-url" v-model="form.url" type="url" class="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-nav-blue focus:ring-2 focus:ring-nav-soft dark:border-slate-700 dark:bg-slate-950" placeholder="https://example.com/"></div>
            <div><label for="contribute-description" class="mb-1.5 block text-sm font-medium">网站简介</label><textarea id="contribute-description" v-model="form.description" rows="3" maxlength="200" class="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm outline-none focus:border-nav-blue focus:ring-2 focus:ring-nav-soft dark:border-slate-700 dark:bg-slate-950" placeholder="简要说明这个网站能做什么"></textarea></div>
            <p v-if="error" class="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-300">{{ error }}</p>
            <button type="submit" :disabled="submitting" class="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-nav-blue text-sm font-semibold text-white hover:bg-nav-blue-dark disabled:cursor-wait disabled:opacity-60">{{ submitting ? '正在提交…' : '提交网站' }}</button>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,.modal-leave-active{transition:opacity 160ms ease}.modal-enter-from,.modal-leave-to{opacity:0}
</style>

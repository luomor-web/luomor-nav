<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import IconBase from './IconBase.vue';
import { useGithubAuth } from '../github.js';

const { profile, loading, error, login, logout, initGithubAuth } = useGithubAuth();
const open = ref(false);
const close = () => { open.value = false; };
const onDocumentClick = (event) => {
  if (open.value && !event.target.closest('.navhub-user-menu')) close();
};
const onEscape = (event) => {
  if (event.key === 'Escape') close();
};

onMounted(() => {
  initGithubAuth();
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onEscape);
});
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick);
  document.removeEventListener('keydown', onEscape);
});
</script>

<template>
  <div class="navhub-user-menu relative flex items-center gap-2">
    <button
      v-if="!profile"
      type="button"
      class="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-nav-blue hover:text-nav-blue sm:px-4 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      :disabled="loading"
      @click="login"
    >
      <IconBase name="github" :size="17" />
      <span v-if="loading">连接中…</span>
      <template v-else>
        <span class="hidden sm:inline">GitHub 登录</span>
        <span class="sm:hidden">登录</span>
      </template>
    </button>

    <template v-else>
      <button
        type="button"
        class="flex h-11 items-center gap-2 rounded-xl px-1.5 text-left hover:bg-slate-100 sm:px-2 dark:hover:bg-slate-800"
        :aria-expanded="open"
        aria-haspopup="menu"
        aria-label="打开 GitHub 账号菜单"
        @click.stop="open = !open"
      >
        <img :src="profile.avatar_url" :alt="`${profile.login}的头像`" class="h-8 w-8 rounded-full border border-slate-200 object-cover dark:border-slate-700">
        <span class="hidden max-w-28 truncate text-sm font-medium sm:block">{{ profile.name || profile.login }}</span>
        <IconBase name="chevronDown" :size="14" class="hidden text-slate-400 sm:block" />
      </button>
      <Transition name="fade">
        <div v-if="open" role="menu" class="absolute right-0 top-[calc(100%+8px)] z-50 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
          <div class="border-b border-slate-100 px-3 py-2.5 dark:border-slate-800">
            <p class="truncate text-sm font-semibold">{{ profile.name || profile.login }}</p>
            <p class="mt-0.5 truncate text-xs text-slate-500">@{{ profile.login }}</p>
          </div>
          <a :href="profile.html_url" target="_blank" rel="noopener noreferrer" role="menuitem" class="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
            <IconBase name="github" :size="17" />GitHub 主页
          </a>
          <button type="button" role="menuitem" class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30" @click="logout">
            <IconBase name="logout" :size="17" />退出登录
          </button>
        </div>
      </Transition>
    </template>
    <span v-if="error" class="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl bg-red-50 p-3 text-xs leading-5 text-red-600 shadow-lg dark:bg-red-950 dark:text-red-300">{{ error }}</span>
  </div>
</template>

<style scoped>
.fade-enter-active,.fade-leave-active{transition:opacity 150ms ease,transform 150ms ease}.fade-enter-from,.fade-leave-to{opacity:0;transform:translateY(-4px)}
</style>

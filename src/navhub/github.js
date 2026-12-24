import { ref } from 'vue';

const API_BASE = 'https://api.luomor.com';
const STORAGE_KEY = 'nav-access-token';
const token = ref(localStorage.getItem(STORAGE_KEY) || '');
const profile = ref(null);
const loading = ref(false);
const error = ref('');
let initialized = false;

export const goAuthorize = () => {
  window.location.href = `${API_BASE}/github/authorize?type=nav`;
};

export const logout = () => {
  token.value = '';
  profile.value = null;
  localStorage.removeItem(STORAGE_KEY);
};

const fetchProfile = async () => {
  if (!token.value) return;
  const response = await fetch('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${token.value}` },
  });
  if (response.status === 401) {
    logout();
    throw new Error('GitHub 登录已过期，请重新登录');
  }
  if (!response.ok) throw new Error('暂时无法读取 GitHub 账号信息');
  profile.value = await response.json();
};

export const initGithubAuth = async () => {
  if (initialized) return;
  initialized = true;
  loading.value = true;
  error.value = '';
  try {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (code) {
      const response = await fetch(`${API_BASE}/github/access-token?code=${encodeURIComponent(code)}&type=nav`);
      if (!response.ok) throw new Error('GitHub 登录失败，请稍后重试');
      const data = await response.json();
      if (!data.access_token) throw new Error('GitHub 登录失败，请重新授权');
      token.value = data.access_token;
      localStorage.setItem(STORAGE_KEY, token.value);
      window.history.replaceState(null, document.title, `${window.location.pathname}#contribute`);
    }
    if (token.value) await fetchProfile();
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : 'GitHub 登录失败';
  } finally {
    loading.value = false;
  }
};

export const createWebsite = async ({ title, url, description }) => {
  if (!token.value) throw new Error('请先使用 GitHub 登录');
  const response = await fetch(`${API_BASE}/github/website`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'auth-token': token.value,
    },
    body: JSON.stringify({
      content: `- 标题: ${title}\n- 链接: ${url}\n- 描述: ${description || '空'}`,
      title,
      type: 'nav',
    }),
  });
  if (!response.ok) throw new Error('提交失败，请稍后重试');
  const result = await response.json();
  if (result.error) throw new Error(result.error);
  return result;
};

export const useGithubAuth = () => ({
  token,
  profile,
  loading,
  error,
  login: goAuthorize,
  logout,
  initGithubAuth,
  createWebsite,
});

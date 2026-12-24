# 烙馍网导航（luomor-nav）

一个不依赖 WordPress、PHP 或后端应用的独立网址导航站点。使用 Vue 3、Vite 和 Tailwind CSS 构建，界面与 NavHub 保持一致。

## 功能

- 39 个分类、218 个网站，使用本地静态 JSON 渲染。
- 分类侧栏、移动端抽屉、明暗主题和响应式双列卡片。
- 站内即时搜索，以及百度、Google、Bing、Perplexity 外部搜索。
- `Cmd + K`（macOS）或 `Ctrl + K`（Windows / Linux）聚焦搜索框。
- 网址详情弹层、官网直达、二维码和相关网站。
- 基于 URL Hash 的详情和分类链接，可直接分享。
- 浏览器本地收藏，无需注册或登录。
- 可选 GitHub OAuth 登录，登录后可提交新网站。
- GitHub Actions 自动构建并部署静态文件。

## 环境要求

- Node.js 22.12 或更高版本。
- pnpm 9.15.9 或兼容版本。

## 开发与构建

```bash
# 安装依赖
npx pnpm@9.15.9 install

# 启动开发服务器，默认 http://127.0.0.1:3000/
npx pnpm@9.15.9 dev

# 生成生产文件，输出到 dist/
npx pnpm@9.15.9 build

# 预览生产构建
npx pnpm@9.15.9 preview

# 仅重新生成静态网址数据
npx pnpm@9.15.9 content
```

如果本机已安装 pnpm，可以直接将上述命令中的 `npx pnpm@9.15.9` 换成 `pnpm`。

## 内容维护

原始网址分类位于：

```text
src/config/websites/*.yml
```

AI 工具数据快照位于：

```text
src/data/ai-tools.json
```

执行 `pnpm content` 或 `pnpm build` 时，`scripts/build-content.mjs` 会统一生成：

```text
src/data/sites.json
```

该 JSON 已提交到仓库，运行时不需要 YAML 解析器、父目录文件、WordPress 或任何后端接口。修改 YAML 或 AI 数据后，请重新生成并提交 `src/data/sites.json`。

本地 Logo 位于 `public/assets/logos/`，品牌标志位于 `public/assets/brand/`。未提供 Logo 的网站使用远程 favicon 服务。

## 本地收藏与主题

收藏和主题只保存在当前浏览器：

- 收藏：`luomor-nav-favorites`
- 明暗主题：`navhub-theme`

清除浏览器站点数据会同时清除收藏和主题偏好。收藏不会自动同步到其他设备。

## 可选 GitHub 登录与投稿

浏览、搜索、详情、二维码和本地收藏均不需要登录，也不依赖 GitHub API。

只有在用户主动点击 GitHub 登录或提交收录时，才会使用原项目的 OAuth 服务：

```text
https://api.luomor.com
```

OAuth 回调中的 `code` 会用于换取访问令牌，再读取公开的 GitHub 用户资料。令牌仅保存在浏览器的 `nav-access-token` 中，不写入源码、JSON 或 Git 提交。GitHub 登录并非核心功能的必要条件。

## 链接形式

```text
#category-ai-chat       AI 聊天助手分类
#site-ai-chat-0         ChatGPT 详情
#contribute             投稿弹层
#directory              全部网址
```

## 部署

`pnpm build` 生成完全静态的 `dist/` 目录，可部署到 GitHub Pages、Nginx、对象存储或任何静态托管服务。

`.github/workflows/deploy.yml` 使用 Node.js 22 和 pnpm 9，在推送 `main` 分支后自动构建并部署。

## 主要目录

```text
src/app.vue                 页面状态与整体布局
src/navhub/components/      头部、搜索、卡片、详情和弹层组件
src/navhub/github.js        可选 GitHub OAuth 与投稿
src/data/config.js          站点名称、搜索引擎和页脚配置
src/data/sites.json         构建后的静态内容
src/styles/app.css          Tailwind 与全局样式
scripts/build-content.mjs   内容构建脚本
```

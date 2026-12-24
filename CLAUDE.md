# CLAUDE.md

本文件用于指导 Claude Code（claude.ai/code）在此代码仓库中工作。

## 项目概述

这是不依赖 WordPress 的独立 NavHub 版本。使用 Vue 3、Vite 和 Tailwind CSS，所有核心浏览功能由静态 JSON、浏览器状态和可选 GitHub OAuth 驱动，不需要 PHP 或自建后端。

## 常用命令

```bash
npx pnpm@9.15.9 install
npx pnpm@9.15.9 dev
npx pnpm@9.15.9 build
npx pnpm@9.15.9 preview
npx pnpm@9.15.9 content
```

要求 Node.js 22.12+ 和 pnpm 9。生产文件输出到 `dist/`。

## 架构

- `src/app.vue`：搜索、分类、主题、收藏和弹层状态。
- `src/navhub/components/`：可复用展示组件。
- `src/navhub/github.js`：可选 OAuth、公开用户资料和投稿，核心浏览不依赖它。
- `scripts/build-content.mjs`：将原 YAML 与 AI 数据构建为 `src/data/sites.json`。
- `src/data/config.js`：站点、搜索引擎和页脚配置。
- `src/styles/app.css`：Tailwind 与主题样式。

`src/data/sites.json` 必须随源码提交。内容修改后运行 `pnpm content`，不要要求部署环境读取父目录文件。

收藏键为 `luomor-nav-favorites`，主题键为 `navhub-theme`，OAuth 键为 `nav-access-token`。不要把访问令牌、Cookie 或私有配置写入源码或提交。

修改后执行 `pnpm build`，并在浏览器验证搜索、详情、收藏、账号入口、暗色模式和移动抽屉。GitHub Actions 使用 Node 22 / pnpm 9。

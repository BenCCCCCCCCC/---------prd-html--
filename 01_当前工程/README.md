# 当前工程

PRD v0.6 · 原型 v0.3.3 · 2026-11-26

[需求文档](docs/PRD_v0.6.md) · [设计来源](docs/SOURCES_v0.6.md) · [本轮交接](docs/HANDOFF.md) · [已构建网页](../02_交付文件/v0.3.3/阅读说明.md)

## 源码预览

在本目录使用 Node.js 24 和 pnpm 11。

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

首页是完整 PRD，`/#/demo` 打开交互原型，`/#/overview` 打开项目概览。构建使用 `pnpm build`，随后可运行 `node scripts/serve-dist.mjs`。

## 验证

功能测试使用 Playwright Chromium。视觉对照使用本机 Google Chrome，当前截图环境为 Windows / Chrome 158。

```powershell
pnpm exec playwright install chromium
pnpm quality
```

[上一版交付](../02_交付文件/v0.3.2/)保留旧版文档、构建与自审。[历史工程说明](https://github.com/BenCCCCCCCCC/---------prd-html--/blob/97ee78f92552a3c9ce3bd4b7ffb9d648d037026b/01_当前工程/README.md)记录此前各批次的运行方式。

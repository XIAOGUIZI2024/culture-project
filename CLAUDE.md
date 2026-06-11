# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

岭南非遗文化视频网站 — 中英双语视频分享平台，展示岭南非遗文化内容，集成 DeepSeek AI 问答助手。面向约 100 用户，追求简单实现、快速上线。

## 常用命令

```bash
npm run dev          # 启动开发服务器
npm run build        # 生产构建
npm run start        # 启动生产服务器
npm run lint         # ESLint 检查
npm run db:migrate   # 运行 Prisma 迁移（创建/更新数据库）
npm run db:seed      # 填充种子数据（5 分类、10 视频、3 评论）
npm run db:reset     # 重置数据库（需二次确认）
```

`npm install` 后 `postinstall` 会自动生成 Prisma Client。修改 schema 后需执行 `npm run db:migrate`。

## 架构

### Next.js 16 + App Router

**这是 Next.js 16，不是 14/15。** API 和约定可能与训练数据不同，不确定时查阅 `node_modules/next/dist/docs/`。

- 根 `src/app/page.tsx` 将 `/` 重定向到 `/zh`
- 国际化页面位于 `src/app/[locale]/`（首页、视频详情、AI 助手）
- 管理后台位于 `src/app/admin/` — **独立于 locale 路径之外**，使用中文
- API 路由位于 `src/app/api/` — 不带 locale 前缀
- 根 layout (`src/app/layout.tsx`) 包含 `<html>` 和 `<body>` 标签（Next.js 16 强制要求）
- locale layout (`src/app/[locale]/layout.tsx`) 只提供 `NextIntlClientProvider`
- admin layout (`src/app/admin/layout.tsx`) 单独提供 `NextIntlClientProvider`（locale='zh'）

### 国际化 (next-intl v4)

- 语言：`zh`（默认）和 `en`，前缀模式：`always`（URL 始终包含 `/zh/` 或 `/en/`）
- 路由配置：`src/i18n/routing.ts`
- 消息文件：`messages/zh.json`、`messages/en.json`（ICU 格式，相同 key 结构）
- 导航工具从 `src/i18n/navigation.ts` 导出（`Link`、`redirect`、`usePathname`、`useRouter`）
- 组件使用 `useTranslations('section')` + `useLocale()`
- 双语数据库字段（如 `titleZh`/`titleEn`）在渲染时解析：`locale === 'zh' ? obj.titleZh : obj.titleEn`
- 中间件 (`src/middleware.ts`) 处理 locale 检测，**matcher 排除了 `/api` 和 `/admin`**

### 数据库 (Prisma v7 + SQLite + libsql adapter)

- Schema：`prisma/schema.prisma` — 模型：`Category`、`Video`、`Comment`、`Like`
- Generator 使用 `prisma-client-js`（不是 `prisma-client`，后者需要 adapter 且导出方式不同）
- **Prisma v7 必须使用驱动适配器**：项目使用 `@prisma/adapter-libsql` + `@libsql/client`
- 数据库客户端：`src/lib/prisma.ts` — 通过 `PrismaLibSql` adapter 初始化，使用绝对路径（`path.resolve`）避免路径解析问题
- 数据库文件位于项目根目录 `dev.db`（`DATABASE_URL="file:./dev.db"`）
- 种子脚本：`prisma/seed.ts` — 同样使用 `PrismaLibSql` adapter + 绝对路径
- 双语字段使用 `Zh`/`En` 后缀模式
- `Like` 模型使用 IP 匿名识别，`@@unique([videoId, ip])`

### 认证（仅管理员）

- 基于 `jose` 库的 JWT 认证（HS256，24 小时有效期）
- **注意**：`jose` 库没有默认导出，必须使用命名导入：`import { SignJWT, jwtVerify } from 'jose'`
- `src/lib/auth.ts` — `signAdminToken`、`verifyAdminToken`、`verifyCredentials`
- `src/lib/admin-middleware.ts` — `verifyAdmin(request)` 从 httpOnly cookie 提取 `admin_token`
- 凭据来自环境变量：`ADMIN_USERNAME`、`ADMIN_PASSWORD`
- 受管理员保护的 API：video PUT/DELETE、comment DELETE、stats GET

### API 路由

| 路由 | 方法 | 认证 | 说明 |
|---|---|---|---|
| `/api/admin/login` | POST | — | 返回 JWT httpOnly cookie |
| `/api/admin/logout` | POST | — | 清除 cookie |
| `/api/admin/stats` | GET | 管理员 | 后台统计 |
| `/api/ai/chat` | POST | — | 代理 DeepSeek API；无 API key 时返回静态提示 |
| `/api/categories` | GET | — | 含已发布视频数 |
| `/api/comments` | GET/POST/DELETE | DELETE=管理员 | 分页，可按 videoId 过滤 |
| `/api/likes` | GET/POST | — | IP 点赞/取消 |
| `/api/videos` | GET | — | 按分类/状态/搜索过滤，排序，分页 |
| `/api/videos/[id]` | GET/PUT/DELETE | PUT/DELETE=管理员 | GET 自动增加浏览数 |

### 设计系统

中国风暗色主题，配色 token 在 `src/app/globals.css` 中定义：

- **颜色**：`ink` (#1A1A2E)、`night` (#16213E)、`gold` (#C9A96E)、`paper` (#E8D5B7)、`vermilion` (#B8432F)、`rice` (#F5F0E8)
- **字体**：`--font-display`（Noto Serif SC / Playfair Display）、`--font-body`（Noto Sans SC / Inter）
- **签名元素**：`.gold-line` — 渐变分隔线
- **Tailwind CSS v4** 使用 `@theme inline` 语法和 `@import "tailwindcss"` 模式

### 组件结构

`src/components/` 下所有组件均为客户端组件（`'use client'`），按领域组织：
- `admin/` — AdminDashboard、AdminLoginPage
- `ai/` — AIAssistantPage
- `home/` — HeroSection、CategoriesSection、FeaturedSection、LatestSection、AIEntrySection
- `layout/` — Navigation、Footer
- `ui/` — VideoCard
- `video/` — VideoInfo、CommentsSection

## 已知问题 / 未完成功能

- 根页面重定向 `src/app/page.tsx` 硬编码 `localhost:3000` — 生产环境会出错
- 管理员视频上传弹窗仅有 UI，未接入实际文件上传逻辑
- 管理员评论管理标签页为占位符
- 视频详情页有硬编码的 "相关视频" 文本（未使用 i18n）
- AI 助手使用 `dangerouslySetInnerHTML` 渲染回复（存在 XSS 风险）
- 所有 API 路由无速率限制或 CSRF 保护
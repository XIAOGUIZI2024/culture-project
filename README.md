# 岭南遗韵 — 非遗文化视频网站

展示岭南非物质文化遗产的视频分享平台，支持中英文双语切换，集成 AI 问答助手。

## 功能特性

- 🎬 非遗文化视频浏览与播放
- 🌐 中英文双语切换（next-intl）
- 🤖 AI 问答助手（DeepSeek）
- 👍 视频点赞与评论
- 🔐 管理员后台（视频管理、数据统计）
- 🎨 中国风暗色主题设计

## 技术栈

| 层级 | 技术 |
|---|---|
| 全栈框架 | Next.js 16 + App Router |
| 前端语言 | TypeScript |
| 前端 UI | Tailwind CSS v4 |
| 数据库 | SQLite |
| ORM | Prisma v7 |
| 国际化 | next-intl v4 |
| AI | DeepSeek API |
| 认证 | jose (JWT) |

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env` 文件并修改必要配置：

```env
# 数据库
DATABASE_URL="file:./dev.db"

# 管理员凭据
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="your-password"

# JWT 密钥
JWT_SECRET="your-jwt-secret"

# DeepSeek AI（不配置则 AI 助手显示配置中提示）
DEEPSEEK_API_KEY="your-deepseek-api-key"
DEEPSEEK_API_URL="https://api.deepseek.com/v1/chat/completions"
```

### 3. 初始化数据库

```bash
npm run db:migrate   # 创建数据库表结构
npm run db:seed      # 填充示例数据
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看网站。

## 项目结构

```
src/
├── app/
│   ├── [locale]/        # 国际化页面（首页、视频详情、AI 助手）
│   ├── admin/           # 管理后台（独立于国际化路径）
│   ├── api/             # API 路由
│   ├── layout.tsx       # 根布局（<html>/<body>）
│   └── page.tsx         # 根页面（重定向到 /zh）
├── components/          # 组件（按领域组织）
├── i18n/                # 国际化配置与路由
└── lib/                 # 工具库（数据库、认证、中间件）
```

## 常用命令

```bash
npm run dev          # 启动开发服务器
npm run build        # 生产构建
npm run start        # 启动生产服务器
npm run lint         # ESLint 检查
npm run db:migrate   # 运行数据库迁移
npm run db:seed      # 填充种子数据
npm run db:reset     # 重置数据库
```

## 管理后台

访问 `/admin` 进入管理后台，使用 `.env` 中配置的管理员凭据登录。

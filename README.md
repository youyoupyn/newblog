# 个人博客系统

基于 Next.js 16 的个人博客，包含访客端与管理后台。产品需求见 `doc/PRD.md`，技术方案见 `doc/tech.md`。

## 功能

- **访客端**：首页文章列表（每页 6 篇）、文章详情（Markdown 渲染）、关于我。
- **管理后台**：管理员登录、仪表盘统计、文章新增 / 编辑 / 删除、草稿与发布状态切换、标题搜索、状态筛选、分页。
- **响应式**：移动端（<768px）、平板（768–1023px）、桌面（≥1024px）三档适配。

## 技术栈

Next.js 16（App Router）· React 19 · TypeScript · Tailwind CSS 4 · Drizzle ORM · SQLite（@libsql/client）· bcryptjs · zod · react-markdown

## 快速开始

```bash
npm install
cp .env.example .env        # 按需修改管理员账号密码
npm run db:migrate          # 建库并执行迁移
npm run db:seed             # 创建管理员与 3 篇示例文章
npm run dev                 # http://localhost:3000
```

默认管理员账号（来自 `.env`）：

- 账号：`admin`
- 密码：`admin123456`

登录入口：`/admin/login`。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm start` | 启动生产服务器（需先 build） |
| `npm run typecheck` | TypeScript 类型检查 |
| `npm run lint` | ESLint 检查 |
| `npm run db:migrate` | 执行数据库迁移 |
| `npm run db:seed` | 写入管理员与示例文章（幂等） |
| `npm run db:reset` | 删除本地数据库文件（之后需重新迁移与 seed） |

## 配置

`.env` 常用变量：

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `DATABASE_URL` | `file:data/blog.db` | SQLite 数据库文件地址 |
| `ADMIN_USERNAME` | `admin` | 管理员账号 |
| `ADMIN_PASSWORD` | `admin123456` | 管理员密码（运行 seed 时写入哈希） |
| `SESSION_DAYS` | `7` | 登录会话有效天数 |

修改 `.env` 中的管理员账号密码后，重新执行 `npm run db:seed` 即可按新配置更新密码。

站点名称、博主介绍、关于我内容、社交链接在 `lib/site-config.ts` 中修改。

## 目录结构

```text
app/
  (site)/            # 访客端：首页、文章详情、关于我
  admin/login/       # 管理员登录
  admin/(protected)/ # 需要登录的后台页面（仪表盘、文章管理）
actions/             # Server Actions（登录/退出、文章增删改）
components/          # 前台、后台与基础组件
lib/                 # 数据库、认证、查询、校验、站点配置
scripts/             # 迁移、种子、重置脚本
proxy.ts             # 后台访问门禁
drizzle/             # 数据库迁移文件
data/blog.db         # 本地数据库（不提交）
```

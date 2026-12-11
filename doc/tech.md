# 个人博客系统技术方案

**版本**：v1.0  
**日期**：2026-12-11  
**配套文档**：`doc/PRD.md`

---

## 一、技术选型（为什么选它们）

| 选型 | 用途 | 通俗解释 |
| --- | --- | --- |
| Next.js 16（App Router） | 全栈框架 | 一个项目同时承载前台页面、后台页面和服务端逻辑，页面由服务器渲染，SEO 好、首屏快；写数据不需要额外开发 REST API |
| TypeScript | 开发语言 | 给数据加「类型标签」，字段写错、调用错在编译阶段就能发现 |
| Tailwind CSS v4 + typography 插件 | 样式 | 用类名直接写样式，做响应式最省事；typography 插件负责把 Markdown 文章排版得好看 |
| SQLite + @libsql/client | 数据库 | 一个本地文件就是数据库，零安装、零运维。选 libsql 而不是 better-sqlite3，是因为后者在本机需要本地编译，之前踩过编译失败的坑 |
| Drizzle ORM | 数据库操作 | 用 TypeScript 定义表结构，查询有类型提示，迁移文件可版本管理。不选 Prisma，是因为这个规模用不上它 |
| bcryptjs | 密码加密 | 把管理员密码变成不可逆的哈希再存库，纯 JS 实现、无需编译 |
| zod | 表单校验 | 在服务端统一校验标题长度、必填项、URL 格式，防绕过前端校验 |
| react-markdown | Markdown 渲染 | 把文章正文渲染成 HTML；默认不执行原始 HTML，天然降低 XSS 风险 |
| lucide-react | 图标 | 后台侧边栏、操作按钮的图标库 |
| Server Actions | 数据写入 | 登录、增删改文章直接在页面表单里调用服务端函数，不必手写 `/api` 接口 |

**特意不用的东西**：NextAuth（单管理员用不上）、富文本编辑器（PRD 明确用 Markdown）、标签/分类/评论（PRD 明确不做）、部署方案（本文档不涉及）。

## 二、架构规范（几条铁律）

1. **单体分层**：页面层（`app/`）只负责展示 → 组件层（`components/`）负责可复用 UI → 数据层（`lib/`）统一封装查询和校验 → 数据库。页面不直接写 SQL。
2. **读写分离在查询层**：前台查询永远带 `status = 'published'` 条件，从源头保证草稿不外泄；后台查询才看全部。
3. **认证三重门**：
   - `proxy.ts`（Next 16 已改名，不再叫 middleware）做第一道粗筛：没登录 Cookie 的后台请求直接赶去登录页；
   - 后台受保护 layout 做第二道：真正验签会话；
   - 每个增删改的 Server Action 做第三道：服务端再验一次登录态。任何一道都不能省。
4. **登录页必须放在受保护布局之外**，否则「要登录才能看登录页」会变成死循环。
5. **用户端页面全部强制动态渲染**（`force-dynamic`）：否则文章发布后前台可能还是旧的。用户端不设 `loading.tsx`，避免不存在的文章返回 200 状态码（之前实测的坑）。
6. **表单校验双层**：前端给即时提示，服务端用 zod 强制校验，服务端才是最终裁判。
7. **交互组件才加 `"use client"`**，其余默认服务器组件，包体小、加载快。
8. **样式规范**：移动优先；前台内容容器约 `max-w-5xl`，文章正文约 `max-w-3xl`（对应 PRD 的 720px）；三档断点 `<768 / 768–1023 / ≥1024`。
9. **`"use server"` 文件只能导出 async 函数**，共享常量放到 `lib/action-state.ts`（之前构建报错验证过）。
10. **删除文章必须服务端二次确认**（前端弹确认框 + 服务端按 id 执行），操作完刷新列表和统计。

## 三、项目目录结构

```text
newblog/
├── app/
│   ├── (site)/                     # 用户端路由组，共用前台 Header/Footer
│   │   ├── layout.tsx              # 前台公共布局
│   │   ├── page.tsx                # 首页（文章列表 + 分页）
│   │   ├── posts/[id]/page.tsx     # 文章详情
│   │   └── about/page.tsx          # 关于我（静态）
│   ├── admin/
│   │   ├── login/page.tsx          # 登录页（在受保护布局之外）
│   │   └── (protected)/            # 受保护路由组，layout 验签
│   │       ├── layout.tsx          # 后台侧边栏布局
│   │       ├── page.tsx            # 仪表盘 /admin
│   │       └── posts/
│   │           ├── page.tsx        # 文章列表（搜索/筛选/分页）
│   │           ├── new/page.tsx    # 新建文章
│   │           └── [id]/edit/page.tsx  # 编辑文章
│   ├── not-found.tsx               # 全局 404
│   ├── layout.tsx                  # 根布局
│   └── globals.css                 # Tailwind 入口 + 文章排版插件
├── components/
│   ├── site/                       # Header、Footer、ArticleCard、Pagination、EmptyState
│   ├── admin/                      # AdminSidebar、StatCards、PostTable、PostForm、ConfirmDelete
│   └── ui/                         # Button、Input、Badge 等基础件
├── lib/
│   ├── db/
│   │   ├── index.ts                # 数据库连接单例
│   │   └── schema.ts               # 表结构定义
│   ├── auth.ts                     # 会话创建/校验/退出、密码哈希
│   ├── posts.ts                    # 文章查询（前台/后台分开）
│   ├── validation.ts               # zod 校验规则
│   ├── site-config.ts              # 站点名、博主信息、关于我内容
│   └── action-state.ts             # 表单状态共享常量
├── actions/
│   ├── auth-actions.ts             # 登录 / 退出
│   └── post-actions.ts             # 新建 / 编辑 / 删除
├── drizzle/                        # 数据库迁移文件（版本管理）
├── scripts/
│   ├── seed.ts                     # 建管理员 + 可选示例文章
│   └── db-reset.ts                 # 重置数据库
├── data/
│   ├── .gitkeep                    # 保证目录存在（libsql 不会自动建目录）
│   └── blog.db                     # 实际数据库文件，git 忽略
├── doc/PRD.md
├── proxy.ts                        # 后台门禁（Next 16 的 middleware 替代）
├── next.config.ts
├── drizzle.config.ts
├── .env.example                    # 管理员账号密码、数据库路径示例
└── package.json
```

## 四、路由设计

| 路由 | 页面 | 说明 |
| --- | --- | --- |
| `/` | 首页 | 公开；只查已发布文章，按发布时间倒序，每页 6 篇，`?page=2` 翻页 |
| `/posts/[id]` | 文章详情 | 公开；id 为数字；草稿或不存在 → 404 |
| `/about` | 关于我 | 公开；内容来自 `site-config.ts` |
| `/admin/login` | 登录 | 公开；已登录访问则跳 `/admin` |
| `/admin` | 仪表盘 | 需登录；4 个统计卡片 + 最近 5 篇文章 |
| `/admin/posts` | 文章管理 | 需登录；`?q=关键字&status=draft&page=2` 组合搜索/筛选/分页，每页 10 篇 |
| `/admin/posts/new` | 新建文章 | 需登录 |
| `/admin/posts/[id]/edit` | 编辑文章 | 需登录；文章不存在则报错并回列表 |

**数据写入不单独设计 REST 接口**，全部通过 Server Actions 完成：

- `loginAction` / `logoutAction`
- `createPostAction` / `updatePostAction` / `deletePostAction`

## 五、数据库 Schema（3 张表）

### 1. `admins` 管理员表

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | integer 主键自增 | — |
| username | text 唯一非空 | 登录账号 |
| password_hash | text 非空 | bcrypt 哈希后的密码 |
| created_at | integer 时间戳 | 创建时间 |

一期只有一个管理员，账号密码从环境变量读取，由种子脚本写入。

### 2. `posts` 文章表

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | integer 主键自增 | 文章 URL 用它，简单稳定 |
| title | text 非空 | 标题，长度 ≤100 |
| summary | text 可空 | 摘要，长度 ≤200；为空时展示层自动截正文前 120 字 |
| content | text 非空 | Markdown 正文 |
| cover_url | text 可空 | 封面图地址 |
| status | text 非空，默认 `'draft'` | 取值 `draft` / `published` |
| published_at | integer 可空 | 首次发布时写入；退回草稿再发布不覆盖，保证文章日期稳定 |
| created_at | integer 非空 | 创建时间 |
| updated_at | integer 非空 | 更新时间；后台列表按它倒序 |

索引：`(status, published_at)` 用于前台列表，`updated_at` 用于后台排序。

### 3. `sessions` 会话表

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | integer 主键自增 | — |
| token | text 唯一非空 | 随机令牌，存在 HttpOnly Cookie 里 |
| admin_id | integer 外键 | 关联管理员 |
| expires_at | integer 非空 | 过期时间 |
| created_at | integer 非空 | 登录时间 |

登录时生成随机 token 入库并写 Cookie；每次访问后台用它查库验签；退出登录删除记录。Cookie 设为 HttpOnly + SameSite=Lax，脚本读不到。

## 六、实现步骤（按顺序做，每步可验证）

### 第 0 步：初始化项目

- `doc/` 目录存在时 `create-next-app` 会拒绝初始化，所以先把 `doc/` 临时挪到 `/tmp`，初始化完成后再挪回来。
- 生成 Next 16 + TypeScript + Tailwind v4 空项目，删除脚手架自带的首页，避免和真实首页抢 `/` 路由。
- 清掉新版脚手架默认开启的 `cacheComponents` / `partialPrefetching` 实验配置，回到稳定模式。

### 第 1 步：装依赖、配基础设施

- 安装 Drizzle、libsql、bcryptjs、zod、react-markdown、typography、lucide。
- 配 `drizzle.config.ts`（数据库指向 `file:data/blog.db`）、`.env`（管理员账号密码）、`data/.gitkeep`。
- `next.config.ts` 把 `@libsql/client` 设为 `serverExternalPackages`，`globals.css` 引入 typography 插件。

### 第 2 步：数据库落地

- 写 `schema.ts` 三张表 → `drizzle-kit generate` 生成迁移 → `drizzle-kit migrate` 建库。
- 不用 `drizzle-kit push`（每次都会误判重建 admins 表且要交互确认）。
- 写种子脚本：创建管理员（密码哈希后入库），可选插 3 篇示例文章。
- 写数据库连接单例，避免热更新时重复开连接。

### 第 3 步：认证闭环

- 实现密码哈希、登录校验、会话创建/验签/删除。
- 登录页 + 登录/退出 Action；登录失败统一提示「账号或密码错误」。
- `proxy.ts` 做第一道门禁；`admin/(protected)/layout.tsx` 做第二道验签，未登录重定向登录页。
- 验证：未登录访问 `/admin` 被踢走；登录成功进仪表盘；退出后无法回后台。

### 第 4 步：后台骨架 + 仪表盘

- 侧边栏布局（仪表盘、文章管理、退出登录），桌面固定、移动端抽屉。
- 统计卡片：总数 / 已发布 / 草稿 / 本月新增；最近 5 篇文章表格；快捷入口。

### 第 5 步：后台文章 CRUD

- 列表页：搜索框 + 状态筛选 + 分页 + 编辑/删除操作。
- 新建/编辑共用一套表单：标题、摘要、正文、封面 URL、状态；zod 校验 + 字段错误提示。
- 删除走确认弹窗；删除后列表与统计同步更新。
- 验证：建草稿 → 前台看不到 → 发布 → 前台可见；编辑后更新时间刷新。

### 第 6 步：用户端页面

- 前台公共布局（Header、Footer）。
- 首页：已发布文章卡片、1/2/3 列响应式栅格、分页、空状态。
- 详情页：Markdown 渲染、标题与时间、404 处理。
- 关于我：静态个人信息卡 + 介绍 + 联系方式。
- 全局 404 页。

### 第 7 步：体验与响应式收尾

- 三档断点统一过一遍：移动端单列、平板两列、桌面三列；后台侧边栏收起为抽屉；表格窄屏横向滚动或卡片化；触控目标 ≥44px；320px 宽不横向溢出。
- 补齐空状态、加载态、按钮防重复提交、成功/失败提示。
- 前台页面统一强制动态渲染，确保内容实时。

### 第 8 步：验收

- `npm run typecheck`、`npm run lint`、`npm run build` 全绿。
- 启动生产模式做一遍人工冒烟：首页/详情/关于我、草稿与不存在文章 404、后台门禁、登录/退出、增删改查、搜索筛选分页、仪表盘统计。
- 按 PRD 的验收标准逐条核对。

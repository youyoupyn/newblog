import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../lib/db/index";
import { admins, posts } from "../lib/db/schema";

const username = process.env.ADMIN_USERNAME ?? "admin";
const password = process.env.ADMIN_PASSWORD ?? "admin123456";

const samplePosts = [
  {
    title: "你好，世界",
    summary: "博客的第一篇文章，聊聊为什么开始写作。",
    content: [
      "# 你好，世界",
      "",
      "这是博客的第一篇文章。",
      "",
      "## 为什么写博客",
      "",
      "写作是一种整理思路的方式。把学到的东西讲清楚，往往比读十遍更有用。",
      "",
      "未来这里会记录：",
      "",
      "- 技术实践与踩坑记录",
      "- 阅读与思考",
      "- 一些生活片段",
      "",
      "> 慢一点，但不要停。",
      "",
      "欢迎常来。",
    ].join("\n"),
    status: "published" as const,
    daysAgo: 3,
  },
  {
    title: "用 Markdown 记录日常",
    summary: "Markdown 简单、专注，适合长期写作。",
    content: [
      "## Markdown 很好用",
      "",
      "它足够简单，也能表达大多数内容。",
      "",
      "### 代码示例",
      "",
      "```ts",
      'const greeting = "你好，世界";',
      "console.log(greeting);",
      "```",
      "",
      "### 一个小表格",
      "",
      "| 工具 | 用途 |",
      "| --- | --- |",
      "| Markdown | 写文章 |",
      "| 博客系统 | 发布内容 |",
      "",
      "把这些基础块组合起来，就能写下大部分想写的东西。",
    ].join("\n"),
    status: "published" as const,
    daysAgo: 1,
  },
  {
    title: "草稿箱里的一些想法",
    summary: "还没想好怎么展开，先记下来。",
    content: [
      "## 待整理",
      "",
      "- 复盘最近读过的书",
      "- 整理一次性能优化的过程",
      "- 写写最近调整的生活节奏",
      "",
      "这篇先放在草稿箱里，等想法成熟再发布。",
    ].join("\n"),
    status: "draft" as const,
    daysAgo: 0,
  },
];

async function main() {
  const existingAdmin = await db
    .select({ id: admins.id })
    .from(admins)
    .where(eq(admins.username, username))
    .limit(1);

  if (existingAdmin.length === 0) {
    const passwordHash = await bcrypt.hash(password, 10);
    await db.insert(admins).values({ username, passwordHash });
    console.log(`已创建管理员：${username}`);
  } else {
    const current = await db
      .select()
      .from(admins)
      .where(eq(admins.username, username))
      .limit(1);
    const matched = current[0]
      ? await bcrypt.compare(password, current[0].passwordHash)
      : false;

    if (!matched) {
      const passwordHash = await bcrypt.hash(password, 10);
      await db
        .update(admins)
        .set({ passwordHash })
        .where(eq(admins.username, username));
      console.log(`管理员 ${username} 已存在，密码已按 .env 更新。`);
    } else {
      console.log(`管理员 ${username} 已存在，密码无需更新。`);
    }
  }

  const now = Math.floor(Date.now() / 1000);

  for (const sample of samplePosts) {
    const existingPost = await db
      .select({ id: posts.id })
      .from(posts)
      .where(eq(posts.title, sample.title))
      .limit(1);

    if (existingPost.length > 0) {
      console.log(`示例文章「${sample.title}」已存在，跳过。`);
      continue;
    }

    const createdAt = now - sample.daysAgo * 24 * 60 * 60;
    await db.insert(posts).values({
      title: sample.title,
      summary: sample.summary,
      content: sample.content,
      coverUrl: null,
      status: sample.status,
      publishedAt: sample.status === "published" ? createdAt : null,
      createdAt,
      updatedAt: createdAt,
    });
    console.log(`已插入示例文章：${sample.title}`);
  }

  console.log("种子数据写入完成。");
}

main().catch((error) => {
  console.error("种子数据写入失败：", error);
  process.exit(1);
});

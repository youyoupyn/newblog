import { and, count, desc, eq, gte, like } from "drizzle-orm";
import { db } from "@/lib/db";
import { posts } from "@/lib/db/schema";

export const SITE_PAGE_SIZE = 6;
export const ADMIN_PAGE_SIZE = 10;

export type Post = typeof posts.$inferSelect;
export type PostStatus = Post["status"];
export type AdminStatusFilter = "all" | PostStatus;

export async function getPublishedPosts(page: number) {
  return db
    .select()
    .from(posts)
    .where(eq(posts.status, "published"))
    .orderBy(desc(posts.publishedAt))
    .limit(SITE_PAGE_SIZE)
    .offset((page - 1) * SITE_PAGE_SIZE);
}

export async function getPublishedPostCount() {
  const rows = await db
    .select({ value: count() })
    .from(posts)
    .where(eq(posts.status, "published"));
  return rows[0]?.value ?? 0;
}

export async function getPublishedPostById(id: number) {
  const rows = await db
    .select()
    .from(posts)
    .where(and(eq(posts.id, id), eq(posts.status, "published")))
    .limit(1);
  return rows[0] ?? null;
}

export async function getPostById(id: number) {
  const rows = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getAdminPostList(options: {
  q: string;
  status: AdminStatusFilter;
  page: number;
}) {
  const conditions = [];
  if (options.q) {
    conditions.push(like(posts.title, `%${options.q}%`));
  }
  if (options.status !== "all") {
    conditions.push(eq(posts.status, options.status));
  }
  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const [items, totalRows] = await Promise.all([
    db
      .select()
      .from(posts)
      .where(where)
      .orderBy(desc(posts.updatedAt))
      .limit(ADMIN_PAGE_SIZE)
      .offset((options.page - 1) * ADMIN_PAGE_SIZE),
    db.select({ value: count() }).from(posts).where(where),
  ]);

  return { items, total: totalRows[0]?.value ?? 0 };
}

export async function getPostStats() {
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);
  const monthStart = Math.floor(startOfMonth.getTime() / 1000);

  const [totalRows, publishedRows, monthlyRows] = await Promise.all([
    db.select({ value: count() }).from(posts),
    db
      .select({ value: count() })
      .from(posts)
      .where(eq(posts.status, "published")),
    db
      .select({ value: count() })
      .from(posts)
      .where(gte(posts.createdAt, monthStart)),
  ]);

  const total = totalRows[0]?.value ?? 0;
  const published = publishedRows[0]?.value ?? 0;

  return {
    total,
    published,
    draft: total - published,
    thisMonth: monthlyRows[0]?.value ?? 0,
  };
}

export async function getRecentPosts(limit = 5) {
  return db.select().from(posts).orderBy(desc(posts.updatedAt)).limit(limit);
}

"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import type { PostField, PostFormState } from "@/lib/action-state";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { posts } from "@/lib/db/schema";
import { postFormSchema } from "@/lib/validation";

function readPostForm(formData: FormData) {
  return {
    title: String(formData.get("title") ?? ""),
    summary: String(formData.get("summary") ?? ""),
    content: String(formData.get("content") ?? ""),
    coverUrl: String(formData.get("coverUrl") ?? ""),
    status: String(formData.get("status") ?? "draft"),
  };
}

function collectFieldErrors(
  issues: readonly { path: PropertyKey[]; message: string }[],
): Partial<Record<PostField, string>> {
  const errors: Partial<Record<PostField, string>> = {};

  for (const issue of issues) {
    const key = issue.path[0];
    if (
      typeof key === "string" &&
      errors[key as PostField] === undefined
    ) {
      errors[key as PostField] = issue.message;
    }
  }

  return errors;
}

function parsePostForm(formData: FormData) {
  const parsed = postFormSchema.safeParse(readPostForm(formData));

  if (!parsed.success) {
    return {
      success: false as const,
      state: {
        error: "请检查表单内容后再提交",
        fieldErrors: collectFieldErrors(parsed.error.issues),
      } satisfies PostFormState,
    };
  }

  return { success: true as const, data: parsed.data };
}

export async function createPostAction(
  _prevState: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  await requireAdmin();

  const result = parsePostForm(formData);
  if (!result.success) return result.state;

  const { title, summary, content, coverUrl, status } = result.data;
  const now = Math.floor(Date.now() / 1000);

  await db.insert(posts).values({
    title,
    summary: summary || null,
    content,
    coverUrl: coverUrl || null,
    status,
    publishedAt: status === "published" ? now : null,
    createdAt: now,
    updatedAt: now,
  });

  redirect("/admin/posts?saved=created");
}

export async function updatePostAction(
  _prevState: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  await requireAdmin();

  const postId = Number(formData.get("id"));
  if (!Number.isInteger(postId) || postId <= 0) {
    return { error: "文章不存在或已被删除" };
  }

  const existingRows = await db
    .select()
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);
  const existing = existingRows[0];

  if (!existing) {
    return { error: "文章不存在或已被删除" };
  }

  const result = parsePostForm(formData);
  if (!result.success) return result.state;

  const { title, summary, content, coverUrl, status } = result.data;
  const now = Math.floor(Date.now() / 1000);
  const publishedAt =
    status === "published" ? (existing.publishedAt ?? now) : existing.publishedAt;

  await db
    .update(posts)
    .set({
      title,
      summary: summary || null,
      content,
      coverUrl: coverUrl || null,
      status,
      publishedAt,
      updatedAt: now,
    })
    .where(eq(posts.id, postId));

  redirect("/admin/posts?saved=updated");
}

export async function deletePostAction(formData: FormData) {
  await requireAdmin();

  const postId = Number(formData.get("id"));
  if (!Number.isInteger(postId) || postId <= 0) {
    redirect("/admin/posts");
  }

  await db.delete(posts).where(eq(posts.id, postId));
  redirect("/admin/posts?deleted=1");
}

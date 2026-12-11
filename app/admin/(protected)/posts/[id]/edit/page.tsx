import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/post-form";
import { getPostById } from "@/lib/posts";

export const dynamic = "force-dynamic";

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: EditPostPageProps): Promise<Metadata> {
  const { id } = await params;
  const postId = Number(id);
  if (!Number.isInteger(postId) || postId <= 0) {
    return { title: "编辑文章" };
  }
  const post = await getPostById(postId);
  return { title: post ? `编辑：${post.title}` : "编辑文章" };
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
  const postId = Number(id);
  if (!Number.isInteger(postId) || postId <= 0) notFound();

  const post = await getPostById(postId);
  if (!post) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">编辑文章</h1>
        <p className="mt-1 text-sm text-slate-500">
          修改内容后保存；草稿发布后会出现在博客首页。
        </p>
      </div>
      <PostForm mode="edit" post={post} />
    </div>
  );
}

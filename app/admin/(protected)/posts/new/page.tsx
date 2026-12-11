import type { Metadata } from "next";
import { PostForm } from "@/components/admin/post-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "新建文章",
};

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">新建文章</h1>
        <p className="mt-1 text-sm text-slate-500">
          支持 Markdown 格式，保存为草稿后不会出现在前台。
        </p>
      </div>
      <PostForm mode="create" />
    </div>
  );
}

"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createPostAction, updatePostAction } from "@/actions/post-actions";
import { EMPTY_POST_STATE } from "@/lib/action-state";
import type { PostStatus } from "@/lib/posts";

type PostFormProps = {
  mode: "create" | "edit";
  post?: {
    id: number;
    title: string;
    summary: string | null;
    content: string;
    coverUrl: string | null;
    status: PostStatus;
  };
};

const inputClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-sm text-red-600">{message}</p>;
}

export function PostForm({ mode, post }: PostFormProps) {
  const action = mode === "create" ? createPostAction : updatePostAction;
  const [state, formAction, isPending] = useActionState(
    action,
    EMPTY_POST_STATE,
  );

  const [title, setTitle] = useState(post?.title ?? "");
  const [summary, setSummary] = useState(post?.summary ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [coverUrl, setCoverUrl] = useState(post?.coverUrl ?? "");
  const [status, setStatus] = useState<PostStatus>(post?.status ?? "draft");

  return (
    <form action={formAction} className="space-y-6">
      {mode === "edit" && post ? (
        <input type="hidden" name="id" value={post.id} />
      ) : null}

      {state.error ? (
        <div
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          {state.error}
        </div>
      ) : null}

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div>
          <label
            htmlFor="title"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            标题 <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={100}
            placeholder="给文章起一个标题"
            className={inputClassName}
          />
          <div className="flex items-start justify-between gap-4">
            <FieldError message={state.fieldErrors?.title} />
            <span className="ml-auto mt-1.5 text-xs text-slate-400">
              {title.length}/100
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="summary"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            摘要
          </label>
          <textarea
            id="summary"
            name="summary"
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            maxLength={200}
            rows={3}
            placeholder="选填，留空时会自动截取正文前 120 字"
            className={inputClassName}
          />
          <div className="flex items-start justify-between gap-4">
            <FieldError message={state.fieldErrors?.summary} />
            <span className="ml-auto mt-1.5 text-xs text-slate-400">
              {summary.length}/200
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="content"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            正文（Markdown） <span className="text-red-500">*</span>
          </label>
          <textarea
            id="content"
            name="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={18}
            placeholder="使用 Markdown 编写正文…"
            className={`${inputClassName} font-mono`}
          />
          <FieldError message={state.fieldErrors?.content} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="coverUrl"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              封面图地址
            </label>
            <input
              id="coverUrl"
              name="coverUrl"
              value={coverUrl}
              onChange={(event) => setCoverUrl(event.target.value)}
              placeholder="https://example.com/cover.jpg"
              className={inputClassName}
            />
            <FieldError message={state.fieldErrors?.coverUrl} />
          </div>

          <div>
            <label
              htmlFor="status"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              状态
            </label>
            <select
              id="status"
              name="status"
              value={status}
              onChange={(event) => setStatus(event.target.value as PostStatus)}
              className={inputClassName}
            >
              <option value="draft">草稿</option>
              <option value="published">已发布</option>
            </select>
            <FieldError message={state.fieldErrors?.status} />
            <p className="mt-1.5 text-xs text-slate-400">
              草稿仅自己可见，发布后会出现在博客首页。
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/admin/posts"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          取消
        </Link>
        <button
          type="submit"
          disabled={isPending}
          aria-label="保存文章"
          className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending
            ? "保存中…"
            : mode === "create"
              ? "保存文章"
              : "保存修改"}
        </button>
      </div>
    </form>
  );
}

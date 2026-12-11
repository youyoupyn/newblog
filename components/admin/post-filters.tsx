import Link from "next/link";
import type { AdminStatusFilter } from "@/lib/posts";

export function PostFilters({
  q,
  status,
}: {
  q: string;
  status: AdminStatusFilter;
}) {
  return (
    <form
      action="/admin/posts"
      method="get"
      className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
    >
      <div className="flex-1">
        <label htmlFor="q" className="sr-only">
          搜索文章标题
        </label>
        <input
          id="q"
          name="q"
          defaultValue={q}
          placeholder="搜索文章标题…"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
        />
      </div>
      <div>
        <label htmlFor="status" className="sr-only">
          按状态筛选
        </label>
        <select
          id="status"
          name="status"
          defaultValue={status}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100 sm:w-auto"
        >
          <option value="all">全部状态</option>
          <option value="published">已发布</option>
          <option value="draft">草稿</option>
        </select>
      </div>
      <button
        type="submit"
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        筛选
      </button>
      {q || status !== "all" ? (
        <Link
          href="/admin/posts"
          className="rounded-lg border border-slate-200 px-4 py-2 text-center text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
        >
          清除
        </Link>
      ) : null}
    </form>
  );
}

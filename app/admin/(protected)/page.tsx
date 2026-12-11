import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { StatCards } from "@/components/admin/stat-cards";
import { StatusBadge } from "@/components/admin/status-badge";
import { getPostStats, getRecentPosts } from "@/lib/posts";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, recentPosts] = await Promise.all([
    getPostStats(),
    getRecentPosts(),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">仪表盘</h1>
          <p className="mt-1 text-sm text-slate-500">博客内容概览与最近更新。</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-sky-700"
        >
          <PenLine className="size-4" />
          新建文章
        </Link>
      </div>

      <StatCards stats={stats} />

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="font-semibold text-slate-900">最近文章</h2>
          <Link
            href="/admin/posts"
            className="inline-flex items-center gap-1 text-sm font-medium text-sky-600 transition hover:text-sky-700"
          >
            查看全部
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {recentPosts.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-slate-500">
            还没有文章，
            <Link href="/admin/posts/new" className="text-sky-600">
              写第一篇
            </Link>
            吧。
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recentPosts.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="flex flex-col gap-2 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">
                      {post.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      更新于 {formatDateTime(post.updatedAt)}
                    </p>
                  </div>
                  <StatusBadge status={post.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-900">快捷操作</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/posts/new"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
          >
            写新文章
          </Link>
          <Link
            href="/admin/posts?status=draft"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
          >
            查看草稿
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
          >
            访问博客
          </Link>
        </div>
      </section>
    </div>
  );
}

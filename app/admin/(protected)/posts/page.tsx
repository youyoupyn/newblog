import Link from "next/link";
import { PenLine } from "lucide-react";
import { DeletePostButton } from "@/components/admin/delete-post-button";
import { PostFilters } from "@/components/admin/post-filters";
import { StatusBadge } from "@/components/admin/status-badge";
import { EmptyState } from "@/components/site/empty-state";
import { Pagination } from "@/components/site/pagination";
import {
  ADMIN_PAGE_SIZE,
  getAdminPostList,
  type AdminStatusFilter,
} from "@/lib/posts";
import { formatDateTime, getPageCount, parsePage } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PostsSearchParams = {
  q?: string | string[];
  status?: string | string[];
  page?: string | string[];
  saved?: string | string[];
  deleted?: string | string[];
};

type PostsPageProps = {
  searchParams: Promise<PostsSearchParams>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function getStatusFilter(raw: string | undefined): AdminStatusFilter {
  return raw === "draft" || raw === "published" ? raw : "all";
}

export default async function AdminPostsPage({ searchParams }: PostsPageProps) {
  const params = await searchParams;
  const q = (first(params.q) ?? "").trim();
  const status = getStatusFilter(first(params.status));
  const requestedPage = parsePage(params.page);

  let page = requestedPage;
  let result = await getAdminPostList({ q, status, page });
  const totalPages = getPageCount(result.total, ADMIN_PAGE_SIZE);

  if (page > totalPages) {
    page = totalPages;
    result = await getAdminPostList({ q, status, page });
  }

  const items = result.items;
  const total = result.total;
  const saved = first(params.saved);
  const deleted = first(params.deleted) === "1";
  const hasFilters = Boolean(q) || status !== "all";

  const successMessage = deleted
    ? "文章已删除。"
    : saved === "created"
      ? "文章已创建。"
      : saved === "updated"
        ? "文章已修改。"
        : null;

  const buildHref = (target: number) => {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (status !== "all") search.set("status", status);
    if (target > 1) search.set("page", String(target));
    const query = search.toString();
    return query ? `/admin/posts?${query}` : "/admin/posts";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">文章管理</h1>
          <p className="mt-1 text-sm text-slate-500">
            共 {total} 篇{hasFilters ? "符合条件的文章" : "文章"}
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-sky-700"
        >
          <PenLine className="size-4" />
          新建文章
        </Link>
      </div>

      {successMessage ? (
        <div
          role="status"
          className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          {successMessage}
        </div>
      ) : null}

      <PostFilters q={q} status={status} />

      {items.length === 0 ? (
        <EmptyState
          title={hasFilters ? "没有找到匹配的文章" : "还没有文章"}
          description={
            hasFilters
              ? "换个关键字或状态再试试。"
              : "点击「新建文章」写下第一篇内容吧。"
          }
          action={
            hasFilters ? (
              <Link
                href="/admin/posts"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                清除筛选
              </Link>
            ) : (
              <Link
                href="/admin/posts/new"
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
              >
                新建文章
              </Link>
            )
          }
        />
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">标题</th>
                  <th className="px-5 py-3 font-medium">状态</th>
                  <th className="px-5 py-3 font-medium">创建时间</th>
                  <th className="px-5 py-3 font-medium">更新时间</th>
                  <th className="px-5 py-3 text-right font-medium">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((post) => (
                  <tr key={post.id} className="transition hover:bg-slate-50">
                    <td className="max-w-xs px-5 py-4">
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className="font-medium text-slate-900 transition hover:text-sky-700"
                      >
                        {post.title}
                      </Link>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={post.status} />
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                      {formatDateTime(post.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                      {formatDateTime(post.updatedAt)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          aria-label={`编辑《${post.title}》`}
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
                        >
                          编辑
                        </Link>
                        <DeletePostButton
                          postId={post.id}
                          postTitle={post.title}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {items.map((post) => (
              <div
                key={post.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="font-medium leading-snug text-slate-900"
                  >
                    {post.title}
                  </Link>
                  <StatusBadge status={post.status} />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  更新于 {formatDateTime(post.updatedAt)}
                </p>
                <div className="mt-3 flex gap-2">
                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    aria-label={`编辑《${post.title}》`}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
                  >
                    编辑
                  </Link>
                  <DeletePostButton postId={post.id} postTitle={post.title} />
                </div>
              </div>
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            buildHref={buildHref}
          />
        </>
      )}
    </div>
  );
}

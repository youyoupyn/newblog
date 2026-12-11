import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <p className="text-sm font-semibold tracking-widest text-sky-600">404</p>
      <h1 className="mt-3 text-xl font-bold text-slate-900">文章不存在</h1>
      <p className="mt-2 text-sm text-slate-500">
        这篇文章可能已被删除，或者地址有误。
      </p>
      <Link
        href="/admin/posts"
        className="mt-6 inline-flex rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
      >
        返回文章列表
      </Link>
    </div>
  );
}

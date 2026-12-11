import Link from "next/link";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-widest text-sky-600">
            404
          </p>
          <h1 className="mt-3 text-2xl font-bold text-slate-900">
            页面不存在
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            你访问的页面可能已被删除，或者地址有误。
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-sky-700"
          >
            返回首页
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

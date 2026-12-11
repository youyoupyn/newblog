import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-200 bg-sky-100/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-white text-sm text-sky-700 shadow-sm">
            {siteConfig.name.slice(0, 1)}
          </span>
          {siteConfig.name}
        </Link>
        <nav
          className="flex items-center gap-1 text-sm font-medium text-slate-700"
          aria-label="主导航"
        >
          <Link
            href="/"
            className="rounded-md px-3 py-2 transition hover:bg-white/70 hover:text-sky-700"
          >
            首页
          </Link>
          <Link
            href="/about"
            className="rounded-md px-3 py-2 transition hover:bg-white/70 hover:text-sky-700"
          >
            关于我
          </Link>
        </nav>
      </div>
    </header>
  );
}

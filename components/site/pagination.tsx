import Link from "next/link";

const linkClassName =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 transition hover:border-sky-200 hover:text-sky-700";
const activeClassName =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-sky-600 bg-sky-600 px-3 text-sm font-medium text-white";
const disabledClassName =
  "inline-flex h-9 min-w-9 cursor-not-allowed items-center justify-center rounded-lg border border-slate-100 bg-slate-50 px-3 text-sm font-medium text-slate-300";

export function Pagination({
  currentPage,
  totalPages,
  buildHref,
}: {
  currentPage: number;
  totalPages: number;
  buildHref: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
      aria-label="分页"
    >
      {currentPage > 1 ? (
        <Link href={buildHref(currentPage - 1)} className={linkClassName}>
          上一页
        </Link>
      ) : (
        <span className={disabledClassName}>上一页</span>
      )}

      {pages.map((page) =>
        page === currentPage ? (
          <span
            key={page}
            aria-current="page"
            className={activeClassName}
          >
            {page}
          </span>
        ) : (
          <Link key={page} href={buildHref(page)} className={linkClassName}>
            {page}
          </Link>
        ),
      )}

      {currentPage < totalPages ? (
        <Link href={buildHref(currentPage + 1)} className={linkClassName}>
          下一页
        </Link>
      ) : (
        <span className={disabledClassName}>下一页</span>
      )}
    </nav>
  );
}

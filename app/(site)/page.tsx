import { ArticleCard } from "@/components/site/article-card";
import { EmptyState } from "@/components/site/empty-state";
import { Pagination } from "@/components/site/pagination";
import {
  SITE_PAGE_SIZE,
  getPublishedPostCount,
  getPublishedPosts,
} from "@/lib/posts";
import { siteConfig } from "@/lib/site-config";
import { getPageCount, parsePage } from "@/lib/utils";

export const dynamic = "force-dynamic";

type HomePageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const total = await getPublishedPostCount();
  const totalPages = getPageCount(total, SITE_PAGE_SIZE);
  const requestedPage = parsePage(params.page);
  const page = Math.min(requestedPage, totalPages);
  const posts = await getPublishedPosts(page);

  return (
    <>
      <section className="border-b border-sky-100 bg-gradient-to-b from-sky-50 to-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-600">
            Welcome
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {siteConfig.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            {siteConfig.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">最新文章</h2>
            <p className="mt-1 text-sm text-slate-500">共 {total} 篇文章</p>
          </div>
        </div>

        {posts.length === 0 ? (
          <EmptyState
            title="暂无文章"
            description="博主正在酝酿第一篇内容，稍后再来看看吧。"
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
            </div>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              buildHref={(target) =>
                target === 1 ? "/" : `/?page=${target}`
              }
            />
          </>
        )}
      </section>
    </>
  );
}

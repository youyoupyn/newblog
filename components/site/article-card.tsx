/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Post } from "@/lib/posts";
import { formatDate, getPostSummary } from "@/lib/utils";

export function ArticleCard({ post }: { post: Post }) {
  const summary = getPostSummary(post.summary, post.content);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md">
      <Link href={`/posts/${post.id}`} className="flex h-full flex-col">
        {post.coverUrl ? (
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src={post.coverUrl}
              alt={`${post.title} 的封面`}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
        ) : null}
        <div className="flex flex-1 flex-col gap-3 p-5">
          <time className="text-xs text-slate-400">
            {formatDate(post.publishedAt)}
          </time>
          <h2 className="text-lg font-semibold leading-snug text-slate-900 transition group-hover:text-sky-700">
            {post.title}
          </h2>
          <p className="line-clamp-3 text-sm leading-6 text-slate-600">
            {summary}
          </p>
          <span className="mt-auto pt-2 text-sm font-medium text-sky-600">
            阅读全文 →
          </span>
        </div>
      </Link>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/site/markdown";
import { getPublishedPostById } from "@/lib/posts";
import { formatDate, getPostSummary } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

function parsePostId(raw: string) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { id } = await params;
  const postId = parsePostId(id);
  if (!postId) return { title: "文章不存在" };

  const post = await getPublishedPostById(postId);
  if (!post) return { title: "文章不存在" };

  return {
    title: post.title,
    description: getPostSummary(post.summary, post.content),
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const postId = parsePostId(id);
  if (!postId) notFound();

  const post = await getPublishedPostById(postId);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-slate-500 transition hover:text-sky-700"
      >
        ← 返回首页
      </Link>

      <header className="mt-6 border-b border-slate-200 pb-8">
        <time className="text-sm text-slate-400">
          {formatDate(post.publishedAt)}
        </time>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {post.title}
        </h1>
      </header>

      <div className="mt-8">
        <Markdown content={post.content} />
      </div>

      <div className="mt-12 border-t border-slate-200 pt-6">
        <Link
          href="/"
          className="text-sm font-medium text-sky-600 transition hover:text-sky-700"
        >
          ← 返回文章列表
        </Link>
      </div>
    </article>
  );
}

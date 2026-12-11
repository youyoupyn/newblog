import type { PostStatus } from "@/lib/posts";

export function StatusBadge({ status }: { status: PostStatus }) {
  if (status === "published") {
    return (
      <span className="inline-flex w-fit items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
        已发布
      </span>
    );
  }

  return (
    <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
      草稿
    </span>
  );
}

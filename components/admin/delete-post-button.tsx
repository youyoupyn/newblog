"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deletePostAction } from "@/actions/post-actions";

export function DeletePostButton({
  postId,
  postTitle,
}: {
  postId: number;
  postTitle: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`删除《${postTitle}》`}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 className="size-3.5" />
        删除
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-slate-900/40"
            aria-label="取消删除"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2
              id="delete-dialog-title"
              className="text-lg font-semibold text-slate-900"
            >
              确认删除文章？
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              《{postTitle}》删除后无法恢复，请确认是否继续。
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                取消
              </button>
              <form action={deletePostAction}>
                <input type="hidden" name="id" value={postId} />
                <button
                  type="submit"
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  确认删除
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

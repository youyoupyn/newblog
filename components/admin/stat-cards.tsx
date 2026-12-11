import { FileText, PenLine, Send, Sparkles } from "lucide-react";

export function StatCards({
  stats,
}: {
  stats: {
    total: number;
    published: number;
    draft: number;
    thisMonth: number;
  };
}) {
  const items = [
    {
      label: "文章总数",
      value: stats.total,
      icon: FileText,
      tone: "bg-sky-50 text-sky-600",
    },
    {
      label: "已发布",
      value: stats.published,
      icon: Send,
      tone: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "草稿",
      value: stats.draft,
      icon: PenLine,
      tone: "bg-amber-50 text-amber-600",
    },
    {
      label: "本月新增",
      value: stats.thisMonth,
      icon: Sparkles,
      tone: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm text-slate-500">{item.label}</span>
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-lg ${item.tone}`}
              >
                <Icon className="size-4" />
              </span>
            </div>
            <p
              className="mt-4 text-3xl font-bold text-slate-900"
              data-stat={item.label}
            >
              {item.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}

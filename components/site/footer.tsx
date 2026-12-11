import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>
          © {year} {siteConfig.name} · {siteConfig.tagline}
        </p>
        <p>用心记录，慢慢生长。</p>
      </div>
    </footer>
  );
}

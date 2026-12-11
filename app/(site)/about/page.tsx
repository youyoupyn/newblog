import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "关于我",
  description: siteConfig.authorBio,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="grid size-20 shrink-0 place-items-center rounded-full bg-sky-100 text-3xl font-semibold text-sky-700">
            {siteConfig.name.slice(0, 1)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {siteConfig.name}
            </h1>
            <p className="mt-2 leading-7 text-slate-600">
              {siteConfig.authorBio}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4 border-t border-slate-100 pt-8 text-base leading-8 text-slate-700">
          {siteConfig.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {siteConfig.contacts.length > 0 ? (
          <div className="mt-8 border-t border-slate-100 pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              联系我
            </h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {siteConfig.contacts.map((contact) => (
                <li key={contact.href}>
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
                  >
                    {contact.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
    </div>
  );
}

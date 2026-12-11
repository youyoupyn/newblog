import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getCurrentAdmin } from "@/lib/auth";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "管理员登录",
};

export default async function LoginPage() {
  const admin = await getCurrentAdmin();
  if (admin) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-medium text-sky-600">{siteConfig.name}</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">管理员登录</h1>
          <p className="mt-2 text-sm text-slate-500">
            登录后可管理文章内容。
          </p>
          <div className="mt-8">
            <LoginForm />
          </div>
        </div>
        <Link
          href="/"
          className="mt-6 block text-center text-sm text-slate-500 transition hover:text-sky-700"
        >
          ← 返回博客首页
        </Link>
      </div>
    </main>
  );
}

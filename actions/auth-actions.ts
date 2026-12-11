"use server";

import { redirect } from "next/navigation";
import type { LoginState } from "@/lib/action-state";
import {
  createSession,
  destroySession,
  verifyCredentials,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validation";

export async function loginAction(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    username: String(formData.get("username") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "请输入账号和密码" };
  }

  const admin = await verifyCredentials(
    parsed.data.username,
    parsed.data.password,
  );

  if (!admin) {
    return { error: "账号或密码错误" };
  }

  await createSession(admin.id);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

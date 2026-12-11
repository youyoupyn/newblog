import { z } from "zod";

export const postFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "请输入文章标题")
    .max(100, "标题不能超过 100 个字"),
  summary: z.string().trim().max(200, "摘要不能超过 200 个字"),
  content: z.string().trim().min(1, "请输入文章正文"),
  coverUrl: z
    .string()
    .trim()
    .max(500, "封面地址不能超过 500 个字符")
    .refine((value) => value === "" || /^https?:\/\/\S+$/i.test(value), {
      message: "请输入以 http:// 或 https:// 开头的图片地址",
    }),
  status: z.enum(["draft", "published"]),
});

export type PostFormInput = z.infer<typeof postFormSchema>;

export const loginSchema = z.object({
  username: z.string().trim().min(1, "请输入账号"),
  password: z.string().min(1, "请输入密码"),
});

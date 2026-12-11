export type LoginState = {
  error?: string;
};

export type PostField = "title" | "summary" | "content" | "coverUrl" | "status";

export type PostFormState = {
  error?: string;
  fieldErrors?: Partial<Record<PostField, string>>;
};

export const EMPTY_LOGIN_STATE: LoginState = {};
export const EMPTY_POST_STATE: PostFormState = {};

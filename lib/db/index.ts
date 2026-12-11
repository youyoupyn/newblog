import fs from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL ?? "file:data/blog.db";

function createDb() {
  if (databaseUrl.startsWith("file:")) {
    const filePath = databaseUrl.slice("file:".length);
    const absolutePath = path.resolve(
      /* turbopackIgnore: true */ process.cwd(),
      filePath,
    );
    fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  }

  const client = createClient({ url: databaseUrl });
  return drizzle(client, { schema });
}

type Db = ReturnType<typeof createDb>;

const globalForDb = globalThis as unknown as { __blogDb?: Db };

export const db = globalForDb.__blogDb ?? createDb();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__blogDb = db;
}

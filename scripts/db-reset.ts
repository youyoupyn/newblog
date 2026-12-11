import fs from "node:fs";
import path from "node:path";

const databaseUrl = process.env.DATABASE_URL ?? "file:data/blog.db";

if (!databaseUrl.startsWith("file:")) {
  console.error("DATABASE_URL 不是本地文件数据库，已中止删除。");
  process.exit(1);
}

const filePath = databaseUrl.slice("file:".length);
const absolutePath = path.resolve(process.cwd(), filePath);

for (const suffix of ["", "-journal", "-wal", "-shm"]) {
  fs.rmSync(`${absolutePath}${suffix}`, { force: true });
}

console.log(`已删除数据库文件：${absolutePath}`);
console.log("请执行 npm run db:migrate && npm run db:seed 重新初始化。");

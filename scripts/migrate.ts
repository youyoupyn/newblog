import { migrate } from "drizzle-orm/libsql/migrator";
import { db } from "../lib/db/index";

async function main() {
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("数据库迁移完成。");
}

main().catch((error) => {
  console.error("数据库迁移失败：", error);
  process.exit(1);
});

import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import pool from "../config/db.js";

// مسار مجلد الـ migrations
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATIONS_DIR = path.join(__dirname, "migrations");

// جدول بيسجّل الـ migrations اللي انعملت
const ensureMigrationsTable = async () => {
  await pool.query(`
    create table if not exists migrations (
      id serial primary key,
      name varchar(255) unique not null,
      run_at timestamptz default current_timestamp
    )
  `);
};

// كل ملفات الـ migrations مرتبة حسب الرقم (001, 002, ...)
const getMigrationFiles = () => {
  return fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((file) => file.endsWith(".js"))
    .sort();
};

// أسماء الـ migrations اللي انعملت قبل
const getAppliedMigrations = async () => {
  const result = await pool.query(`select name from migrations order by id`);
  return result.rows.map((row) => row.name);
};

// بيشغّل ملف migration جوا transaction
// لازم نستخدم client واحد (مش pool) عشان كل الأوامر تمشي على نفس الاتصال
const runInTransaction = async (callback) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await callback(client);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK"); // أي خطأ: بنلغي كل إشي صار بهاد الملف
    throw error;
  } finally {
    client.release();
  }
};

// UP: بيشغّل كل الـ migrations الجديدة
const migrateUp = async () => {
  const applied = await getAppliedMigrations();
  const pending = getMigrationFiles().filter((file) => !applied.includes(file));

  if (pending.length === 0) {
    console.log("✅ nothing to migrate, database is up to date");
    return;
  }

  for (const file of pending) {
    const migration = await import(pathToFileURL(path.join(MIGRATIONS_DIR, file)).href);
    try {
      await runInTransaction(async (client) => {
        await migration.up(client);
        await client.query(`insert into migrations (name) values ($1)`, [file]);
      });
      console.log(`✅ migrated: ${file}`);
    } catch (error) {
      console.error(`❌ failed: ${file} (rolled back): ${error.message}`);
      throw error;
    }
  }
};

// DOWN: بيرجّع آخر migration بس
const migrateDown = async () => {
  const applied = await getAppliedMigrations();
  const last = applied[applied.length - 1];

  if (!last) {
    console.log("✅ nothing to roll back");
    return;
  }

  const migration = await import(pathToFileURL(path.join(MIGRATIONS_DIR, last)).href);
  try {
    await runInTransaction(async (client) => {
      await migration.down(client);
      await client.query(`delete from migrations where name = $1`, [last]);
    });
    console.log(`↩️ rolled back: ${last}`);
  } catch (error) {
    console.error(`❌ rollback failed: ${last}: ${error.message}`);
    throw error;
  }
};

// npm run migrate       → up
// npm run migrate:down  → down
const main = async () => {
  const direction = process.argv[2] || "up";
  try {
    await ensureMigrationsTable();
    if (direction === "down") {
      await migrateDown();
    } else {
      await migrateUp();
    }
  } catch (error) {
    process.exitCode = 1;
  } finally {
    await pool.end(); // بنسكّر الاتصال عشان السكربت يخلص
  }
};

main();
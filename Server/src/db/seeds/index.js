import "dotenv/config";
import pool from "../../config/db.js";
import { seedUsers } from "./users.seed.js";
import { seedCategories } from "./categories.seed.js";
import { seedProducts } from "./products.seed.js";

// كل الـ seeds بـ transaction وحدة: يا بتنجح كلها، يا ولا وحدة
const main = async () => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // الترتيب مهم: المنتجات بتحتاج users و categories موجودين
    await seedUsers(client);
    await seedCategories(client);
    await seedProducts(client);

    await client.query("COMMIT");
    console.log("✅ seeding completed");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("❌ seeding failed (rolled back):", error.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
};

main();
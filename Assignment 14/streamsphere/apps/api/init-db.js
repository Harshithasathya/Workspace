require("dotenv").config();

const pool = require("./src/config/database");

async function initializeDatabase() {
  try {
    const result = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    console.log("\nStreamSphere database initialized successfully!");
    console.log("\nAvailable tables:");

    result.rows.forEach((row, index) => {
      console.log(`${index + 1}. ${row.table_name}`);
    });

    console.log(`\nTotal tables: ${result.rows.length}`);
  } catch (error) {
    console.error("Database initialization failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

initializeDatabase();
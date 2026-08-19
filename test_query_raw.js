const { Pool } = require('pg');

async function run() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL
  });
  
  try {
    const resUser = await pool.query('SELECT * FROM "user" WHERE id = $1', ['5153c553-87a5-44f2-9cd0-b184f3e6f973']);
    console.log("=== Raw User ===");
    console.log(resUser.rows);
    
    const resMarketer = await pool.query('SELECT * FROM "marketers" WHERE "user_id" = $1 AND role = $2', ['5153c553-87a5-44f2-9cd0-b184f3e6f973', 'marketing']);
    console.log("=== Raw Marketer ===");
    console.log(resMarketer.rows);
  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}

run();

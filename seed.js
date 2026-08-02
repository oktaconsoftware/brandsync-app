const { Client } = require('pg');
const fs = require('fs');

// 1. Smart ENV loading (checks both .env.local and .env)
if (fs.existsSync('.env.local')) {
  require('dotenv').config({ path: '.env.local' });
} else {
  require('dotenv').config({ path: '.env' });
}

// 2. Look for the common Drizzle/Next.js database variable names
const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;

if (!connectionString) {
  console.error("🚨 ERROR: Could not find DATABASE_URL or POSTGRES_URL in your .env files!");
  process.exit(1);
}

const client = new Client({ connectionString });

async function seedAdmin() {
  try {
    await client.connect();
    console.log("⏳ Connected to database. Seeding Admin user...");

    const query = `
      INSERT INTO "user" (
        "id", 
        "name", 
        "email", 
        "password_hash", 
        "role", 
        "onboarded", 
        "created_at"
      ) VALUES (
        gen_random_uuid(), 
        'Super Admin', 
        'admin@brandsync.com', 
        '$2b$10$4bbE/5QV5bInGL1rM.aAWuQ84.KnH5bJBBwxGg/Q0KuC.wYUrEdJ.', 
        'admin', 
        true, 
        NOW()
      )
      ON CONFLICT (email) DO UPDATE 
      SET role = 'admin', onboarded = true;
    `;

    await client.query(query);
    console.log("✅ Admin user seeded successfully!");

  } catch (err) {
    console.error("❌ Error seeding admin:", err.message);
  } finally {
    await client.end();
    console.log("🔌 Database connection closed.");
  }
}

seedAdmin();
const { Client } = require('pg');
const bcrypt = require('bcryptjs'); 
const fs = require('fs');

// 1. Load Environment Variables
if (fs.existsSync('.env.local')) {
  require('dotenv').config({ path: '.env.local' });
} else {
  require('dotenv').config({ path: '.env' });
}

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const client = new Client({ connectionString });

async function resetMarketer() {
  try {
    await client.connect();
    console.log("⏳ Connected to database...");

    // 🚀 STEP 1: COMPLETELY DELETE THE OLD RECORD
    console.log("🗑️ Deleting old marketing record...");
    await client.query(`DELETE FROM "user" WHERE email = 'oktaconsoftware@gmail.com'`);
    console.log("✅ Old record deleted.");

    // 🚀 STEP 2: GENERATE THE PERFECT HASH FOR '12345678'
    console.log("🔐 Generating fresh password hash...");
    const passwordHash = bcrypt.hashSync("12345678", 10);

    // 🚀 STEP 3: INSERT THE BRAND NEW RECORD
    const insertQuery = `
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
        'Marketing Team', 
        'oktaconsoftware@gmail.com', 
        '${passwordHash}', 
        'marketing', 
        true, 
        NOW()
      );
    `;

    await client.query(insertQuery);
    console.log("🎉 SUCCESS! Fresh marketing user created. You can now log in with password: 12345678");

  } catch (err) {
    console.error("❌ Error resetting marketing user:", err.message);
  } finally {
    await client.end();
  }
}

resetMarketer();
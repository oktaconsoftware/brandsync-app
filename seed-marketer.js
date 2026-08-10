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

    // Start database transaction
    await client.query('BEGIN');

    // 🚀 STEP 1: COMPLETELY DELETE OLD RECORDS FROM BOTH TABLES
    console.log("🗑️ Deleting old marketing records...");
    try {
      await client.query(`DELETE FROM marketers WHERE email = 'oktaconsoftware@gmail.com'`);
    } catch (e) {
      // Ignored if marketers table needs a moment or has a cascading delete setup
    }
    await client.query(`DELETE FROM "user" WHERE email = 'oktaconsoftware@gmail.com'`);
    console.log("✅ Old records deleted.");

    // 🚀 STEP 2: GENERATE THE PERFECT HASH FOR '12345678'
    console.log("🔐 Generating fresh password hash...");
    const passwordHash = bcrypt.hashSync("12345678", 10);

    // 🚀 STEP 3: INSERT INTO THE "user" TABLE FIRST & CAPTURE THE ID
    console.log("👤 Creating base user record...");
    const userResult = await client.query(`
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
      ) RETURNING id;
    `);

    const userId = userResult.rows[0].id;

    // 🚀 STEP 4: INSERT INTO THE "marketers" TABLE USING THAT USER ID
    console.log("📊 Creating marketer profile record...");
    await client.query(`
      INSERT INTO marketers (
        "id", 
        "user_id", 
        "name", 
        "email", 
        "password_hash", 
        "role", 
        "onboarded", 
        "profit_sharing_percentage", 
        "created_at"
      ) VALUES (
        gen_random_uuid(), 
        $1, 
        'Marketing Team', 
        'oktaconsoftware@gmail.com', 
        $2, 
        'marketing', 
        true, 
        0, 
        NOW()
      );
    `, [userId, passwordHash]);

    await client.query('COMMIT');
    console.log("🎉 SUCCESS! Fresh marketing user and marketer profile created. It will now show up in your marketers table list!");

  } catch (err) {
    await client.query('ROLLBACK');
    console.error("❌ Error resetting marketing user:", err.message);
  } finally {
    await client.end();
  }
}

resetMarketer();
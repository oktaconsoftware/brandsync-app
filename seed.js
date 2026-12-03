
const { Client } = require('pg');
const fs = require('fs');
const bcrypt = require('bcrypt');

// 1. Load environment variables
if (fs.existsSync('.env.local')) {
  require('dotenv').config({ path: '.env.local' });
} else {
  require('dotenv').config({ path: '.env' });
}

// 2. Get database connection string
const connectionString =
  process.env.DATABASE_URL || process.env.POSTGRES_URL;

if (!connectionString) {
  console.error(
    'ERROR: DATABASE_URL or POSTGRES_URL not found in environment files!'
  );
  process.exit(1);
}

const client = new Client({ connectionString });

async function seedAdmin() {
  try {
    await client.connect();

    console.log('Connected to database. Seeding Admin user...');

    // 3. Hash the password securely
    const passwordHash = await bcrypt.hash('12345678', 10);

    // 4. Insert or update the admin user
    const query = `
      INSERT INTO "user" (
        "id",
        "name",
        "email",
        "password_hash",
        "role",
        "onboarded",
        "created_at"
      )
      VALUES (
        gen_random_uuid(),
        $1,
        $2,
        $3,
        $4,
        $5,
        NOW()
      )
      ON CONFLICT ("email")
      DO UPDATE SET
        "password_hash" = EXCLUDED."password_hash",
        "role" = 'admin',
        "onboarded" = true;
    `;

    await client.query(query, [
      'Super Admin',
      'admin@brandsync.com',
      passwordHash,
      'admin',
      true
    ]);

    console.log('Admin user seeded successfully!');
    console.log('Email: admin@brandsync.com');
    console.log('Password: 12345678');

  } catch (err) {
    console.error('Error seeding admin:', err.message);
    process.exitCode = 1;
  } finally {
    if (client) {
      await client.end().catch(() => {});
      console.log('Database connection closed.');
    }
  }
}

seedAdmin();

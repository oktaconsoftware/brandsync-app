import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import {
  pgTable,
  integer,
  varchar,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';
import { eq } from 'drizzle-orm';
import dotenv from 'dotenv';

dotenv.config();

const plans = pgTable('plans', {
  id: integer('id')
    .primaryKey()
    .generatedByDefaultAsIdentity(),

  planName: varchar('plan_name', {
    length: 50,
  })
    .notNull()
    .unique(),

  halfyearlyPrice: integer('half_yearly_price')
    .notNull()
    .default(2994),

  yearlyPrice: integer('yearly_price')
    .notNull()
    .default(5988),

  biennialPrice: integer('biennial_price')
    .notNull()
    .default(11976),

  triennialPrice: integer('triennial_price')
    .notNull()
    .default(17964),

  isActive: boolean('is_active')
    .default(true),

  updatedAt: timestamp('updated_at')
    .defaultNow()
    .notNull(),
});

async function seedNewPlan() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error('DATABASE_URL is missing.');
    process.exit(1);
  }

  console.log('Connecting to local PostgreSQL...');

  const client = postgres(connectionString, {
    max: 1,
    connect_timeout: 10,
  });

  const db = drizzle(client);

  try {
    // Test connection
    await client`SELECT 1`;

    console.log('Database connected successfully.');

    // Check Smart plan
    const existingPlan = await db
      .select()
      .from(plans)
      .where(eq(plans.planName, 'Smart'))
      .limit(1);

    if (existingPlan.length > 0) {
      console.log("'Smart' plan already exists.");
      console.log(existingPlan[0]);
      return;
    }

    // Insert Smart plan
    const result = await db
      .insert(plans)
      .values({
        planName: 'Smart',
        halfyearlyPrice: 2994,
        yearlyPrice: 5988,
        biennialPrice: 11976,
        triennialPrice: 17964,
        isActive: true,
        updatedAt: new Date(),
      })
      .returning();

    console.log('');
    console.log('====================================');
    console.log('Smart plan created successfully!');
    console.log('====================================');
    console.log(result[0]);
  } catch (error) {
    console.error('');
    console.error('====================================');
    console.error('DATABASE ERROR');
    console.error('====================================');
    console.error(error);
  } finally {
    await client.end();
    console.log('Database connection closed.');
  }
}

seedNewPlan();
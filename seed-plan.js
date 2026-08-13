import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { pgTable, integer, varchar, boolean, timestamp } from 'drizzle-orm/pg-core';
import { eq, count } from 'drizzle-orm';
import * as dotenv from 'dotenv';

dotenv.config();

// Define the plans table reference matching your schema
const plans = pgTable("plans", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  planName: varchar("plan_name", { length: 50 }).notNull().unique(),
  monthlyPrice: integer("monthly_price").notNull().default(499),
  quarterlyPrice: integer("quarterly_price").notNull().default(1422),
  halfyearlyPrice: integer("half_yearly_price").notNull().default(2695),
  yearlyPrice: integer("yearly_price").notNull().default(5090),
  isActive: boolean("is_active").default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

async function seed() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("❌ DATABASE_URL is not set in environment variables.");
    process.exit(1);
  }

  console.log("Connecting to database...");
  const client = postgres(connectionString, { ssl: 'require', max: 1 });
  const db = drizzle(client);

  try {
    // Check if at least one plan is already present
    const existingPlansCount = await db.select({ count: count() }).from(plans);
    const totalPlans = Number(existingPlansCount[0]?.count || 0);

    if (totalPlans > 0) {
      console.log(`ℹ️ Plans table already contains ${totalPlans} record(s). Skipping seed.`);
    } else {
      console.log("🌱 Inserting default 'smart' plan...");
      await db.insert(plans).values({
        id: 1,
        planName: 'smart',
        monthlyPrice: 199,
        quarterlyPrice: 567,
        halfyearlyPrice: 1075,
        yearlyPrice: 2030,
        isActive: true,
        updatedAt: new Date('2026-08-10T16:29:35.283Z'),
      });
      console.log("✅ Default plan added successfully!");
    }
  } catch (error) {
    console.error("❌ Error seeding plans table:", error);
  } finally {
    await client.end();
    process.exit(0);
  }
}

seed();
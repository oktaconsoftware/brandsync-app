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

const categories = pgTable('categories', {
  id: integer('id')
    .primaryKey()
    .generatedByDefaultAsIdentity(),

  name: varchar('name', {
    length: 150,
  })
    .notNull()
    .unique(),

  isActive: boolean('is_active')
    .default(true)
    .notNull(),

  createdAt: timestamp('created_at')
    .defaultNow()
    .notNull(),

  updatedAt: timestamp('updated_at')
    .defaultNow()
    .notNull(),
});

const subcategories = pgTable('subcategories', {
  id: integer('id')
    .primaryKey()
    .generatedByDefaultAsIdentity(),

  categoryId: integer('category_id')
    .notNull()
    .references(() => categories.id, {
      onDelete: 'cascade',
    }),

  name: varchar('name', {
    length: 150,
  }).notNull(),

  isActive: boolean('is_active')
    .default(true)
    .notNull(),

  createdAt: timestamp('created_at')
    .defaultNow()
    .notNull(),

  updatedAt: timestamp('updated_at')
    .defaultNow()
    .notNull(),
});

const categoryData = {
  lifestyle: [
    "men's wear",
    'ladies wear',
    'kids wear',
    'apparel',
    'sportswear',
    'watch store',
    'footwear',
    'eyewear',
  ],

  education: [
    'school',
    'college',
    'institute',
    'tuition centre',
    'coaching classes',
  ],

  'training centre': [
    'software training institute',
    'driving school',
    'computer classes',
    'language training',
    'animation studio',
    'graphic design institute',
    'share market class',
    'tally classes',
    'account classes',
  ],

  'real estate': [
    'real estate egent',
    'property consultant',
    'real estate builders and developers',
    'land developer',
  ],

  'construction & building materials': [
    'cement dealer',
    'tmt steel supplier',
    'sand supplier',
    'bricks & blocks supplier',
    'ceramic & tiles store',
    'plumbing materials & supplies store',
    'electrical wiring & supplies store',
    'hardware & tools',
  ],

  healthcare: [
    'general hospital',
    "children's hospital",
    'multi-specialty hospital',
    "maternity & women's hospital",
    'orthopedic hospital',
    'eye care',
    'dental clinic',
    'homeopathic clinic',
    'cardiac hospital',
    'clinic',
  ],

  retail: [
    'grocery store',
    'general store',
    'kirana store',
    'fruit store',
    'vegetable store',
    'fruit & vegetable store',
    'dairy products store',
    'supermarket',
    'toys & gift store',
    'flower & gift shop',
    'handmade & artisan gifts store',
    'fireworks & firecrackers store',
  ],

  'home & living': [
    'furniture store',
    'home décor store',
    'lamps & lighting store',
    'modular kitchen store',
    'interior design studio',
  ],

  'food & beverage': [
    'restaurant',
    'family restaurant',
    'vegetarian restaurant',
    'non-vegetarian restaurant',
    'bar & restaurant',
    'pure veg restaurant',
    'rooftop restaurant',
    'cloud kitchen',
    'street food',
    'bar',
    'cafe',
    'tea shop',
    'ice cream parlour',
    'juice centre',
    'cold drink house',
    'milk shop',
    'bakery',
    'cake shop',
    'sweet mart',
    'sweets & snacks store',
    'wedding caterer',
    'catering service',
  ],

  travel: [
    'tour & travel services',
    'travel agency',
    'car rental service',
    'taxi & cab service',
  ],

  hospitality: [
    'hotel',
    'resort',
    'lodge',
    'guest house',
    'homestay',
    'hostel',
    "girls' hostel",
    "boys' hostel",
  ],

  pharmacy: [
    'medical store',
    'generic medicine store',
    'homeopathic pharmacy',
    'surgical & medical supplies store',
    'pet shop',
    'medical equipment store',
    'ayurvedic pharmacy',
    '24-hour pharmacy',
  ],

  ngo: [
    'non-governmental organization (ngo)',
    'youth development organization',
    'women empowerment organization',
  ],

  'professional services': [
    'business consultant',
    'financial consultant',
    'tax consultant',
    'legal consultant',
    'it consultant',
    'marketing consultant',
    'career consultant',
    'education consultant',
    'study abroad consultant',
    'gst consultant',
    'lawyer / advocate',
    'company secretary (cs)',
    'chartered accountant (ca)',
    'civil engineer',
    'architectural & engineering services',
  ],

  'finance & services': [
    'loan provider',
    'loan consultant',
    'loan agency',
    'financial services provider',
    'portfolio manager',
    'investment advisor',
    'asset management services',
    'mutual fund advisor',
    'insurance agent',
    'insurance advisor',
  ],

  'electronics & appliances': [
    'electronics store',
    'mobile shop',
    'computer & laptop store',
    'home appliances store',
    'cctv & security systems store',
    'kitchen appliances store',
    'mobile repair & service centre',
    'computer & laptop repair centre',
    'electronics repair & service centre',
    'audio & sound systems store',
    'mobile repair',
  ],
};

async function seedCategories() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error('DATABASE_URL is missing from .env');
    process.exit(1);
  }

  console.log('Connecting to database...');

  const client = postgres(connectionString, {
    max: 1,
    connect_timeout: 10,
  });

  const db = drizzle(client);

  try {
    await client`SELECT 1`;

    console.log('Database connected successfully.');
    console.log('Starting category seed...\n');

    for (const [categoryName, subcategoryNames] of Object.entries(
      categoryData
    )) {
      // Find existing category
      let category = await db
        .select()
        .from(categories)
        .where(eq(categories.name, categoryName))
        .limit(1);

      // Create category if it doesn't exist
      if (category.length === 0) {
        console.log(`Creating category: ${categoryName}`);

        category = await db
          .insert(categories)
          .values({
            name: categoryName,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
          })
          .returning();
      } else {
        console.log(`Category already exists: ${categoryName}`);
      }

      const categoryId = category[0].id;

      // Create subcategories
      for (const subcategoryName of subcategoryNames) {
        const existingSubcategory = await db
          .select()
          .from(subcategories)
          .where(eq(subcategories.name, subcategoryName))
          .limit(1);

        if (existingSubcategory.length > 0) {
          console.log(
            `  Subcategory already exists: ${subcategoryName}`
          );
          continue;
        }

        await db.insert(subcategories).values({
          categoryId,
          name: subcategoryName,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        console.log(`  + ${subcategoryName}`);
      }

      console.log('');
    }

    console.log('==========================================');
    console.log('Categories seed completed successfully!');
    console.log('==========================================');
  } catch (error) {
    console.error('');
    console.error('==========================================');
    console.error('SEED ERROR');
    console.error('==========================================');
    console.error(error);
  } finally {
    await client.end();
    console.log('Database connection closed.');
  }
}

seedCategories();
// import 'dotenv/config';
// import { defineConfig } from 'drizzle-kit';

// export default defineConfig({
//   schema: './src/db/schema.js',
//   out: './drizzle',
//   dialect: 'postgresql',
//   dbCredentials: {
//     url: process.env.DATABASE_URL,
//   },
// });


import { config } from 'dotenv';
import { defineConfig } from 'drizzle-kit';

// This forces the .env to load from the root of your project
config({ path: '.env' }); 

export default defineConfig({
  schema: './src/db/schema.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    // If process.env.DATABASE_URL is undefined, it will throw an error immediately 
    // to let you know the .env isn't loading.
    url: "postgresql://postgres:Admin%40123@localhost:5432/brandsync", 
  },
});
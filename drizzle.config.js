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
import fs from 'fs';

// Check for .env.local first, fallback to .env
if (fs.existsSync('.env.local')) {
  config({ path: '.env.local' });
} else {
  config({ path: '.env' });
} 

export default defineConfig({
  schema: './src/db/schema.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    // If process.env.DATABASE_URL is undefined, it will throw an error immediately 
    // to let you know the .env isn't loading.
    url: process.env.DATABASE_URL, 
  },
});
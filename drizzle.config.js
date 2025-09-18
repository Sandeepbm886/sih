import { config } from 'dotenv';
import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
config({path:".env.local"})
export default defineConfig({
  out: './drizzle',
  schema: './db/schema.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});

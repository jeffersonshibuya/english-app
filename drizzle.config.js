// Drizzle Kit: database versions for English Quest.
// The connection string comes from DATABASE_URL in a .env file on your computer (never in git).
import { defineConfig } from 'drizzle-kit'

try {
  process.loadEnvFile?.('.env')
} catch {
  // no .env file: DATABASE_URL must come from the environment
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './db/schema.js',
  out: './db/migrations',
  dbCredentials: { url: process.env.DATABASE_URL ?? '' },
  strict: true,
  verbose: true,
})

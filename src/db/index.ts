import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.js';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://quote:quote@localhost:5432/quote',
});

export const db = drizzle(pool, { schema });

export * from './schema.js';

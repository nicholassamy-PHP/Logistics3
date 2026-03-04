// ============================================================
// Neon Database Connection & User Table Setup
// ============================================================

import { neon } from '@neondatabase/serverless';

const DATABASE_URL = process.env.NETLIFY_DATABASE_URL || process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error('NETLIFY_DATABASE_URL (or DATABASE_URL) environment variable is required. Set it to your Neon connection string.');
}

export const sql = neon(DATABASE_URL);

// Initialize the users table if it doesn't exist
export async function initializeDatabase(): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    )
  `;
  console.log('✓ Database initialized (users table ready)');
}

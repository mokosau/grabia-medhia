// src/lib/db.ts
import 'dotenv/config';
import { Pool } from 'pg';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Vercel環境でSSL接続が必要な場合の設定
  // ssl: {
  //   rejectUnauthorized: false,
  // },
});

export const db = {
  query: (text: string, params?: any[]) => pool.query(text, params),
};

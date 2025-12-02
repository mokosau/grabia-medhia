// src/lib/db.ts
import 'dotenv/config';
import { Pool } from 'pg';

// Poolインスタンスを保持するシングルトン変数
let pool: Pool | undefined;

/**
 * データベース接続プールを取得します。
 * インスタンスが存在しない場合は新しく作成します（遅延初期化）。
 * @returns {Pool} pg.Poolのインスタンス
 */
function getPool(): Pool {
  if (!pool) {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not set');
    }

    console.log('Creating new database connection pool.');
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      // Vercel環境でSSL接続が必要な場合の設定を考慮
      // ssl: {
      //   rejectUnauthorized: false,
      // },
    });
  }
  return pool;
}

// 実際にエクスポートするdbオブジェクト
// クエリが実行されるたびにgetPoolを介してプールを取得する
export const db = {
  query: (text: string, params?: any[]) => {
    const pool = getPool();
    return pool.query(text, params);
  },
};

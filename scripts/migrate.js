// scripts/migrate.js
const { Pool } = require('pg');
require('dotenv').config({ path: '../.env' }); // ルートの.envを読む

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const createTables = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Collection Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "Collection" (
        "id" SERIAL PRIMARY KEY,
        "title" VARCHAR(255) NOT NULL,
        "description" TEXT,
        "coverImageUrl" VARCHAR(255) NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Image Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "Image" (
        "id" SERIAL PRIMARY KEY,
        "url" VARCHAR(255) NOT NULL,
        "altText" TEXT,
        "order" INTEGER DEFAULT 0,
        "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        "collectionId" INTEGER NOT NULL REFERENCES "Collection"("id") ON DELETE CASCADE
      );
    `);

    // Tag Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "Tag" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR(255) NOT NULL UNIQUE
      );
    `);

    // TagsOnCollections Table (Many-to-Many)
    await client.query(`
      CREATE TABLE IF NOT EXISTS "TagsOnCollections" (
        "collectionId" INTEGER NOT NULL REFERENCES "Collection"("id") ON DELETE CASCADE,
        "tagId" INTEGER NOT NULL REFERENCES "Tag"("id") ON DELETE CASCADE,
        "assignedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY ("collectionId", "tagId")
      );
    `);

    await client.query('COMMIT');
    console.log('Tables created successfully!');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error creating tables:', error);
  } finally {
    client.release();
  }
};

createTables().finally(() => pool.end());

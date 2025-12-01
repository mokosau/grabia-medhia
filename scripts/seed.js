// scripts/seed.js
const { Pool } = require('pg');
require('dotenv').config({ path: '../.env' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const seedDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // --- タグの作成 ---
    const tag1 = await client.query(`INSERT INTO "Tag" (name) VALUES ('乃木坂46') ON CONFLICT (name) DO UPDATE SET name = '乃木坂46' RETURNING id;`);
    const tag2 = await client.query(`INSERT INTO "Tag" (name) VALUES ('櫻坂46') ON CONFLICT (name) DO UPDATE SET name = '櫻坂46' RETURNING id;`);
    const tag3 = await client.query(`INSERT INTO "Tag" (name) VALUES ('日向坂46') ON CONFLICT (name) DO UPDATE SET name = '日向坂46' RETURNING id;`);

    // --- コレクション1の作成 ---
    const col1 = await client.query(
      `INSERT INTO "Collection" (title, description, "coverImageUrl") VALUES ($1, $2, $3) RETURNING id;`,
      ['夏、きらめいて。', '遠藤さくら、夏の思い出', '/images/collection1/cover.jpg']
    );
    await client.query(`INSERT INTO "TagsOnCollections" ("collectionId", "tagId") VALUES ($1, $2);`, [col1.rows[0].id, tag1.rows[0].id]);
    await client.query(
      `INSERT INTO "Image" (url, "altText", "order", "collectionId") VALUES
        ('/images/collection1/01.jpg', 'Image 1', 1, $1),
        ('/images/collection1/02.jpg', 'Image 2', 2, $1),
        ('/images/collection1/03.jpg', 'Image 3', 3, $1);`,
      [col1.rows[0].id]
    );

    // --- コレクション2の作成 ---
    const col2 = await client.query(
      `INSERT INTO "Collection" (title, description, "coverImageUrl") VALUES ($1, $2, $3) RETURNING id;`,
      ['潮風のメロディー', '賀喜遥香、海辺のポートレート', '/images/collection2/cover.jpg']
    );
    await client.query(`INSERT INTO "TagsOnCollections" ("collectionId", "tagId") VALUES ($1, $2);`, [col2.rows[0].id, tag1.rows[0].id]);
    await client.query(
      `INSERT INTO "Image" (url, "altText", "order", "collectionId") VALUES
        ('/images/collection2/01.jpg', 'Image 1', 1, $1),
        ('/images/collection2/02.jpg', 'Image 2', 2, $1);`,
      [col2.rows[0].id]
    );

    // --- コレクション3の作成 ---
    const col3 = await client.query(
      `INSERT INTO "Collection" (title, description, "coverImageUrl") VALUES ($1, $2, $3) RETURNING id;`,
      ['静寂の光', '田村保乃、光と影のコントラスト', '/images/collection3/cover.jpg']
    );
    await client.query(`INSERT INTO "TagsOnCollections" ("collectionId", "tagId") VALUES ($1, $2);`, [col3.rows[0].id, tag2.rows[0].id]);
    await client.query(
      `INSERT INTO "Image" (url, "altText", "order", "collectionId") VALUES
        ('/images/collection3/01.jpg', 'Image 1', 1, $1),
        ('/images/collection3/02.jpg', 'Image 2', 2, $1),
        ('/images/collection3/03.jpg', 'Image 3', 3, $1),
        ('/images/collection3/04.jpg', 'Image 4', 4, $1);`,
      [col3.rows[0].id]
    );


    await client.query('COMMIT');
    console.log('Database seeded successfully!');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error seeding database:', error);
  } finally {
    client.release();
  }
};

seedDatabase().finally(() => pool.end());

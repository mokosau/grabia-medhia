// src/lib/data.ts
import { db } from './db';
import { Collection, Tag } from '@/types/data';

// 型定義は別途 src/types/data.ts で行う

export async function getCollectionById(id: number): Promise<Collection | null> {
  try {
    const collectionQuery = `
      SELECT
        c.id,
        c.title,
        c.description
      FROM "Collection" c
      WHERE c.id = $1;
    `;
    const collectionResult = await db.query(collectionQuery, [id]);

    if (collectionResult.rows.length === 0) {
      return null;
    }

    const imagesQuery = `
      SELECT id, url, "altText", "order"
      FROM "Image"
      WHERE "collectionId" = $1
      ORDER BY "order" ASC;
    `;
    const imagesResult = await db.query(imagesQuery, [id]);

    const collection = {
      ...collectionResult.rows[0],
      images: imagesResult.rows,
      tags: [], // 詳細ページではタグは不要なら空配列のまま
    };

    return collection;
  } catch (error) {
    console.error(`Failed to fetch collection with id ${id}:`, error);
    throw new Error('Failed to fetch collection.');
  }
}

export async function getCollectionsByTagName(tagName: string): Promise<Collection[]> {
  try {
    const query = `
      SELECT
        c.id,
        c.title,
        c.description,
        c."coverImageUrl",
        COALESCE(
          (
            SELECT JSON_AGG(tags_agg.*)
            FROM (
              SELECT t_inner.id, t_inner.name
              FROM "Tag" t_inner
              JOIN "TagsOnCollections" toc_inner ON t_inner.id = toc_inner."tagId"
              WHERE toc_inner."collectionId" = c.id
            ) AS tags_agg
          ),
          '[]'::json
        ) AS tags
      FROM "Collection" c
      JOIN "TagsOnCollections" toc ON c.id = toc."collectionId"
      JOIN "Tag" t ON toc."tagId" = t.id
      WHERE t.name = $1
      GROUP BY c.id
      ORDER BY c."createdAt" DESC;
    `;
    const result = await db.query(query, [tagName]);

    const collections = result.rows.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      coverImageUrl: row.coverImageUrl,
      tags: row.tags as Tag[],
    }));

    return collections;
  } catch (error) {
    console.error(`Failed to fetch collections for tag ${tagName}:`, error);
    throw new Error('Failed to fetch collections by tag.');
  }
}

export async function getAllTags(): Promise<Tag[]> {
  try {
    const query = `SELECT id, name FROM "Tag" ORDER BY name ASC;`;
    const result = await db.query(query);
    return result.rows;
  } catch (error) {
    console.error('Failed to fetch tags:', error);
    throw new Error('Failed to fetch tags.');
  }
}

export async function getCollections(): Promise<Collection[]> {
  try {
    const query = `
      SELECT
        c.id,
        c.title,
        c.description,
        c."coverImageUrl",
        COALESCE(
          (
            SELECT JSON_AGG(tags_agg.*)
            FROM (
              SELECT t.id, t.name
              FROM "Tag" t
              JOIN "TagsOnCollections" toc ON t.id = toc."tagId"
              WHERE toc."collectionId" = c.id
            ) AS tags_agg
          ),
          '[]'::json
        ) AS tags
      FROM "Collection" c
      GROUP BY c.id
      ORDER BY c."createdAt" DESC;
    `;
    const result = await db.query(query);

    // SQLの結果をアプリケーションで使いやすい形式に変換
    const collections = result.rows.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      coverImageUrl: row.coverImageUrl,
      tags: row.tags as Tag[],
    }));

    return collections;
  } catch (error) {
    console.error('Failed to fetch collections:', error);
    // Vercelのデータキャッシュを利用することも考慮し、ここではエラーを投げる
    throw new Error('Failed to fetch collections.');
  }
}

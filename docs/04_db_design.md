# Phase 4: データベース設計

データベースのスキーマ定義は、`scripts/migrate.js` 内に記述されたSQLの `CREATE TABLE` 文によって管理されます。

## 1. ER図 (Mermaid形式)

```mermaid
erDiagram
    "Collection" }o--|| "Image" : "has"
    "Collection" }o--o{ "TagsOnCollections" : "has"
    "Tag" }o--o{ "TagsOnCollections" : "has"

    "Collection" {
        Int id PK
        String title
        String description
        String coverImageUrl
        DateTime createdAt
        DateTime updatedAt
    }

    "Image" {
        Int id PK
        String url
        String altText
        Int order
        Int collectionId FK
        DateTime createdAt
    }

    "Tag" {
        Int id PK
        String name UK
    }

    "TagsOnCollections" {
        Int collectionId FK
        Int tagId FK
        DateTime assignedAt
    }

```

## 2. スキーマ定義 (SQL DDL)

以下は、`scripts/migrate.js` ファイルで実行されるSQLのDDL（データ定義言語）です。

### Collection Table
```sql
CREATE TABLE IF NOT EXISTS "Collection" (
  "id" SERIAL PRIMARY KEY,
  "title" VARCHAR(255) NOT NULL,
  "description" TEXT,
  "coverImageUrl" VARCHAR(255) NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### Image Table
```sql
CREATE TABLE IF NOT EXISTS "Image" (
  "id" SERIAL PRIMARY KEY,
  "url" VARCHAR(255) NOT NULL,
  "altText" TEXT,
  "order" INTEGER DEFAULT 0,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  "collectionId" INTEGER NOT NULL REFERENCES "Collection"("id") ON DELETE CASCADE
);
```

### Tag Table
```sql
CREATE TABLE IF NOT EXISTS "Tag" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(255) NOT NULL UNIQUE
);
```

### TagsOnCollections Table (Many-to-Many)
```sql
CREATE TABLE IF NOT EXISTS "TagsOnCollections" (
  "collectionId" INTEGER NOT NULL REFERENCES "Collection"("id") ON DELETE CASCADE,
  "tagId" INTEGER NOT NULL REFERENCES "Tag"("id") ON DELETE CASCADE,
  "assignedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("collectionId", "tagId")
);
```

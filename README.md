# Gravure Collection

あなたのためのグラビア画像コレクションサイト。

## 概要

このプロジェクトは、Next.js 14 (App Router) を使用して構築された、モダンなグラビア画像ギャラリーサイトです。シンプルで美しいUI/UXを追求し、快適な画像閲覧体験を提供することを目的としています。

## 技術スタック

- **フレームワーク**: [Next.js](https://nextjs.org/) 14+ (App Router)
- **言語**: [TypeScript](https://www.typescriptlang.org/)
- **データベース**: [PostgreSQL](https://www.postgresql.org/) (Supabase)
- **DBクライアント**: [node-postgres (pg)](https://node-postgres.com/)
- **スタイリング**: [Tailwind CSS](https://tailwindcss.com/)
- **デプロイ**: [Vercel](https://vercel.com/)

## ローカルでのセットアップ手順

### 1. リポジトリのクローン

```bash
git clone https://github.com/your-username/gravure-collection.git
cd gravure-collection
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 環境変数の設定

プロジェクトのルートに `.env` ファイルを作成し、`.env.example` を参考にデータベースの接続情報を設定します。

```bash
cp .env.example .env
```

`.env` ファイルを開き、`DATABASE_URL` をあなたのPostgreSQLデータベースの接続文字列に書き換えてください。

```plaintext
# .env
DATABASE_URL="postgresql://user:password@host:port/database"
```

### 4. データベースのマイグレーション

以下のコマンドを実行して、データベースにテーブルを作成します。

```bash
npm run db:migrate
```

### 5. 初期データの投入 (任意)

サンプルデータをデータベースに投入するには、以下のコマンドを実行します。

```bash
npm run db:seed
```

### 6. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くと、アプリケーションが表示されます。

## Vercelへのデプロイ

1.  このリポジトリをあなたのGitHubアカウントにフォークします。
2.  [Vercel](https://vercel.com/new) にアクセスし、フォークしたリポジトリをインポートします。
3.  Vercelのプロジェクト設定で、環境変数 `DATABASE_URL` を設定します。
4.  デプロイを実行します。

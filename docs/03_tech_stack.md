# Phase 3: 技術スタック選定

プロジェクトの制約条件と開発効率を考慮し、以下の技術スタックを選定しました。

## 1. 技術スタック一覧

| カテゴリ | 技術 | 選定理由 |
| --- | --- | --- |
| **フロントエンド** | [Next.js](https://nextjs.org/) 14+ (App Router) | **必須要件**。Reactの最新機能（Server Componentsなど）を活用し、パフォーマンスと開発者体験を両立させるため。 |
| **言語** | [TypeScript](https://www.typescriptlang.org/) (strict mode) | **必須要件**。型安全性を確保し、大規模になってもコードの保守性を高めるため。 |
| **スタイリング** | [Tailwind CSS](https://tailwindcss.com/) | **必須要件**。ユーティリティファーストのアプローチにより、迅速なUI開発を実現するため。 |
| **バックエンド/DB** | [Supabase](https://supabase.com/) (PostgreSQL) | **ユーザー推奨**。PostgreSQLデータベース、ストレージ、認証、APIを統合的に提供するBaaS。バックエンド開発の工数を大幅に削減し、フロントエンド開発に集中できるため。 |
| **DBクライアント** | [node-postgres (pg)](https://node-postgres.com/) | シンプルで安定しており、Node.js環境におけるPostgreSQLの標準的なドライバー。ORMが引き起こす複雑な互換性の問題を避け、SQLを直接記述することでパフォーマンスを制御しやすくするため。 |
| **デプロイ** | [Vercel](https://vercel.com/) | **必須要件**。Next.jsの開発元であり、デプロイプロセスが非常にシンプル。Gitリポジトリと連携するだけでCI/CDが自動化されるため。 |

## 2. 技術スタック構成図 (Mermaid形式)

```mermaid
graph TD
    subgraph "Browser"
        A[Next.js Frontend]
    end

    subgraph "Vercel"
        B[Next.js Server<br>(App Router)]
    end

    subgraph "Supabase"
        C[PostgreSQL Database]
        D[Storage<br>(画像ファイル)]
    end

    A -- "HTTP Request" --> B
    B -- "`node-postgres` Client<br>(SQL Query)" --> C
    B -- "Image URL" --> A
    A -- "Image Request" --> D
```

### アーキテクチャ概要
1.  **ブラウザ**: ユーザーはNext.jsで構築されたフロントエンドにアクセスします。
2.  **Vercel**: アプリケーションはVercelにデプロイされます。Next.jsのApp Routerにより、サーバーサイドでのデータフェッチやレンダリングが行われます。
3.  **データフロー**:
    - Next.jsサーバーは、`node-postgres` クライアントを介してSupabaseのPostgreSQLデータベースにSQLクエリを発行し、コレクションや画像のメタデータを取得します。
    - サーバーは取得したデータを基にHTMLをレンダリングし、フロントエンドに返します。画像URLはSupabase Storageのものを参照します。
    - ブラウザは、Supabase Storageから直接画像ファイルを読み込んで表示します。
4.  **Supabase**: データベース管理と画像ファイルのホスティングを担当します。

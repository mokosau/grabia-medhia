// src/types/data.d.ts

// 他のファイルで import しなくてもグローバルに認識される

export type Tag = {
  id: number;
  name: string;
};

export type Image = {
  id: number;
  url: string;
  altText?: string | null;
  order: number;
};

export type Collection = {
  id: number;
  title: string;
  description?: string | null;
  coverImageUrl: string;
  images?: Image[]; // 詳細ページでロード
  tags: Tag[];
};

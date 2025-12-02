// src/app/tags/[name]/page.tsx
import { getCollectionsByTagName } from '@/lib/data';
import CollectionCard from '@/components/collection-card';
import { notFound } from 'next/navigation';

type Props = {
  params: { name: string };
};

export const revalidate = 60;

export async function generateMetadata({ params }: Props) {
  const tagName = decodeURIComponent(params.name);
  return {
    title: `タグ: ${tagName} | Gravure Collection`,
  };
}

export default async function TagPage({ params }: Props) {
  const tagName = decodeURIComponent(params.name);
  const collections = await getCollectionsByTagName(tagName);

  if (!collections) {
    // getCollectionsByTagName は空配列を返すので、基本的にはここには来ない
    notFound();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        タグ: <span className="text-pink-500">{tagName}</span>
      </h1>

      {collections.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500">このタグに該当するコレクションは見つかりませんでした。</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      )}
    </div>
  );
}

// src/app/page.tsx
import { getCollections } from '@/lib/data';
import CollectionCard from '@/components/collection-card';

export const revalidate = 60; // 60秒ごとにデータを再検証 (ISR)

export default async function HomePage() {
  const collections = await getCollections();

  if (!collections || collections.length === 0) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">No Collections Found</h2>
        <p className="text-gray-500">Please check back later.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {collections.map((collection) => (
        <CollectionCard key={collection.id} collection={collection} />
      ))}
    </div>
  );
}

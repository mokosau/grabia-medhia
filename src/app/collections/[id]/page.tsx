// src/app/collections/[id]/page.tsx
import { getCollectionById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';

type Props = {
  params: { id: string };
};

export const revalidate = 60;

export async function generateMetadata({ params }: Props) {
  const id = parseInt(params.id, 10);
  const collection = await getCollectionById(id);

  if (!collection) {
    return {
      title: 'Collection Not Found',
    };
  }

  return {
    title: `${collection.title} | Gravure Collection`,
    description: collection.description,
  };
}

export default async function CollectionPage({ params }: Props) {
  const id = parseInt(params.id, 10);
  if (isNaN(id)) {
    notFound();
  }

  const collection = await getCollectionById(id);

  if (!collection) {
    notFound();
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">{collection.title}</h1>
        {collection.description && (
          <p className="text-lg text-gray-600 mt-2">{collection.description}</p>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {collection.images?.map((image) => (
          <div key={image.id} className="relative aspect-square rounded-lg overflow-hidden">
            <Image
              src={image.url}
              alt={image.altText || collection.title}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

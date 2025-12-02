// src/components/collection-card.tsx
import type { Collection } from '@/types/data';
import Link from 'next/link';
import Image from 'next/image';

interface CollectionCardProps {
  collection: Collection;
}

const CollectionCard = ({ collection }: CollectionCardProps) => {
  return (
    <Link href={`/collections/${collection.id}`} className="group block">
      <div className="overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="relative aspect-[3/4]">
          <Image
            src={collection.coverImageUrl}
            alt={`Cover image for ${collection.title}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4 bg-white">
          <h3 className="text-lg font-semibold text-gray-800 truncate">{collection.title}</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {collection.tags.map((tag) => (
              <span key={tag.id} className="text-xs font-semibold bg-pink-100 text-pink-700 px-2 py-1 rounded-full">
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CollectionCard;

// src/components/header.tsx
import Link from 'next/link';
import { getAllTags } from '@/lib/data';
import type { Tag } from '@/types/data';

const Header = async () => {
  const tags = await getAllTags();

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-800 tracking-wider">
            <Link href="/" className="hover:text-pink-500 transition-colors">
              Gravure Collection
            </Link>
          </h1>
          <nav>
            <ul className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
              <li>
                <Link href="/collections" className="text-sm sm:text-base text-gray-600 hover:text-pink-500 font-semibold">
                  All Collections
                </Link>
              </li>

              {tags && tags.length > 0 && (
                <>
                  <li className="hidden sm:block">|</li>
                  {tags.map((tag) => (
                    <li key={tag.id}>
                      <Link
                        href={`/tags/${tag.name}`}
                        className="text-sm sm:text-base text-gray-600 hover:text-pink-500"
                      >
                        {tag.name}
                      </Link>
                    </li>
                  ))}
                </>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

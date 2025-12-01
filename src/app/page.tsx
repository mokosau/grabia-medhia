// src/app/page.tsx (New Landing Page)
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20">
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 tracking-tight">
        心揺さぶる、一瞬を。
      </h1>
      <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-600">
        Gravure Collectionは、厳選されたグラビアアイドルの高品質な画像を、
        <br />
        最も美しく、最も快適な体験でお届けするサイトです。
      </p>
      <div className="mt-8">
        <Link
          href="/collections"
          className="inline-block px-8 py-4 bg-pink-500 text-white font-semibold rounded-lg shadow-md hover:bg-pink-600 transition-colors duration-300 transform hover:scale-105"
        >
          コレクションを見る
        </Link>
      </div>
    </div>
  );
}

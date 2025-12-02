// src/app/loading.tsx
const SkeletonCard = () => (
  <div className="group block">
    <div className="overflow-hidden rounded-lg shadow-lg">
      <div className="relative aspect-[3/4] bg-gray-200 animate-pulse"></div>
      <div className="p-4 bg-white">
        <div className="h-5 w-3/4 bg-gray-200 rounded animate-pulse mb-3"></div>
        <div className="flex flex-wrap gap-2">
          <div className="h-4 w-1/4 bg-gray-200 rounded-full animate-pulse"></div>
          <div className="h-4 w-1/4 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  </div>
);

export default function Loading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}

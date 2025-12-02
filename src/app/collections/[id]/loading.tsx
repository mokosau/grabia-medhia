// src/app/collections/[id]/loading.tsx
const SkeletonImage = () => (
  <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-200 animate-pulse"></div>
);

export default function Loading() {
  return (
    <div>
      <div className="text-center mb-8">
        <div className="h-10 w-1/2 bg-gray-200 rounded animate-pulse mx-auto"></div>
        <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, index) => (
          <SkeletonImage key={index} />
        ))}
      </div>
    </div>
  );
}

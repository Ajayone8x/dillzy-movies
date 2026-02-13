import { SkeletonGrid } from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <div className="min-h-screen bg-mesh">
      <div className="max-w-7xl mx-auto px-4 pt-32 pb-8">
        <div className="text-center mb-12">
          <div className="h-16 shimmer rounded-lg max-w-md mx-auto mb-4" />
          <div className="h-6 shimmer rounded-lg max-w-sm mx-auto" />
        </div>
        <SkeletonGrid count={24} />
      </div>
    </div>
  );
}

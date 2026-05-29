export default function SkeletonCard() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-square shimmer" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-16 shimmer rounded" />
        <div className="h-4 w-3/4 shimmer rounded" />
        <div className="h-3 w-24 shimmer rounded" />
        <div className="h-5 w-1/2 shimmer rounded" />
        <div className="h-10 shimmer rounded-xl" />
      </div>
    </div>
  );
}

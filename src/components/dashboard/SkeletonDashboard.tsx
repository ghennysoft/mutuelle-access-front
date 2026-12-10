export function SkeletonDashboard() {
  return (
    <div className="p-6 space-y-6 mx-auto animate-pulse">
      {/* Titre */}
      <div className="h-8 w-64 bg-muted rounded" />

      {/* Hero */}
      <div className="h-48 bg-muted rounded-2xl" />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 bg-muted rounded-2xl" />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-96 bg-muted rounded-2xl" />
        <div className="h-96 bg-muted rounded-2xl" />
      </div>

      {/* Table */}
      <div className="h-64 bg-muted rounded-2xl" />
    </div>
  );
}
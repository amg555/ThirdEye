

export function Skeleton({ className = '', height = 'h-4' }: { className?: string; height?: string }) {
  return <div className={`skeleton ${height} rounded ${className}`} />;
}

export function AnalystCardSkeleton() {
  return (
    <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
      <div className="flex items-center gap-3 mb-4">
        <Skeleton height="h-10" className="w-10 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton height="h-4" className="w-32" />
          <Skeleton height="h-3" className="w-48" />
        </div>
        <Skeleton height="h-6" className="w-20 rounded-full" />
      </div>
      <div className="space-y-2">
        <Skeleton height="h-3" className="w-full" />
        <Skeleton height="h-3" className="w-4/5" />
        <Skeleton height="h-3" className="w-3/5" />
      </div>
    </div>
  );
}

export function TranscriptSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex gap-4">
          <Skeleton height="h-6" className="w-24 shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton height="h-4" className="w-full" />
            <Skeleton height="h-4" className={`w-${['full', '4/5', '3/4', '2/3'][i % 4]}`} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProfileCardSkeleton() {
  return (
    <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4 min-w-[200px]">
      <div className="flex items-center gap-3 mb-3">
        <Skeleton height="h-12" className="w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton height="h-4" className="w-24" />
          <Skeleton height="h-3" className="w-16" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton height="h-3" className="w-full" />
        <Skeleton height="h-3" className="w-3/4" />
      </div>
    </div>
  );
}

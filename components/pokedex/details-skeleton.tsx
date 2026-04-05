export function DetailsSkeleton() {
  return (
    <section className="surface-card overflow-hidden">
      <div className="h-32 animate-pulse bg-gradient-to-r from-violet-500 to-pink-400" />
      <div className="grid gap-8 p-6 lg:grid-cols-2 lg:p-8">
        <div className="space-y-6">
          <div className="rounded-[32px] bg-slate-50 p-6">
            <div className="mx-auto aspect-square max-w-sm animate-pulse rounded-full bg-slate-200" />
          </div>
          <div className="flex gap-2">
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="h-8 w-20 animate-pulse rounded-full bg-slate-200" />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-24 animate-pulse rounded-[24px] bg-slate-100" />
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="h-72 animate-pulse rounded-[28px] bg-slate-100" />
          <div className="h-52 animate-pulse rounded-[28px] bg-slate-100" />
        </div>
      </div>
    </section>
  );
}

export function GridSkeleton() {
  return (
    <section className="surface-card p-4 sm:p-6">
      <div className="mb-6 flex flex-col gap-3 border-b border-slate-200 pb-5">
        <div className="h-8 w-52 animate-pulse rounded-full bg-slate-200" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded-full bg-slate-100" />
      </div>

      <div className="grid-shell">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="rounded-3xl bg-slate-100 p-4">
              <div className="aspect-square animate-pulse rounded-2xl bg-slate-200" />
            </div>
            <div className="mt-4 space-y-2 text-center">
              <div className="mx-auto h-5 w-28 animate-pulse rounded-full bg-slate-200" />
              <div className="mx-auto h-4 w-16 animate-pulse rounded-full bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

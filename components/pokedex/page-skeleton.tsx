import { GridSkeleton } from './grid-skeleton';

export function PageSkeleton() {
  return (
    <main className="page-shell">
      <section className="surface-card overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50 px-6 py-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-6 w-40 animate-pulse rounded-full bg-slate-200" />
          <div className="h-10 w-56 animate-pulse rounded-full bg-slate-300" />
          <div className="h-4 w-full max-w-xl animate-pulse rounded-full bg-slate-100" />
          <div className="flex gap-3">
            <div className="h-11 w-32 animate-pulse rounded-full bg-slate-200" />
            <div className="h-11 w-32 animate-pulse rounded-full bg-slate-100" />
          </div>
        </div>
      </section>
      <GridSkeleton />
    </main>
  );
}

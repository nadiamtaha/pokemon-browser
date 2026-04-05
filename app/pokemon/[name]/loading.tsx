import { DetailsSkeleton } from '@/components/pokedex/details-skeleton';

export default function Loading() {
  return (
    <main className="page-shell">
      <DetailsSkeleton />
    </main>
  );
}

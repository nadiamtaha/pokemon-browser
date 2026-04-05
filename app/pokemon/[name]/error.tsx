"use client";

import { useEffect } from 'react';
import { ErrorState } from '@/components/ui/error-state';

export default function PokemonError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="page-shell min-h-screen justify-center">
      <ErrorState
        title="Unable to load Pokémon"
        description="We could not load this Pokémon's details right now."
        actionLabel="Try again"
        onAction={reset}
      />
    </main>
  );
}

"use client";

import { useEffect } from 'react';
import { ErrorState } from '@/components/ui/error-state';

export default function GlobalError({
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
        title="Something went wrong"
        description="The application hit an unexpected issue. Please try again."
        actionLabel="Retry"
        onAction={reset}
      />
    </main>
  );
}

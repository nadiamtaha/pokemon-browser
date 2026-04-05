"use client";

import { Suspense, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { PaginationView } from './pagination-view';
import { LoadMoreView } from './load-more-view';
import { GridSkeleton } from './grid-skeleton';
import { ErrorState } from '@/components/ui/error-state';
import { cn } from '@/lib/utils/cn';
import { FaBolt } from "react-icons/fa";
import { TbPokeball } from 'react-icons/tb';


const tabs = [
  { id: 'pagination', label: 'Page Controls' },
  { id: 'load-more', label: 'Infinite Scroll' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export function PokedexShell() {
  const [activeTab, setActiveTab] = useState<TabId>('pagination');

  return (
    <main className="page-shell">
      <section className="surface-card overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50">
        <div className="flex flex-col items-center gap-6 px-6 py-10 text-center sm:px-8">
       
          <div className="max-w-3xl space-y-3">
          <div className="flex items-center justify-center gap-3">
              <FaBolt  className="text-yellow-400 text-3xl" />
              <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Pokédex
              </h1>
            </div>
            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              Discover and explore Pokémon with two fully responsive browsing modes,
              resilient loading and error handling, and dedicated detail pages.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={cn(
                  'rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2',
                  activeTab === tab.id
                    ? 'bg-slate-950 text-white shadow-lg shadow-slate-900/20'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50',
                )}
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary
            onReset={reset}
            fallbackRender={({ resetErrorBoundary }) => (
              <ErrorState
                title="Unable to load this view"
                description="The request failed. Please retry to continue browsing Pokémon."
                actionLabel="Retry"
                onAction={resetErrorBoundary}
              />
            )}
          >
            <Suspense fallback={<GridSkeleton />}>
              {activeTab === 'pagination' ? <PaginationView /> : <LoadMoreView />}
            </Suspense>
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    </main>
  );
}

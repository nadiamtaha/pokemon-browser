"use client";

import { useState } from 'react';
import { keepPreviousData, useSuspenseQuery } from '@tanstack/react-query';
import { PokemonCard } from './pokemon-card';
import { getPokemonListQueryOptions } from '@/lib/queries/pokemon';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const PAGE_SIZE = 20;

export function PaginationView() {
  const [page, setPage] = useState(1);
  const totalCount = 1302;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const { data, isFetching } = useSuspenseQuery({
    ...getPokemonListQueryOptions(page),
  });

  const visiblePages = getVisiblePages(page, totalPages);

  return (
    <section className="surface-card p-4 sm:p-6">
      <div className="mb-6 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Pagination View</h2>
          <p className="mt-1 text-sm text-slate-600">
            Browse Pokémon in fixed pages with page controls, previous/next navigation,
            and resilient loading updates.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Page <span className="font-bold text-slate-950">{page}</span> of{' '}
          <span className="font-bold text-slate-950">{totalPages}</span>
          {isFetching ? (
            <span className="ml-2 inline-flex items-center rounded-full bg-slate-900 px-2 py-1 text-xs font-semibold text-white">
              Updating…
            </span>
          ) : null}
        </div>
      </div>

      <div className="grid-shell">
        {data.items.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <nav
          aria-label="Pagination controls"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            className="button-secondary"
            disabled={page === 1}
            onClick={() => setPage((current) => Math.max(current - 1, 1))}
          >
              <FaArrowLeft className="h-4 w-4" /> Previous
          </button>

          {visiblePages.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              aria-current={pageNumber === page ? 'page' : undefined}
              className={
                pageNumber === page ? 'button-primary min-w-11 px-4' : 'button-secondary min-w-11 px-4'
              }
              onClick={() => setPage(pageNumber)}
            >
              {pageNumber}
            </button>
          ))}

          <button
            type="button"
            className="button-secondary"
            disabled={page === totalPages}
            onClick={() => setPage((current) => Math.min(current + 1, totalPages))}
          >
            Next   <FaArrowRight className="h-4 w-4" />
          </button>
        </nav>

        <p className="text-sm text-slate-500">
          Showing {data.items.length} Pokémon on this page.
        </p>
      </div>
    </section>
  );
}

function getVisiblePages(currentPage: number, totalPages: number) {
  const pages = new Set<number>([1, totalPages, currentPage]);

  for (let index = currentPage - 2; index <= currentPage + 2; index += 1) {
    if (index > 1 && index < totalPages) {
      pages.add(index);
    }
  }

  return [...pages].sort((first, second) => first - second);
}

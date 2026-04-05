"use client";

import { useSuspenseInfiniteQuery } from '@tanstack/react-query';
import { PokemonCard } from './pokemon-card';
import { getPokemonNamesInfiniteQueryOptions } from '@/lib/queries/pokemon';

export function LoadMoreView() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useSuspenseInfiniteQuery(
    getPokemonNamesInfiniteQueryOptions(),
  );

  const allPokemon = data.pages.flatMap((page) => page.items);
  const uniquePokemon = Array.from(new Map(allPokemon.map((item) => [item.id, item])).values());

  return (
    <section className="surface-card bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50 p-4 sm:p-6">
      <div className="mb-6 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Load More View</h2>
          <p className="mt-1 text-sm text-slate-600">
            Incrementally append the next batch of Pokémon without duplicates or state
            conflicts.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-white/80 px-4 py-3 text-sm text-slate-600">
          Showing <span className="font-bold text-slate-950">{uniquePokemon.length}</span> Pokémon
        </div>
      </div>

      <div className="grid-shell">
        {uniquePokemon.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <button
          type="button"
          className="button-primary min-w-44"
          disabled={!hasNextPage || isFetchingNextPage}
          onClick={() => fetchNextPage()}
        >
          {isFetchingNextPage ? 'Loading more…' : hasNextPage ? 'Load More' : 'No More Pokémon'}
        </button>

        <p className="text-sm text-slate-500">
          {hasNextPage
            ? 'Keep going to append the next batch.'
            : 'You have reached the end of the Pokédex list.'}
        </p>
      </div>
    </section>
  );
}

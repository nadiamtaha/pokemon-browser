import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { fetchPokemonDetails, fetchPokemonList, fetchPokemonNamesPage } from '@/lib/api/pokemon';

export const pokemonQueryKeys = {
  list: (page: number) => ['pokemon', 'list', page] as const,
  infiniteList: () => ['pokemon', 'infinite-list'] as const,
  details: (name: string) => ['pokemon', 'details', name] as const,
};

export function getPokemonListQueryOptions(page: number) {
  return queryOptions({
    queryKey: pokemonQueryKeys.list(page),
    queryFn: () => fetchPokemonList(page),
  });
}

export function getPokemonNamesInfiniteQueryOptions() {
  return infiniteQueryOptions({
    queryKey: pokemonQueryKeys.infiniteList(),
    queryFn: ({ pageParam }) => fetchPokemonNamesPage({ pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset,
  });
}

export function getPokemonDetailsQueryOptions(name: string) {
  return queryOptions({
    queryKey: pokemonQueryKeys.details(name),
    queryFn: () => fetchPokemonDetails(name),
  });
}

import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { PokemonDetailsView } from '@/components/pokedex/pokemon-details-view';
import { getPokemonDetailsQueryOptions } from '@/lib/queries/pokemon';
import { formatPokemonName } from '@/lib/utils/format';

type PageProps = {
  params: Promise<{ name: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { name } = await params;

  return {
    title: `${formatPokemonName(name)} · Pokédex Browser`,
    description: `Details page for ${formatPokemonName(name)} including sprite, height, weight, types, stats, and abilities.`,
  };
}

export default async function PokemonDetailsPage({ params }: PageProps) {
  const { name } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery(getPokemonDetailsQueryOptions(name));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PokemonDetailsView pokemonName={name} />
    </HydrationBoundary>
  );
}

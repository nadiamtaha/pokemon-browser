"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useQueryClient } from '@tanstack/react-query';
import { getPokemonDetailsQueryOptions } from '@/lib/queries/pokemon';
import type { PokemonListItem } from '@/lib/types/pokemon';
import { formatPokemonId, formatPokemonName } from '@/lib/utils/format';

type Props = {
  pokemon: PokemonListItem;
};

export function PokemonCard({ pokemon }: Props) {
  const queryClient = useQueryClient();

  return (
    <Link
      href={`/pokemon/${pokemon.name}`}
      className="group rounded-[28px] border border-slate-200/90 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
      onMouseEnter={() => {
        queryClient.prefetchQuery(getPokemonDetailsQueryOptions(pokemon.name));
      }}
    >
      <div className="rounded-3xl bg-slate-50 p-4 transition group-hover:bg-slate-100">
        <div className="relative mx-auto aspect-square w-full max-w-40">
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            fill
            sizes="(max-width: 768px) 160px, 200px"
            className="object-contain transition duration-300 group-hover:scale-105"
            priority={pokemon.id <= 4}
          />
        </div>
      </div>

      <div className="pt-4 text-center">
        <h3 className="text-lg font-bold text-slate-950">{formatPokemonName(pokemon.name)}</h3>
        <p className="mt-1 text-sm font-medium text-slate-500">{formatPokemonId(pokemon.id)}</p>
      </div>
    </Link>
  );
}

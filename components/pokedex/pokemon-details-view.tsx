"use client";

import { Suspense } from 'react';
import Link from 'next/link';
import { ErrorBoundary } from 'react-error-boundary';
import { QueryErrorResetBoundary, useSuspenseQuery } from '@tanstack/react-query';
import { DetailsSkeleton } from './details-skeleton';
import { ErrorState } from '@/components/ui/error-state';
import { TypeBadge } from '@/components/ui/type-badge';
import { getPokemonDetailsQueryOptions } from '@/lib/queries/pokemon';
import { formatPokemonId, formatPokemonName, formatStatLabel, formatValue } from '@/lib/utils/format';
import { FaBolt } from 'react-icons/fa';

export function PokemonDetailsView({ pokemonName }: { pokemonName: string }) {
  return (
    <main className="page-shell">
      <Link href="/" className="button-secondary w-fit">
        ← Back to List
      </Link>

      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary
            onReset={reset}
            fallbackRender={({ resetErrorBoundary }) => (
              <ErrorState
                title="Could not load Pokémon details"
                description="Please retry to load the latest details."
                actionLabel="Retry"
                onAction={resetErrorBoundary}
              />
            )}
          >
            <Suspense fallback={<DetailsSkeleton />}>
              <PokemonDetailsContent pokemonName={pokemonName} />
            </Suspense>
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    </main>
  );
}

function PokemonDetailsContent({ pokemonName }: { pokemonName: string }) {
  const { data } = useSuspenseQuery(getPokemonDetailsQueryOptions(pokemonName));

  return (
    <section className="surface-card overflow-hidden">
      <div className="bg-gradient-to-r from-violet-600 to-pink-500 px-6 py-6 text-center text-white sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">Pokémon Profile</p>
       <div className="flex items-center justify-center gap-3">
                     <FaBolt  className="text-yellow-400 text-3xl" />
                     <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                       {formatPokemonName(data.name)}
                     </h1>
                   </div>
       
        <p className="mt-2 text-sm font-medium text-white/80">{formatPokemonId(data.id)}</p>
      </div>

      <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-8">
        <div className="space-y-6">
          <div className="rounded-[32px] bg-slate-50 p-6">
            <div className="mx-auto flex aspect-square max-w-sm items-center justify-center rounded-full bg-white p-4 shadow-inner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.image}
                alt={data.name}
                className="h-auto w-full max-w-72 object-contain"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {data.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <DetailMetric label="Height" value={`${formatValue(data.heightMeters)} m`} />
            <DetailMetric label="Weight" value={`${formatValue(data.weightKg)} kg`} />
            <DetailMetric label="Base Experience" value={`${data.baseExperience} XP`} />
            <DetailMetric label="Abilities" value={String(data.abilities.length)} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 p-5">
            <h2 className="text-xl font-bold text-slate-950">Base Stats</h2>

            <div className="mt-5 space-y-4">
              {data.stats.map((stat) => (
                <div key={stat.name} className="grid grid-cols-[100px_minmax(0,1fr)_48px] items-center gap-3">
                  <span className="text-sm font-semibold text-slate-700">
                    {formatStatLabel(stat.name)}
                  </span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-slate-900"
                      style={{ width: `${Math.min((stat.value / 150) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-right text-sm font-semibold text-slate-500">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 p-5">
            <h2 className="text-xl font-bold text-slate-950">Abilities</h2>
            <ul className="mt-4 space-y-3">
              {data.abilities.map((ability) => (
                <li
                  key={ability}
                  className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700"
                >
                  {formatPokemonName(ability)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailMetric({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-[24px] border border-slate-200 bg-white p-4">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-xl font-black text-slate-950">{value}</p>
    </article>
  );
}

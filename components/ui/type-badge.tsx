import { cn } from '@/lib/utils/cn';
import { formatPokemonName } from '@/lib/utils/format';

const typeStyles: Record<string, string> = {
  grass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  poison: 'bg-violet-100 text-violet-800 border-violet-200',
  fire: 'bg-orange-100 text-orange-800 border-orange-200',
  water: 'bg-sky-100 text-sky-800 border-sky-200',
  bug: 'bg-lime-100 text-lime-800 border-lime-200',
  normal: 'bg-slate-100 text-slate-800 border-slate-200',
  electric: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  ground: 'bg-amber-100 text-amber-800 border-amber-200',
  fairy: 'bg-pink-100 text-pink-800 border-pink-200',
  fighting: 'bg-red-100 text-red-800 border-red-200',
  psychic: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
  rock: 'bg-stone-100 text-stone-800 border-stone-200',
  ghost: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  ice: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  dragon: 'bg-purple-100 text-purple-800 border-purple-200',
  dark: 'bg-slate-200 text-slate-900 border-slate-300',
  steel: 'bg-zinc-100 text-zinc-800 border-zinc-200',
  flying: 'bg-blue-100 text-blue-800 border-blue-200',
};

export function TypeBadge({ type }: { type: string }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full border px-3 py-1.5 text-sm font-semibold',
        typeStyles[type] ?? 'bg-slate-100 text-slate-800 border-slate-200',
      )}
    >
      {formatPokemonName(type)}
    </span>
  );
}

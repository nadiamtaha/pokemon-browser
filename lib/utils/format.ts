export function formatPokemonName(value: string) {
  return value
    .split('-')
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(' ');
}

export function formatPokemonId(id: number) {
  return `#${String(id).padStart(4, '0')}`;
}

export function formatStatLabel(stat: string) {
  return stat
    .replace('special-', 'sp. ')
    .replace('-', ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

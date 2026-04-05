import { describe, expect, it } from 'vitest';
import { formatPokemonId, formatPokemonName, formatStatLabel, formatValue } from '@/lib/utils/format';

describe('format utilities', () => {
  it('formats pokemon names', () => {
    expect(formatPokemonName('mr-mime')).toBe('Mr Mime');
  });

  it('formats ids with zero padding', () => {
    expect(formatPokemonId(7)).toBe('#0007');
  });

  it('formats stat labels', () => {
    expect(formatStatLabel('special-attack')).toBe('Sp. Attack');
  });

  it('formats decimals', () => {
    expect(formatValue(8.5)).toBe('8.5');
  });
});

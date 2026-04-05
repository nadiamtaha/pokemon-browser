export type PokemonApiListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
};

export type PokemonApiDetailsResponse = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number | null;
  abilities: Array<{
    ability: {
      name: string;
    };
  }>;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
  sprites: {
    front_default: string | null;
    other: {
      ['official-artwork']: {
        front_default: string | null;
      };
    };
  };
};

export type PokemonListItem = {
  id: number;
  name: string;
  image: string;
};

export type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  items: PokemonListItem[];
};

export type PokemonNamePageResponse = {
  items: PokemonListItem[];
  nextOffset?: number;
};

export type PokemonDetails = {
  id: number;
  name: string;
  image: string;
  heightMeters: number;
  weightKg: number;
  baseExperience: number;
  types: string[];
  abilities: string[];
  stats: Array<{
    name: string;
    value: number;
  }>;
};

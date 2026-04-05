import { PAGE_SIZE } from '@/lib/constants/pokemon';
import type {
  PokemonApiDetailsResponse,
  PokemonApiListResponse,
  PokemonDetails,
  PokemonListItem,
  PokemonListResponse,
  PokemonNamePageResponse,
} from '@/lib/types/pokemon';

const API_BASE_URL = 'https://pokeapi.co/api/v2';

export async function fetchPokemonList(page: number): Promise<PokemonListResponse> {
  const offset = (page - 1) * PAGE_SIZE;
  const listData = await getJson<PokemonApiListResponse>(
    `${API_BASE_URL}/pokemon?limit=${PAGE_SIZE}&offset=${offset}`,
  );

  const details = await Promise.all(
    listData.results.map((pokemon) => getJson<PokemonApiDetailsResponse>(pokemon.url)),
  );

  return {
    count: listData.count,
    next: listData.next,
    previous: listData.previous,
    items: details.map(mapDetailsToListItem),
  };
}

export async function fetchPokemonNamesPage({
  pageParam = 0,
}: {
  pageParam?: number;
}): Promise<PokemonNamePageResponse> {
  const listData = await getJson<PokemonApiListResponse>(
    `${API_BASE_URL}/pokemon?limit=${PAGE_SIZE}&offset=${pageParam}`,
  );

  const details = await Promise.all(
    listData.results.map((pokemon) => getJson<PokemonApiDetailsResponse>(pokemon.url)),
  );

  return {
    items: details.map(mapDetailsToListItem),
    nextOffset: listData.next ? pageParam + PAGE_SIZE : undefined,
  };
}

export async function fetchPokemonDetails(id: number | string): Promise<PokemonDetails> {
  const data = await getJson<PokemonApiDetailsResponse>(`${API_BASE_URL}/pokemon/${id}`);

  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other['official-artwork'].front_default ??
      data.sprites.front_default ??
      '',
    heightMeters: data.height / 10,
    weightKg: data.weight / 10,
    baseExperience: data.base_experience ?? 0,
    types: data.types.map((type) => type.type.name),
    abilities: data.abilities.map((ability) => ability.ability.name),
    stats: data.stats.map((stat) => ({
      name: stat.stat.name,
      value: stat.base_stat,
    })),
  };
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
     cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

function mapDetailsToListItem(data: PokemonApiDetailsResponse): PokemonListItem {
  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other['official-artwork'].front_default ??
      data.sprites.front_default ??
      '',
  };
}

export interface PokemonListItem {
  id: number;
  name: string;
  types: string[];
}


export interface PokemonListResponse {
  pokemons: PokemonListItem[];
  nextOffset: number | null;
}

// Detalhe
export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonDetail {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
  stats: PokemonStat[];
}

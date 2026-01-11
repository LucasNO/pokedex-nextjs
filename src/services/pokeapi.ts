const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemonList(limit = 20, offset = 0) {
  const res = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
    { next: { revalidate: 3600 } } 
  );

  if (!res.ok) throw new Error("Erro ao buscar pokémons");

  return res.json();
}

export async function getPokemonByName(name: string) {
  const res = await fetch(`${BASE_URL}/pokemon/${name}`, {
    next: { revalidate: 86400 }, 
  });

  if (!res.ok) throw new Error("Pokémon não encontrado");

  return res.json();
}

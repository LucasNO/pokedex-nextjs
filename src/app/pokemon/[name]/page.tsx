import { PokemonTypeBadge } from "@/components/PokemonTypeBadge";
import { PokemonDetail } from "@/types/pokemon";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ name: string }>;
};

async function getPokemon(name: string): Promise<PokemonDetail> {
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name}`,
    {
      next: { revalidate: 86400 },
    }
  );

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Erro inesperado");
  }

  const data = await res.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other["official-artwork"].front_default,
    types: data.types.map((t: any) => t.type.name),
    height: data.height,
    weight: data.weight,
    stats: data.stats.map((s: any) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
  };
}


export default async function PokemonPage({ params }: PageProps) {
  const { name } = await params;

  const pokemon = await getPokemon(name);

  return (    
    <main className="min-h-screen bg-gray-100 flex justify-center py-12">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-8">
        <Link
          href="/pokemon"
          className="inline-flex items-center gap-2 text-sm
                     text-gray-600 hover:text-red-600 mb-6"
        >
          ← Voltar para Pokédex
        </Link>
        <main className="p-6 max-w-xl mx-auto">
          <h1 className="text-4xl font-extrabold text-center capitalize mb-4">
            {pokemon.name}
          </h1>

          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="mx-auto w-56 h-56"
          />

          <div className="flex justify-center gap-2 mt-4">
            {pokemon.types.map((type) => (
              <PokemonTypeBadge key={type} type={type} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8 text-center">
          <div className="bg-gray-100 rounded-xl p-4">
            <p className="text-sm text-gray-500">Altura</p>
            <p className="text-xl font-bold">{pokemon.height}</p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            <p className="text-sm text-gray-500">Peso</p>
            <p className="text-xl font-bold">{pokemon.weight}</p>
          </div>
        </div>
        </main>
      </div>
    </main>
  );
}

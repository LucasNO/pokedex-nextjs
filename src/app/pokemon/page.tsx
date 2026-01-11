async function getPokemons() {
  const res = await fetch("http://localhost:3000/api/pokemon");
  return res.json();
}

import { PokemonGrid } from "@/components/PokemonGrid";

export default function PokedexPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="max-w-7xl mx-auto px-6 py-10">
        <h1
          className="text-5xl font-black text-center mb-12
                     text-red-600 tracking-tight"
        >
          Pokédex
        </h1>

        <PokemonGrid />
      </section>
    </main>
  );
}




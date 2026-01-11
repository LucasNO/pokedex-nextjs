import { PokemonGrid } from "@/components/PokemonGrid";

export default function PokedexPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      <section className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-extrabold text-center mb-10">
          Pokédex
        </h1>

        <PokemonGrid />
      </section>
    </main>
  );
}

import Link from "next/link";
import { PokemonListItem } from "@/types/pokemon";
import { PokemonTypeBadge } from "./PokemonTypeBadge";

export function PokemonCard({ pokemon }: { pokemon: PokemonListItem }) {
  return (
    <Link
      href={`/pokemon/${pokemon.name}`}
      className="group bg-white rounded-2xl shadow
                 hover:shadow-xl transition p-4"
    >
      {/* Número */}
      <span className="text-xs text-gray-400 font-semibold">
        #{String(pokemon.id).padStart(3, "0")}
      </span>

      {/* Imagem */}
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
        alt={pokemon.name}
        className="mx-auto w-24 h-24 group-hover:scale-110 transition"

      />

      {/* Nome */}
      <p className="mt-2 text-center font-bold text-gray-900 capitalize">
        {pokemon.name}
      </p>

      {/* Tipos */}
      <div className="flex justify-center gap-1 mt-2">
        {pokemon.types.map((type) => (
          <PokemonTypeBadge key={type} type={type} />
        ))}
      </div>
    </Link>
  );
}

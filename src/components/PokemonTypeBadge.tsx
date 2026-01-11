import { typeColors } from "@/lib/pokemon";

export function PokemonTypeBadge({ type }: { type: string }) {
  return (
    <span
      className={`text-xs px-2 py-0.5 rounded text-white ${
        typeColors[type] ?? "bg-gray-400"
      }`}
    >
      {type}
    </span>
  );
}

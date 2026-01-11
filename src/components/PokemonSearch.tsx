"use client";

import { useState } from "react";
import { PokemonListItem } from "@/types/pokemon";

type Props = {
  onResult: (pokemon: PokemonListItem | null) => void;
};

export function PokemonSearch({ onResult }: Props) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!query.trim()) {
      onResult(null);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/pokemon/${query.toLowerCase()}`);

      if (!res.ok) {
        onResult(null);
        return;
      }

      const data = await res.json();

      onResult({
        id: data.id,
        name: data.name,
        types: data.types,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mb-10 flex gap-3">
      <input
        type="text"
        placeholder="Nome ou número (ex: Pikachu ou 25)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        className="flex-1 px-4 py-3 rounded-lg border border-gray-300
                   text-gray-900 bg-white shadow-sm
                   focus:ring-2 focus:ring-red-500 focus:outline-none"
      />

      <button
        onClick={handleSearch}
        disabled={loading}
        className="px-6 py-3 rounded-xl bg-red-600 text-white
                   font-bold tracking-wide
                   hover:bg-red-700 active:scale-95 transition
                   disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Buscando..." : "Buscar"}
      </button>
    </div>
  );
}

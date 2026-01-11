"use client";

import { useEffect, useRef, useState } from "react";
import { PokemonCard } from "./PokemonCard";
import { PokemonSearch } from "./PokemonSearch";
import { PokemonListItem } from "@/types/pokemon";

export function PokemonGrid() {
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [offset, setOffset] = useState<number | null>(0);
  const [loading, setLoading] = useState(false);
  const [searchResult, setSearchResult] = useState<PokemonListItem | null>(null);
  

  const loaderRef = useRef<HTMLDivElement>(null);

  async function loadPokemons() {
    if (loading || offset === null || searchResult) return;

    setLoading(true);

    const res = await fetch(`/api/pokemon?limit=20&offset=${offset}`);
    const data = await res.json();

    setPokemons((prev) => {
      const ids = new Set(prev.map((p) => p.id));
      const unique = data.results.filter(
        (p: PokemonListItem) => !ids.has(p.id)
      );
      return [...prev, ...unique];
    });

    setOffset(data.nextOffset);
    setLoading(false);
  }

  useEffect(() => {
    loadPokemons();
  }, []);

  useEffect(() => {
    if (!loaderRef.current || offset === null || searchResult) return;

    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && loadPokemons(),
      { rootMargin: "300px" }
    );

    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [offset, searchResult]);

  return (
    <>
      <PokemonSearch
        onResult={(pokemon) => {
          if (pokemon) {
            setSearchResult(pokemon);
          } else {
            setSearchResult(null);
            setPokemons([]);
            setOffset(0);
          }
        }}
      />

      <div className="grid gap-6
                grid-cols-2
                sm:grid-cols-3
                md:grid-cols-4
                lg:grid-cols-5
                xl:grid-cols-6">

        {(searchResult ? [searchResult] : pokemons).map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      {!searchResult && offset !== null && (
        <div ref={loaderRef} className="h-10" />
      )}

      {loading && (
        <p className="text-center mt-4 text-sm text-gray-500">
          Carregando...
        </p>
      )}
    </>
  );
}

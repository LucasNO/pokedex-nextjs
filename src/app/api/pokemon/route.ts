import { NextResponse } from "next/server";

const POKEAPI_BASE = "https://pokeapi.co/api/v2";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const limit = Number(searchParams.get("limit")) || 24;
    const offset = Number(searchParams.get("offset")) || 0;

    // 🔹 Busca lista básica
    const listRes = await fetch(
      `${POKEAPI_BASE}/pokemon?limit=${limit}&offset=${offset}`,
      {
        next: {
          revalidate: 60 * 60,
        },
      }
    );

    if (!listRes.ok) {
      throw new Error("Erro ao buscar lista de pokémons");
    }

    const listData = await listRes.json();

    const pokemons = await Promise.all(
      listData.results.map(async (pokemon: any, index: number) => {
        const id = offset + index + 1;

        const detailRes = await fetch(
          `${POKEAPI_BASE}/pokemon/${id}`,
          {
            next: {
              revalidate: 60 * 60,
            },
          }
        );

        if (!detailRes.ok) {
          throw new Error(`Erro ao buscar detalhes do pokémon ${id}`);
        }

        const detailData = await detailRes.json();

        return {
          id,
          name: pokemon.name,
          types: detailData.types.map((t: any) => t.type.name),
        };
      })
    );

    return NextResponse.json({
      results: pokemons,
      nextOffset: offset + limit,
    });
  } catch (error) {
    console.error("API /pokemon error:", error);

    return NextResponse.json(
      { error: "Erro interno ao buscar pokémons" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

export async function GET(
  _req: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;

  try {
    const res = await fetch(`${BASE_URL}/${name}`, {
      next: { revalidate: 86400 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Pokémon não encontrado" },
        { status: 404 }
      );
    }

    const data = await res.json();

    return NextResponse.json({
      id: data.id,
      name: data.name,
      image:
        data.sprites.other["official-artwork"].front_default ??
        data.sprites.front_default,
      types: data.types.map((t: any) => t.type.name),
      height: data.height,
      weight: data.weight,
      stats: data.stats.map((s: any) => ({
        name: s.stat.name,
        value: s.base_stat,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro interno" },
      { status: 500 }
    );
  }
}

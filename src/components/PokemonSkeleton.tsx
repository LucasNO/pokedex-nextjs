export function PokemonSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow p-4 animate-pulse">
      <div className="h-3 w-10 bg-gray-300 rounded mb-3" />

      <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-3" />

      <div className="h-4 w-24 bg-gray-300 rounded mx-auto mb-2" />

      <div className="flex justify-center gap-2">
        <div className="h-5 w-12 bg-gray-300 rounded-full" />
        <div className="h-5 w-12 bg-gray-300 rounded-full" />
      </div>
    </div>
  );
}

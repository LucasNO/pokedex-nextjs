"use client";

export default function Error({
  error,
}: {
  error: Error;
}) {
  return (
    <main className="p-6 text-center">
      <h1 className="text-2xl font-bold text-red-600">
        Algo deu errado
      </h1>
      <p className="mt-2 text-sm">{error.message}</p>
    </main>
  );
}

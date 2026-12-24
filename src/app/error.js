"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="bg-white text-black p-8 text-center">
      <h1 className="text-xl font-bold">We couldn&apos;t load this page.</h1>
      <button className="mt-4 underline" onClick={reset}>Try again</button>
    </main>
  );
}

import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 py-16">
      <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
          Product unavailable
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          We couldn&apos;t find that product
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
          It may have been removed or is no longer available. Browse the
          collection to find something else.
        </p>
        <Link
          href="/products"
          className="mt-7 inline-flex rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Browse products
        </Link>
      </section>
    </main>
  );
}

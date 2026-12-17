import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const allProducts = await db.select().from(products);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-48 left-1/3 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-2 md:gap-12 md:py-24 lg:gap-16 lg:px-8">
          <div className="max-w-xl">
            <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-300 sm:text-sm">
              Welcome to CommerceHub
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:mt-7 sm:text-5xl lg:text-6xl">
              Technology that
              <span className="block text-blue-400">moves you forward.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
              Discover quality electronics and accessories selected to make your
              everyday life better.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <Link
                href="#products"
                className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:px-7 sm:text-base"
              >
                Explore Products
              </Link>

              <Link
                href="/products"
                className="rounded-xl border border-slate-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7 sm:text-base"
              >
                Browse Store
              </Link>
            </div>
          </div>

          <div className="hidden md:flex md:justify-end">
            <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-blue-300/20 bg-gradient-to-br from-blue-500/20 to-indigo-500/5 shadow-2xl shadow-blue-900/30 lg:h-96 lg:w-96">
              <div className="absolute inset-4 rounded-full border border-dashed border-blue-300/20 lg:inset-6" />
              <div className="relative text-center">
                <span className="text-7xl text-blue-100 lg:text-8xl">⌘</span>
                <p className="mt-4 text-sm font-semibold tracking-[0.3em] text-blue-300">
                  COMMERCEHUB
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section
        id="products"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
              Our collection
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Explore Our Products
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Find the right technology for your everyday needs.
            </p>
          </div>

          <span className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm sm:text-sm">
            {allProducts.length} products available
          </span>
        </div>

        {allProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm sm:py-20">
            <h3 className="text-lg font-semibold text-slate-900 sm:text-xl">
              No products available yet
            </h3>
            <p className="mt-2 text-slate-500">
              Please check back later for new arrivals.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {allProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/70"
              >
                <div className="relative flex h-60 items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/50 p-6 sm:h-64">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={400}
                      loading="eager"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <p className="text-sm text-slate-400">Image unavailable</p>
                  )}

                  <span
                    className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
                      product.stock > 0
                        ? "bg-emerald-100 text-emerald-800 ring-1 ring-inset ring-emerald-600/10"
                        : "bg-red-100 text-red-800 ring-1 ring-inset ring-red-600/10"
                    }`}
                  >
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="line-clamp-2 min-h-14 text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="text-xl font-bold text-slate-950">
                      KSh {product.price}
                    </p>

                    <span className="text-right text-xs text-slate-500">
                      {product.stock} available
                    </span>
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-6 block w-full rounded-xl bg-slate-950 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

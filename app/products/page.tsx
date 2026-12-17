import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";
import Image from "next/image";
import Link from "next/link";
import { count, desc } from "drizzle-orm";

type ProductsPageProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

const PRODUCTS_PER_PAGE = 10;

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { page } = await searchParams;

  const requestedPage = Number(page);

  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const [totalResult] = await db.select({ total: count() }).from(products);

  const totalProducts = totalResult.total;

  const totalPages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);

  const safePage = Math.min(currentPage, Math.max(totalPages, 1));

  const offset = (safePage - 1) * PRODUCTS_PER_PAGE;

  const allProducts = await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt))
    .limit(PRODUCTS_PER_PAGE)
    .offset(offset);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
              Find your next favorite
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Our Products
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              Browse our available products.
            </p>
          </div>

          <span className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm sm:text-sm">
            {totalProducts} products
          </span>
        </div>

        {allProducts.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm sm:py-20">
            <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
              No products available yet
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
              Please check back later for new arrivals.
            </p>
          </div>
        ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {allProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/70"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50/50 p-5">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <p className="rounded-xl border border-dashed border-slate-300 bg-white/70 px-4 py-3 text-sm font-medium text-slate-400">
                    Image unavailable
                  </p>
                )}

                <span
                  className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
                    product.stock > 0
                      ? "bg-emerald-100 text-emerald-800 ring-emerald-600/10"
                      : "bg-red-100 text-red-800 ring-red-600/10"
                  }`}
                >
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="line-clamp-2 min-h-14 text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
                  {product.name}
                </h2>

                <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
                  {product.description || "No description available."}
                </p>

                <div className="mt-4 flex items-end justify-between gap-3">
                  <p className="text-xl font-bold text-slate-950">
                    KSh {product.price}
                  </p>
                  <span className="text-right text-xs text-slate-500">
                    {product.stock} available
                  </span>
                </div>

                <Link
                  href={`/products/${product.id}`}
                  className="mt-5 block w-full rounded-xl bg-slate-950 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Product pages"
            className="mt-10 flex items-center justify-center gap-3 sm:gap-4"
          >
            {safePage > 1 ? (
              <Link
                href={`/products?page=${safePage - 1}`}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Previous
              </Link>
            ) : (
              <span className="cursor-not-allowed rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-400">
                Previous
              </span>
            )}

            <span className="text-xs font-semibold text-slate-600 sm:text-sm">
              Page {safePage} of {totalPages}
            </span>

            {safePage < totalPages ? (
              <Link
                href={`/products?page=${safePage + 1}`}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Next
              </Link>
            ) : (
              <span className="cursor-not-allowed rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-400">
                Next
              </span>
            )}
          </nav>
        )}
      </section>
    </main>
  );
}

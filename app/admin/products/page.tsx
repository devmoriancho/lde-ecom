import Link from "next/link";
import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import Image from "next/image";
import DeleteProductButton from "./DeleteProductButton";

export default async function AdminProductsPage() {
  const allProducts = await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt));

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Catalog
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Manage Products
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Update product information, pricing, and available stock.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Add Product
        </Link>
      </div>

      {allProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
          <h2 className="text-xl font-bold text-slate-950">
            No products available
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Add your first product to start building the catalog.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {allProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/50 p-5">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <p className="rounded-xl border border-dashed border-slate-300 bg-white/70 px-4 py-3 text-sm text-slate-400">
                    Image unavailable
                  </p>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="line-clamp-2 text-lg font-bold text-slate-950">
                  {product.name}
                </h2>
                <p className="mt-3 text-lg font-bold tabular-nums text-slate-950">
                  KSh {product.price}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Stock: {product.stock}
                </p>
                {product.description && (
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                    {product.description}
                  </p>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  <Link
                    href={`/admin/products/${product.id}/edit`}
                    className="inline-flex rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Edit Product
                  </Link>
                  <DeleteProductButton productId={product.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

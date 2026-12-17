import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "./add-to-cart-button";

type ProductDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { id } = await params;

  const [product] = await db.select().from(products).where(eq(products.id, id));

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <span aria-hidden="true">&larr;</span>
          Back to products
        </Link>

        <div className="mt-6 grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12">
          {/* Product Image */}
          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white to-blue-50/60 p-6 shadow-sm sm:min-h-[440px] sm:p-10">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={600}
                className="h-[280px] w-full object-contain sm:h-[380px]"
                priority
              />
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 bg-white/70 px-5 py-4 text-sm font-medium text-slate-400">
                Image unavailable
              </p>
            )}
          </div>

          {/* Product Information */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
                product.stock > 0
                  ? "bg-emerald-100 text-emerald-800 ring-emerald-600/10"
                  : "bg-red-100 text-red-800 ring-red-600/10"
              }`}
            >
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-bold text-slate-950">
              KSh {product.price}
            </p>

            <div className="my-6 border-t border-slate-100" />

            <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
              {product.description || "No description available."}
            </p>

            <p className="mt-6 text-sm font-medium text-slate-500">
              {product.stock} available
            </p>

            <AddToCartButton
              productId={product.id}
              disabled={product.stock <= 0}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

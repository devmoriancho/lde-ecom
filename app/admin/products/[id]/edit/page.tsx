import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductEditForm from "./ProductEditForm";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product] = await db.select().from(products).where(eq(products.id, id));

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/admin/products"
        className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >
        &larr; Back to products
      </Link>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
        Catalog
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
        Edit Product
      </h1>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <ProductEditForm product={product} />
      </div>
    </main>
  );
}

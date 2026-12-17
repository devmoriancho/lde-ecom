import Link from "next/link";
import ProductForm from "./ProductForm";

export default function NewProductPage() {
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
        Add New Product
      </h1>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <ProductForm />
      </div>
    </main>
  );
}

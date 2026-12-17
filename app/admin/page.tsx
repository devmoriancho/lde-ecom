import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminPage() {
  const session = await auth();

  // 1. Check whether the user is logged in.
  if (!session?.user) {
    redirect("/login");
  }

  // 2. Check whether the logged-in user is an admin.
  if (session.user.role !== "admin") {
    redirect("/");
  }

  // 3. Only admins can reach this content.
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
        Store administration
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        Admin Dashboard
      </h1>
      <p className="mt-3 text-sm text-slate-600 sm:text-base">
        Welcome, {session.user.name}. Manage your store from here.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Link
          href="/admin/products"
          className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <p className="text-sm font-semibold text-blue-700">Catalog</p>
          <h2 className="mt-2 text-xl font-bold text-slate-950 transition-colors group-hover:text-blue-700">
            Manage Products
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Add products, update pricing and stock, or remove listings.
          </p>
          <span className="mt-5 inline-flex text-sm font-semibold text-slate-700">
            Open product management <span className="ml-2" aria-hidden="true">→</span>
          </span>
        </Link>

        <Link
          href="/admin/orders"
          className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <p className="text-sm font-semibold text-blue-700">Fulfillment</p>
          <h2 className="mt-2 text-xl font-bold text-slate-950 transition-colors group-hover:text-blue-700">
            Manage Orders
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Review customer orders, payment states, and delivery progress.
          </p>
          <span className="mt-5 inline-flex text-sm font-semibold text-slate-700">
            Open order management <span className="ml-2" aria-hidden="true">→</span>
          </span>
        </Link>
      </div>
    </main>
  );
}

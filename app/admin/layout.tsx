import { requireAdmin } from "@/lib/auth-guard";
import { logoutUser } from "../actions/auth";
import Link from "next/link";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/admin"
            className="text-xl font-extrabold tracking-tight text-slate-950"
          >
            Commerce<span className="text-blue-600">Hub.</span>
            <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Admin
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <nav
              aria-label="Admin navigation"
              className="flex flex-wrap items-center gap-1 text-sm font-semibold text-slate-600"
            >
              <Link
                href="/admin"
                className="rounded-lg px-3 py-2 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Dashboard
              </Link>
              <Link
                href="/admin/products"
                className="rounded-lg px-3 py-2 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Products
              </Link>
              <Link
                href="/admin/orders"
                className="rounded-lg px-3 py-2 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Orders
              </Link>
            </nav>

            <form action={logoutUser}>
              <button
                type="submit"
                className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>

      {children}
    </div>
  );
}

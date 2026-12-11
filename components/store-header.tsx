"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutUser } from "@/app/actions/auth";

type StoreHeaderProps = {
  user: {
    name?: string | null;
    role?: "customer" | "admin";
  } | null;
};

export default function StoreHeader({ user }: StoreHeaderProps) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-slate-950"
        >
          Commerce<span className="text-blue-600">Hub.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
          >
            Cart
          </Link>

          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="text-sm font-semibold text-blue-700"
                >
                  Admin
                </Link>
              )}

              <span className="hidden text-sm text-slate-600 lg:block">
                {user.name}
              </span>

              <form action={logoutUser}>
                <button
                  type="submit"
                  className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white"
                >
                  Logout
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type StoreFooterProps = {
  user: {
    role?: "customer" | "admin";
  } | null;
};

export default function StoreFooter({ user }: StoreFooterProps) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link href="/" className="text-2xl font-bold text-white">
            Commerce<span className="text-blue-500">Hub.</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            Discover quality products and enjoy a simple, convenient shopping
            experience.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white">Explore</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/products">Products</Link>
            </li>
            <li>
              <Link href="/cart">Shopping Cart</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white">Your Account</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {user ? (
              <>
                {user.role === "admin" && (
                  <li>
                    <Link href="/admin">Admin Dashboard</Link>
                  </li>
                )}
                <li>
                  <Link href="/orders">My Orders</Link>
                </li>
                <li>
                  <Link href="/profile">My Account</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/login">Login</Link>
                </li>
                <li>
                  <Link href="/register">Create Account</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-6 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} CommerceHub. All rights reserved.
      </div>
    </footer>
  );
}

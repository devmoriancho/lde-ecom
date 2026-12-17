import { auth } from "@/auth";
import { db } from "@/lib/db";
import { cartItems, products } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import Image from "next/image";
import QuantityControls from "./quantity-controls";
import RemoveCartItem from "./remove-cart-item";
import Link from "next/link";

export default async function CartPage() {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "customer") {
    redirect("/login");
  }

  const items = await db
    .select({
      id: cartItems.id,
      name: products.name,
      price: products.price,
      image: products.image,
      quantity: cartItems.quantity,
      stock: products.stock,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.userId, session.user.id));
  const cartTotal = items.reduce((total, item) => {
    return total + Number(item.price) * item.quantity;
  }, 0);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Your selections
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Shopping Cart
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm sm:px-12 sm:py-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Your cart is empty
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
              You haven&apos;t added any products to your cart yet.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-base"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">
            <div className="space-y-4 lg:col-span-2 lg:space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-start sm:gap-6 sm:p-5"
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={160}
                      height={160}
                      className="h-32 w-full rounded-xl bg-gradient-to-br from-slate-50 to-blue-50/50 p-3 object-contain sm:h-36 sm:w-36 sm:shrink-0"
                    />
                  ) : (
                    <div className="flex h-32 w-full items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-sm font-medium text-slate-400 sm:h-36 sm:w-36 sm:shrink-0">
                      Image unavailable
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h2 className="min-w-0 flex-1 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                        {item.name}
                      </h2>
                      <p className="shrink-0 text-base font-bold text-slate-950">
                        KSh {item.price}
                      </p>
                    </div>

                    <p className="mt-2 text-sm text-slate-500">
                      {item.stock} available
                    </p>

                    <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-4">
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Quantity
                        </p>
                        <QuantityControls
                          cartItemId={item.id}
                          quantity={item.quantity}
                          stock={item.stock}
                        />
                      </div>

                      <RemoveCartItem cartItemId={item.id} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-slate-950">Order Summary</h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between gap-4 text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-slate-900">
                    KSh {cartTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm text-slate-600">
                  <span>Shipping</span>
                  <span className="text-right">Calculated at checkout</span>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
                  <span className="text-lg font-bold text-slate-950">Total</span>

                  <span className="text-2xl font-bold tracking-tight text-slate-950">
                    KSh {cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 block w-full rounded-xl bg-blue-600 px-5 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-base"
              >
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

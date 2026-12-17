import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { cartItems, products } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import CheckoutForm from "./checkout-form";

export default async function CheckoutPage() {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "customer") {
    redirect("/login");
  }

  const items = await db
    .select({
      id: cartItems.id,
      name: products.name,
      price: products.price,
      quantity: cartItems.quantity,
      stock: products.stock,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.userId, session.user.id));

  if (items.length === 0) {
    redirect("/cart");
  }

  const cartTotal = items.reduce((total, item) => {
    return total + Number(item.price) * item.quantity;
  }, 0);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Almost there
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Checkout
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Complete your delivery details and choose how you&apos;d like to pay.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.75fr)] lg:gap-8">
          <CheckoutForm />

          <aside className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-slate-950">Order Summary</h2>

            <div className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-semibold tabular-nums text-slate-900">
                    KSh {(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-between gap-4 border-t border-slate-200 pt-4">
              <span className="text-base font-bold text-slate-950">Total</span>
              <span className="text-xl font-bold tabular-nums text-slate-950">
                KSh {cartTotal.toFixed(2)}
              </span>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Shipping is calculated at checkout.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}

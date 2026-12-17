import { auth } from "@/auth";
import { db } from "@/lib/db";
import { orders, orderItems } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "customer") {
    redirect("/login");
  }

  const customerOrders = await db
    .select()
    .from(orders)
    .where(eq(orders.userId, session.user.id))
    .orderBy(desc(orders.createdAt));

  const customerOrderItems = await db
    .select()
    .from(orderItems)
    .innerJoin(orders, eq(orderItems.orderId, orders.id))
    .where(eq(orders.userId, session.user.id));

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 sm:py-14">
      <section className="mx-auto max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
          Your account
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          My Orders
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
          View your previous purchases and order status.
        </p>

        {customerOrders.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm sm:py-16">
            <h2 className="text-xl font-bold text-slate-950">
              No orders yet
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Your purchases will appear here once you place an order.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {customerOrders.map((order) => (
              <article
                key={order.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-950">
                      Order #{order.id.slice(0, 8)}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-xl font-bold tabular-nums text-slate-950">
                      KSh{" "}
                      {Number(order.total).toLocaleString("en-KE", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <p className="mt-1 text-sm capitalize text-slate-500">
                      {order.paymentMethod.replaceAll("_", " ")}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      order.paymentStatus === "paid"
                        ? "bg-emerald-100 text-emerald-800"
                        : order.paymentStatus === "failed" ||
                            order.paymentStatus === "refunded"
                          ? "bg-red-100 text-red-800"
                          : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    Payment: {order.paymentStatus}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      order.status === "delivered"
                        ? "bg-emerald-100 text-emerald-800"
                        : order.status === "cancelled"
                          ? "bg-slate-200 text-slate-700"
                          : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    Order: {order.status}
                  </span>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h3 className="mb-3 text-sm font-semibold text-slate-700">
                    Items Ordered
                  </h3>

                  <div className="space-y-3">
                    {customerOrderItems
                      .filter((item) => item.order_items.orderId === order.id)
                      .map((item) => (
                        <div
                          key={item.order_items.id}
                          className="flex justify-between gap-4 text-sm"
                        >
                          <div className="min-w-0">
                            <p className="break-words font-medium text-slate-900">
                              {item.order_items.productName}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              Quantity: {item.order_items.quantity}
                            </p>
                          </div>

                          <p className="shrink-0 font-semibold tabular-nums text-slate-800">
                            KSh{" "}
                            {(
                              Number(item.order_items.unitPrice) *
                              item.order_items.quantity
                            ).toLocaleString("en-KE", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link
                    href={`/orders/${order.id}`}
                    className="inline-flex rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    View Order Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

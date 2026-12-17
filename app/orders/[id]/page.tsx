import { auth } from "@/auth";
import { db } from "@/lib/db";
import { orders, orderItems } from "@/lib/db/schema";
import { and, eq } from "drizzle-orm";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";

type OrderDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function OrderDetailsPage({ params }: OrderDetailsProps) {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "customer") {
    redirect("/login");
  }

  const { id } = await params;

  const [order] = await db
    .select()
    .from(orders)
    .where(and(eq(orders.id, id), eq(orders.userId, session.user.id)))
    .limit(1);

  if (!order) {
    notFound();
  }

  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id));

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <span aria-hidden="true">&larr;</span>
          Back to orders
        </Link>

        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Order details
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Order #{order.id.slice(0, 8)}
          </h1>
          <p className="mt-2 break-all text-sm text-slate-500">
            Reference: {order.id}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {/* Order Information */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-950">
              Order Information
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Order Date</dt>
                <dd className="text-right font-medium text-slate-900">
                  {new Date(order.createdAt).toLocaleDateString()}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Total</dt>
                <dd className="text-right font-bold tabular-nums text-slate-950">
                  KSh{" "}
                  {Number(order.total).toLocaleString("en-KE", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Payment Method</dt>
                <dd className="text-right font-medium capitalize text-slate-900">
                  {order.paymentMethod.replaceAll("_", " ")}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Payment Status</dt>
                <dd>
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
                    {order.paymentStatus}
                  </span>
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Order Status</dt>
                <dd>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      order.status === "delivered"
                        ? "bg-emerald-100 text-emerald-800"
                        : order.status === "cancelled"
                          ? "bg-slate-200 text-slate-700"
                          : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {order.status}
                  </span>
                </dd>
              </div>
            </dl>
          </section>

          {/* Delivery Information */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-950">
              Delivery Information
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">Name</dt>
                <dd className="text-right font-medium text-slate-900">
                  {order.shippingName}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">Phone</dt>
                <dd className="text-right font-medium text-slate-900">
                  {order.shippingPhone}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">County</dt>
                <dd className="text-right font-medium text-slate-900">
                  {order.shippingCounty}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">Town</dt>
                <dd className="text-right font-medium text-slate-900">
                  {order.shippingTown}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">Address</dt>
                <dd className="max-w-[70%] whitespace-pre-line break-words text-right font-medium text-slate-900">
                  {order.shippingAddress}
                </dd>
              </div>

              {order.deliveryInstructions && (
                <div className="flex justify-between gap-4">
                  <dt className="shrink-0 text-slate-500">Instructions</dt>
                  <dd className="max-w-[70%] whitespace-pre-line break-words text-right font-medium text-slate-900">
                    {order.deliveryInstructions}
                  </dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        {/* Purchased Products */}
        <section className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:mt-6 sm:p-6">
          <h2 className="text-lg font-bold text-slate-950">
            Purchased Products
          </h2>

          <div className="mt-5 divide-y divide-slate-100">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 py-4 first:pt-0 sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="break-words font-semibold text-slate-900">
                    {item.productName}
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Quantity: {item.quantity}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Unit Price: KSh{" "}
                    {Number(item.unitPrice).toLocaleString("en-KE", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>

                <p className="shrink-0 font-bold tabular-nums text-slate-950 sm:text-right">
                  KSh{" "}
                  {(Number(item.unitPrice) * item.quantity).toLocaleString(
                    "en-KE",
                    {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    },
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

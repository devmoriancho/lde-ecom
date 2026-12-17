import { auth } from "@/auth";
import { db } from "@/lib/db";
import { orders, orderItems, users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import OrderStatusForm from "./order-status-form";
import PaymentStatusForm from "./payment-status-form";

type AdminOrderDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminOrderDetailsPage({
  params,
}: AdminOrderDetailsProps) {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "admin") {
    redirect("/login");
  }

  const { id } = await params;

  const [order] = await db
    .select({
      id: orders.id,
      total: orders.total,
      status: orders.status,
      paymentMethod: orders.paymentMethod,
      paymentStatus: orders.paymentStatus,
      createdAt: orders.createdAt,
      shippingName: orders.shippingName,
      shippingPhone: orders.shippingPhone,
      shippingCounty: orders.shippingCounty,
      shippingTown: orders.shippingTown,
      shippingAddress: orders.shippingAddress,
      deliveryInstructions: orders.deliveryInstructions,
      customerName: users.name,
      customerEmail: users.email,
    })
    .from(orders)
    .innerJoin(users, eq(orders.userId, users.id))
    .where(eq(orders.id, id))
    .limit(1);

  if (!order) {
    notFound();
  }

  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id));

  return (
    <main className="mx-auto min-h-screen max-w-7xl space-y-6 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div>
        <Link
          href="/admin/orders"
          className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          &larr; Back to orders
        </Link>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
          Fulfillment
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Order #{order.id.slice(0, 8)}
        </h1>
        <p className="mt-2 break-all text-sm text-slate-500">
          Reference: {order.id}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-950">
            Customer Information
          </h2>

          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Name</dt>
              <dd className="text-right font-medium text-slate-900">
                {order.customerName}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Email</dt>
              <dd className="break-all text-right font-medium text-slate-900">
                {order.customerEmail}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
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
              <dt className="shrink-0 text-slate-500">County / Town</dt>
              <dd className="text-right font-medium text-slate-900">
                {order.shippingCounty}, {order.shippingTown}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-slate-500">Address</dt>
              <dd className="max-w-[70%] whitespace-pre-line break-words text-right font-medium text-slate-900">
                {order.shippingAddress}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-slate-500">Instructions</dt>
              <dd className="max-w-[70%] whitespace-pre-line break-words text-right font-medium text-slate-900">
                {order.deliveryInstructions || "None"}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-950">
              Payment and Order Status
            </h2>
            <p className="mt-1 text-sm capitalize text-slate-500">
              {order.paymentMethod.replaceAll("_", " ")}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xl font-bold tabular-nums text-slate-950">
              KSh{" "}
              {Number(order.total).toLocaleString("en-KE", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {order.createdAt.toLocaleDateString("en-KE")}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
            Payment: {order.paymentStatus}
          </span>
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-800">
            Order: {order.status}
          </span>
        </div>

        <div className="mt-2 grid gap-6 md:grid-cols-2">
          <PaymentStatusForm
            orderId={order.id}
            currentStatus={order.paymentStatus}
            paymentMethod={order.paymentMethod}
          />
          <OrderStatusForm orderId={order.id} currentStatus={order.status} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-slate-950">Purchased Products</h2>

        <div className="mt-4 divide-y divide-slate-100">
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
              <div className="shrink-0 sm:text-right">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Subtotal
                </p>
                <p className="mt-1 font-bold tabular-nums text-slate-950">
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
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { orders, users } from "@/lib/db/schema";
import { and, desc, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import Link from "next/link";

type AdminOrdersPageProps = {
  searchParams: Promise<{
    status?: string;
    paymentStatus?: string;
  }>;
};

export default async function AdminOrdersPage({
  searchParams,
}: AdminOrdersPageProps) {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "admin") {
    redirect("/login");
  }

  const filters = await searchParams;

  const validOrderStatuses = [
    "pending",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ] as const;

  const validPaymentStatuses = [
    "pending",
    "paid",
    "failed",
    "refunded",
  ] as const;

  const statusFilter = validOrderStatuses.includes(
    filters.status as (typeof validOrderStatuses)[number],
  )
    ? (filters.status as (typeof validOrderStatuses)[number])
    : undefined;

  const paymentStatusFilter = validPaymentStatuses.includes(
    filters.paymentStatus as (typeof validPaymentStatuses)[number],
  )
    ? (filters.paymentStatus as (typeof validPaymentStatuses)[number])
    : undefined;

  const allOrders = await db
    .select({
      id: orders.id,
      customerName: users.name,
      total: orders.total,
      status: orders.status,
      paymentMethod: orders.paymentMethod,
      paymentStatus: orders.paymentStatus,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .innerJoin(users, eq(orders.userId, users.id))
    .where(
      and(
        statusFilter ? eq(orders.status, statusFilter) : undefined,
        paymentStatusFilter
          ? eq(orders.paymentStatus, paymentStatusFilter)
          : undefined,
      ),
    )
    .orderBy(desc(orders.createdAt));

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
        Fulfillment
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        Admin Order Management
      </h1>
      <p className="mt-3 text-sm text-slate-600 sm:text-base">
        Review customer orders, payment state, and delivery progress.
      </p>

      <form
        method="GET"
        className="mt-8 grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6"
      >
        <div>
          <label
            htmlFor="status"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Filter by Order Status
          </label>

          <select
            id="status"
            name="status"
            defaultValue={statusFilter ?? ""}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            <option value="">All Order Statuses</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="paymentStatus"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Filter by Payment Status
          </label>

          <select
            id="paymentStatus"
            name="paymentStatus"
            defaultValue={paymentStatusFilter ?? ""}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            <option value="">All Payment Statuses</option>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Apply Filters
          </button>

          <Link
            href="/admin/orders"
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Clear Filters
          </Link>
        </div>
      </form>

      {allOrders.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <h2 className="text-lg font-semibold text-slate-900">
            No customer orders found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Try changing or clearing the selected filters.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {allOrders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">
                    Order #{order.id.slice(0, 8)}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {order.createdAt.toLocaleDateString("en-KE")}
                  </p>
                  <p className="mt-3 text-sm text-slate-700">
                    Customer: <span className="font-semibold">{order.customerName}</span>
                  </p>
                  <p className="mt-1 text-sm capitalize text-slate-500">
                    {order.paymentMethod.replaceAll("_", " ")}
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
                  <div className="mt-3 flex flex-wrap gap-2 sm:justify-end">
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
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  href={`/admin/orders/${order.id}`}
                  className="inline-flex rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  View Order Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

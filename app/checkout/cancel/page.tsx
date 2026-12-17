import Link from "next/link";

type CancelPageProps = {
  searchParams: Promise<{
    order_id?: string;
  }>;
};

export default async function CheckoutCancelPage({
  searchParams,
}: CancelPageProps) {
  const { order_id } = await searchParams;

  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-4 py-16">
      <section className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl font-bold text-amber-700">
          !
        </span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950">
          Payment Not Completed
        </h1>

        <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
          Your payment was not completed. Your order is still pending.
        </p>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          You can return to checkout and try again. Unpaid orders will expire
          automatically when their reservation time ends.
        </p>

        {order_id && (
          <p className="mt-5 inline-flex rounded-full bg-slate-100 px-4 py-2 text-xs font-medium text-slate-600 sm:text-sm">
            Order reference: {order_id}
          </p>
        )}

        <div className="mt-8">
          <Link
            href="/checkout"
            className="inline-flex rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-base"
          >
            Return to Checkout
          </Link>
        </div>
      </section>
    </main>
  );
}

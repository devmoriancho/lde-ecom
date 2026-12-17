import Link from "next/link";

type SuccessPageProps = {
  searchParams: Promise<{
    session_id?: string;
  }>;
};

export default async function CheckoutSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { session_id } = await searchParams;

  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-4 py-16">
      <section className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-700">
          ✓
        </span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950">
          Checkout Completed
        </h1>

        <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
          Thank you for your order. We are verifying your payment.
        </p>

        {session_id && (
          <p className="mt-4 inline-flex rounded-full bg-slate-100 px-4 py-2 text-xs font-medium text-slate-600 sm:text-sm">
            Your checkout session has been received.
          </p>
        )}

        <div className="mt-8">
          <Link
            href="/products"
            className="inline-flex rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-base"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

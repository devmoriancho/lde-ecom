import { auth } from "@/auth";
import { logoutUser } from "@/app/actions/auth";
import Link from "next/link";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 py-12">
        <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-950">
            You are not logged in.
          </h1>
          <Link
            href="/login"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Log in
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 sm:py-14">
      <section className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
          Your account
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Welcome, {session.user.name}!
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
          Manage your account details and keep up with your purchases.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-[minmax(0,1fr)_16rem]">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-950">Account details</h2>
            <dl className="mt-5 divide-y divide-slate-100">
              <div className="flex flex-col gap-1 py-4 first:pt-0 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">Email</dt>
                <dd className="break-all text-sm font-semibold text-slate-900 sm:text-right">
                  {session.user.email}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">User ID</dt>
                <dd className="break-all font-mono text-xs text-slate-600 sm:text-right">
                  {session.user.id}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-4 last:pb-0 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">Role</dt>
                <dd className="text-sm font-semibold capitalize text-slate-900">
                  {session.user.role}
                </dd>
              </div>
            </dl>
          </section>

          <aside className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-slate-950">Your orders</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Review purchases, payment status, and delivery information.
              </p>
            </div>
            <Link
              href="/orders"
              className="mt-5 inline-flex justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              View Order History
            </Link>
          </aside>
        </div>

        <form action={logoutUser} className="mt-6">
          <button
            type="submit"
            className="rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            Logout
          </button>
        </form>
      </section>
    </main>
  );
}

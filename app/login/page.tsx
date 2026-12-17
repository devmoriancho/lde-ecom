import Link from "next/link";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-4 py-12 sm:px-6">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
          Welcome back
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Login to Your Account
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Sign in to view your account and keep track of your orders.
        </p>

        <div className="mt-6">
          <LoginForm />
        </div>

        <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
          New to CommerceHub?{" "}
          <Link
            href="/register"
            className="font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}

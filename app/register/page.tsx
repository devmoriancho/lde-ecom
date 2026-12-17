import Link from "next/link";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-4 py-12 sm:px-6">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
          Join CommerceHub
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Create an Account
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Create an account to manage your orders and checkout faster.
        </p>

        <div className="mt-6">
          <RegisterForm />
        </div>

        <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}

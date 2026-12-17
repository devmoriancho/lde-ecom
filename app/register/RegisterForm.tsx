"use client";

import { useActionState } from "react";
import { registerUser, type RegisterState } from "@/app/actions/auth";

const initialState: RegisterState = {
  success: false,
  message: "",
  errors: {},
};

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    registerUser,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label
          htmlFor="register-name"
          className="block text-sm font-semibold text-slate-700"
        >
          Name
        </label>
        <input
          id="register-name"
          type="text"
          name="name"
          required
          autoComplete="name"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors?.name?.[0] && (
          <p className="mt-2 text-sm leading-5 text-red-700">
            {state.errors.name[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="register-email"
          className="block text-sm font-semibold text-slate-700"
        >
          Email
        </label>
        <input
          id="register-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors?.email?.[0] && (
          <p className="mt-2 text-sm leading-5 text-red-700">
            {state.errors.email[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="register-password"
          className="block text-sm font-semibold text-slate-700"
        >
          Password
        </label>
        <input
          id="register-password"
          type="password"
          name="password"
          required
          autoComplete="new-password"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors?.password?.[0] && (
          <p className="mt-2 text-sm leading-5 text-red-700">
            {state.errors.password[0]}
          </p>
        )}
      </div>

      {state.message && (
        <p
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm leading-5 ${
            state.success
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none sm:text-base"
      >
        {isPending ? "Creating account..." : "Register"}
      </button>
    </form>
  );
}

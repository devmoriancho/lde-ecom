"use client";

import { useActionState } from "react";
import { createProduct, type ProductFormState } from "@/app/actions/products";

const initialState: ProductFormState = {
  success: false,
  message: "",
  errors: {},
};

export default function ProductForm() {
  const [state, formAction, isPending] = useActionState(
    createProduct,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label
          htmlFor="product-name"
          className="block text-sm font-semibold text-slate-700"
        >
          Product Name
        </label>
        <input
          id="product-name"
          type="text"
          name="name"
          required
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors.name?.[0] && (
          <p className="mt-2 text-sm text-red-700">{state.errors.name[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="product-price"
          className="block text-sm font-semibold text-slate-700"
        >
          Price (KSh)
        </label>
        <input
          id="product-price"
          type="number"
          name="price"
          step="0.01"
          min="0"
          required
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors.price?.[0] && (
          <p className="mt-2 text-sm text-red-700">{state.errors.price[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="product-stock"
          className="block text-sm font-semibold text-slate-700"
        >
          Stock
        </label>
        <input
          id="product-stock"
          type="number"
          name="stock"
          min="0"
          required
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors.stock?.[0] && (
          <p className="mt-2 text-sm text-red-700">{state.errors.stock[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="product-description"
          className="block text-sm font-semibold text-slate-700"
        >
          Description
        </label>
        <textarea
          id="product-description"
          name="description"
          rows={4}
          className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors.description?.[0] && (
          <p className="mt-2 text-sm text-red-700">
            {state.errors.description[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="product-image"
          className="block text-sm font-semibold text-slate-700"
        >
          Image URL
        </label>
        <input
          id="product-image"
          type="text"
          name="image"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors.image?.[0] && (
          <p className="mt-2 text-sm text-red-700">{state.errors.image[0]}</p>
        )}
      </div>

      {state.message && (
        <p
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm ${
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
        className="w-full rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 sm:w-auto"
      >
        {isPending ? "Saving..." : "Add Product"}
      </button>
    </form>
  );
}

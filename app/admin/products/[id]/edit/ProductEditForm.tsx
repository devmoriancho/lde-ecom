"use client";

import { useActionState } from "react";
import { updateProduct, type ProductFormState } from "@/app/actions/products";

type ProductEditFormProps = {
  product: {
    id: string;
    name: string;
    price: string;
    stock: number;
    description: string | null;
    image: string | null;
  };
};

const initialState: ProductFormState = {
  success: false,
  message: "",
  errors: {},
};

export default function ProductEditForm({ product }: ProductEditFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateProduct,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="id" value={product.id} />

      <div>
        <label
          htmlFor="edit-product-name"
          className="block text-sm font-semibold text-slate-700"
        >
          Product Name
        </label>
        <input
          id="edit-product-name"
          type="text"
          name="name"
          defaultValue={product.name}
          required
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors.name?.[0] && (
          <p className="mt-2 text-sm text-red-700">{state.errors.name[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="edit-product-price"
          className="block text-sm font-semibold text-slate-700"
        >
          Price (KSh)
        </label>
        <input
          id="edit-product-price"
          type="number"
          name="price"
          step="0.01"
          min="0"
          defaultValue={product.price}
          required
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors.price?.[0] && (
          <p className="mt-2 text-sm text-red-700">{state.errors.price[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="edit-product-stock"
          className="block text-sm font-semibold text-slate-700"
        >
          Stock
        </label>
        <input
          id="edit-product-stock"
          type="number"
          name="stock"
          min="0"
          defaultValue={product.stock}
          required
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
        {state.errors.stock?.[0] && (
          <p className="mt-2 text-sm text-red-700">{state.errors.stock[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="edit-product-description"
          className="block text-sm font-semibold text-slate-700"
        >
          Description
        </label>
        <textarea
          id="edit-product-description"
          name="description"
          defaultValue={product.description ?? ""}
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
          htmlFor="edit-product-image"
          className="block text-sm font-semibold text-slate-700"
        >
          Image URL
        </label>
        <input
          id="edit-product-image"
          type="text"
          name="image"
          defaultValue={product.image ?? ""}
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
        {isPending ? "Updating..." : "Update Product"}
      </button>
    </form>
  );
}

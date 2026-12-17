"use client";

import { useActionState } from "react";
import { deleteProduct, type DeleteProductState } from "@/app/actions/products";

const initialState: DeleteProductState = {
  success: false,
  message: "",
};

export default function DeleteProductButton({
  productId,
}: {
  productId: string;
}) {
  const [state, formAction, isPending] = useActionState(
    deleteProduct,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="flex flex-col items-start"
      onSubmit={(event) => {
        const confirmed = window.confirm(
          "Are you sure you want to delete this product?",
        );

        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="productId" value={productId} />

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Deleting..." : "Delete Product"}
      </button>

      {state.message && (
        <p
          role="status"
          className={
            state.success
              ? "mt-2 text-sm text-emerald-700"
              : "mt-2 text-sm text-red-700"
          }
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

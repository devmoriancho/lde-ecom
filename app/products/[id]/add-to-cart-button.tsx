"use client";

import { useState, useTransition } from "react";
import { addToCart } from "../actions";

type AddToCartButtonProps = {
  productId: string;
  disabled?: boolean;
};

export default function AddToCartButton({
  productId,
  disabled = false,
}: AddToCartButtonProps) {
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleAddToCart() {
    startTransition(async () => {
      try {
        const result = await addToCart(productId);
        setMessage(result.message);
      } catch {
        setMessage("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <div className="mt-7 border-t border-slate-100 pt-6">
      <button
        onClick={handleAddToCart}
        disabled={disabled || isPending}
        className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none sm:text-base"
      >
        {isPending ? "Adding..." : "Add to Cart"}
      </button>

      {message && (
        <p
          role="status"
          className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600"
        >
          {message}
        </p>
      )}
    </div>
  );
}

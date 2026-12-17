"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateCartQuantity } from "./actions";

type QuantityControlsProps = {
  cartItemId: string;
  quantity: number;
  stock: number;
};

export default function QuantityControls({
  cartItemId,
  quantity,
  stock,
}: QuantityControlsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function changeQuantity(newQuantity: number) {
    startTransition(async () => {
      try {
        const result = await updateCartQuantity(cartItemId, newQuantity);

        setMessage(result.message);

        if (result.success) {
          router.refresh();
        }
      } catch {
        setMessage("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <div className="mt-0">
      <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
        <button
          onClick={() => changeQuantity(quantity - 1)}
          disabled={isPending || quantity <= 1}
          aria-label="Decrease quantity"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-lg font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          −
        </button>

        <span className="min-w-8 text-center text-sm font-bold tabular-nums text-slate-950">
          {quantity}
        </span>

        <button
          onClick={() => changeQuantity(quantity + 1)}
          disabled={isPending || quantity >= stock}
          aria-label="Increase quantity"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-lg font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          +
        </button>
      </div>

      {message && (
        <p
          role="status"
          className="mt-3 max-w-xs rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs leading-5 text-slate-600"
        >
          {message}
        </p>
      )}
    </div>
  );
}

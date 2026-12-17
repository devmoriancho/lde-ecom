"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { removeFromCart } from "./actions";

type RemoveCartItemProps = {
  cartItemId: string;
};

export default function RemoveCartItem({ cartItemId }: RemoveCartItemProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function handleRemove() {
    startTransition(async () => {
      try {
        const result = await removeFromCart(cartItemId);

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
      <button
        onClick={handleRemove}
        disabled={isPending}
        className="rounded-lg px-2 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 hover:text-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Removing..." : "Remove"}
      </button>

      {message && (
        <p
          role="status"
          className="mt-2 max-w-xs rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs leading-5 text-slate-600"
        >
          {message}
        </p>
      )}
    </div>
  );
}

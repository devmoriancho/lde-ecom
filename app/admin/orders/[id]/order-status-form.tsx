"use client";

import { useState } from "react";
import { updateOrderStatus } from "../actions";

type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

const allowedTransitions: Record<OrderStatus, OrderStatus[]> = {
  pending: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

type OrderStatusFormProps = {
  orderId: string;
  currentStatus: OrderStatus;
};

export default function OrderStatusForm({
  orderId,
  currentStatus,
}: OrderStatusFormProps) {
  const [status, setStatus] = useState<OrderStatus>(currentStatus);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableStatuses = [
    currentStatus,
    ...allowedTransitions[currentStatus],
  ];

  async function handleSubmit() {
    setMessage("");
    setIsSubmitting(true);

    try {
      const result = await updateOrderStatus({
        orderId,
        status,
      });

      setMessage(result.message);

      if (result.success) {
        window.location.reload();
      }
    } catch (error) {
      console.error("Status update failed:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
      <label
        htmlFor="order-status"
        className="block text-sm font-semibold text-slate-700"
      >
        Update Order Status
      </label>

      <select
        id="order-status"
        value={status}
        onChange={(event) => setStatus(event.target.value as OrderStatus)}
        disabled={isSubmitting}
        className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50"
      >
        {availableStatuses.map((availableStatus) => (
          <option key={availableStatus} value={availableStatus}>
            {availableStatus.charAt(0).toUpperCase() + availableStatus.slice(1)}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={isSubmitting || status === currentStatus}
        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
      >
        {isSubmitting ? "Updating..." : "Save Status"}
      </button>

      {message && (
        <p
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
          role="status"
        >
          {message}
        </p>
      )}
    </div>
  );
}

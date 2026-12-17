"use client";

import { useState } from "react";
import { updatePaymentStatus } from "../actions";

type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

type PaymentStatusFormProps = {
  orderId: string;
  currentStatus: PaymentStatus;
  paymentMethod: "stripe" | "mpesa" | "cash_on_delivery";
};

export default function PaymentStatusForm({
  orderId,
  currentStatus,
  paymentMethod,
}: PaymentStatusFormProps) {
  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>(currentStatus);

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    setMessage("");
    setIsSubmitting(true);

    try {
      const result = await updatePaymentStatus({
        orderId,
        paymentStatus,
      });

      setMessage(result.message);

      if (result.success) {
        window.location.reload();
      }
    } catch (error) {
      console.error("Payment update failed:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (paymentMethod !== "cash_on_delivery") {
    return (
      <div className="mt-5 border-t border-slate-100 pt-5">
        <h3 className="text-sm font-semibold text-slate-700">Payment Status</h3>
        <p className="mt-2 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          Online payment status is managed automatically after verification by
          the payment provider.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
      <label
        htmlFor="payment-status"
        className="block text-sm font-semibold text-slate-700"
      >
        Update Payment Status
      </label>

      <select
        id="payment-status"
        value={paymentStatus}
        onChange={(event) =>
          setPaymentStatus(event.target.value as PaymentStatus)
        }
        disabled={isSubmitting}
        className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50"
      >
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
        <option value="failed">Failed</option>
        <option value="refunded">Refunded</option>
      </select>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={isSubmitting || paymentStatus === currentStatus}
        className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
      >
        {isSubmitting ? "Updating..." : "Save Payment Status"}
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

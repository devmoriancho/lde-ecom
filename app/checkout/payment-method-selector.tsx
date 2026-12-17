"use client";

import { useState } from "react";

export type PaymentMethod = "mpesa" | "stripe" | "cash_on_delivery";

type PaymentMethodSelectorProps = {
  onChange: (method: PaymentMethod) => void;
};

export default function PaymentMethodSelector({
  onChange,
}: PaymentMethodSelectorProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("mpesa");

  function handleChange(method: PaymentMethod) {
    setSelectedMethod(method);
    onChange(method);
  }

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-slate-950">Payment Method</h2>

      <div className="mt-5 space-y-4">
        <label
          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
            selectedMethod === "mpesa"
              ? "border-blue-300 bg-blue-50/70 ring-1 ring-blue-500/20"
              : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value="mpesa"
            checked={selectedMethod === "mpesa"}
            onChange={() => handleChange("mpesa")}
            className="mt-1 h-4 w-4 accent-blue-600"
          />
          <span>
            <span className="block text-sm font-semibold text-slate-900">
              M-PESA
            </span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">
              Pay using mobile money.
            </span>
          </span>
        </label>

        <label
          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
            selectedMethod === "stripe"
              ? "border-blue-300 bg-blue-50/70 ring-1 ring-blue-500/20"
              : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value="stripe"
            checked={selectedMethod === "stripe"}
            onChange={() => handleChange("stripe")}
            className="mt-1 h-4 w-4 accent-blue-600"
          />
          <span>
            <span className="block text-sm font-semibold text-slate-900">
              Card payment
            </span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">
              Pay securely by card through Stripe.
            </span>
          </span>
        </label>

        <label
          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
            selectedMethod === "cash_on_delivery"
              ? "border-blue-300 bg-blue-50/70 ring-1 ring-blue-500/20"
              : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value="cash_on_delivery"
            checked={selectedMethod === "cash_on_delivery"}
            onChange={() => handleChange("cash_on_delivery")}
            className="mt-1 h-4 w-4 accent-blue-600"
          />
          <span>
            <span className="block text-sm font-semibold text-slate-900">
              Cash on Delivery
            </span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">
              Pay when your order arrives.
            </span>
          </span>
        </label>
      </div>
    </section>
  );
}

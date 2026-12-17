"use client";

import { useState } from "react";

export type DeliveryDetails = {
  shippingName: string;
  shippingPhone: string;
  shippingCounty: string;
  shippingTown: string;
  shippingAddress: string;
  deliveryInstructions: string;
};

type DeliveryFormProps = {
  onChange: (details: DeliveryDetails) => void;
};

export default function DeliveryForm({ onChange }: DeliveryFormProps) {
  const [details, setDetails] = useState<DeliveryDetails>({
    shippingName: "",
    shippingPhone: "",
    shippingCounty: "",
    shippingTown: "",
    shippingAddress: "",
    deliveryInstructions: "",
  });

  function handleChange(field: keyof DeliveryDetails, value: string) {
    const updatedDetails = {
      ...details,
      [field]: value,
    };

    setDetails(updatedDetails);
    onChange(updatedDetails);
  }

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-slate-950">Delivery Information</h2>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="shippingName"
            className="block text-sm font-semibold text-slate-700"
          >
            Full Name
          </label>

          <input
            id="shippingName"
            type="text"
            value={details.shippingName}
            onChange={(e) => handleChange("shippingName", e.target.value)}
            required
            autoComplete="name"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label
            htmlFor="shippingPhone"
            className="block text-sm font-semibold text-slate-700"
          >
            Phone Number
          </label>

          <input
            id="shippingPhone"
            type="tel"
            value={details.shippingPhone}
            onChange={(e) => handleChange("shippingPhone", e.target.value)}
            required
            autoComplete="tel"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            placeholder="e.g. 0712345678"
          />
        </div>

        <div>
          <label
            htmlFor="shippingCounty"
            className="block text-sm font-semibold text-slate-700"
          >
            County
          </label>

          <input
            id="shippingCounty"
            type="text"
            value={details.shippingCounty}
            onChange={(e) => handleChange("shippingCounty", e.target.value)}
            required
            autoComplete="address-level1"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            placeholder="Enter your county"
          />
        </div>

        <div>
          <label
            htmlFor="shippingTown"
            className="block text-sm font-semibold text-slate-700"
          >
            Town
          </label>

          <input
            id="shippingTown"
            type="text"
            value={details.shippingTown}
            onChange={(e) => handleChange("shippingTown", e.target.value)}
            required
            autoComplete="address-level2"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            placeholder="Enter your town"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="shippingAddress"
            className="block text-sm font-semibold text-slate-700"
          >
            Physical Delivery Address
          </label>

          <textarea
            id="shippingAddress"
            value={details.shippingAddress}
            onChange={(e) => handleChange("shippingAddress", e.target.value)}
            required
            autoComplete="street-address"
            rows={3}
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            placeholder="Enter your estate, building, street, or other directions"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="deliveryInstructions"
            className="block text-sm font-semibold text-slate-700"
          >
            Delivery Instructions (Optional)
          </label>

          <textarea
            id="deliveryInstructions"
            value={details.deliveryInstructions}
            onChange={(e) =>
              handleChange("deliveryInstructions", e.target.value)
            }
            rows={2}
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            placeholder="Any additional delivery instructions?"
          />
        </div>
      </div>
    </section>
  );
}

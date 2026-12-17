"use client";

import { useState } from "react";
import PaymentMethodSelector, {
  type PaymentMethod,
} from "./payment-method-selector";
import DeliveryForm, { type DeliveryDetails } from "./delivery-form";
import { createOrder } from "./actions";

export default function CheckoutForm() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mpesa");

  const [deliveryDetails, setDeliveryDetails] = useState<DeliveryDetails>({
    shippingName: "",
    shippingPhone: "",
    shippingCounty: "",
    shippingTown: "",
    shippingAddress: "",
    deliveryInstructions: "",
  });

  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>(
    {},
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCheckout() {
    setMessage("");
    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await createOrder({
        paymentMethod,
        ...deliveryDetails,
      });

      if (!result.success) {
        setMessage(result.message);

        if ("errors" in result && result.errors) {
          setErrors(result.errors);
        }

        return;
      }

      if ("checkoutUrl" in result && result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
        return;
      }

      if ("orderId" in result) {
        setMessage(`${result.message} Order ID: ${result.orderId}`);
      }
    } catch (error) {
      console.error("Checkout failed:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <DeliveryForm onChange={setDeliveryDetails} />
      <PaymentMethodSelector onChange={setPaymentMethod} />

      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <button
          type="button"
          onClick={handleCheckout}
          disabled={isSubmitting}
          className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none sm:text-base"
        >
          {isSubmitting ? "Processing..." : "Place Order"}
        </button>

        {message && (
          <p
            role="status"
            className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
          >
            {message}
          </p>
        )}

        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
          >
            <p className="text-sm font-semibold text-red-800">
              Please check the following details:
            </p>
            <ul className="mt-2 space-y-1">
              {Object.entries(errors).map(([field, messages]) => (
                <li key={field} className="text-sm leading-5 text-red-700">
                  {field}: {messages?.join(", ")}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { load } from "@cashfreepayments/cashfree-js";

type CreateOrderResponse = {
  payment_session_id?: string;
  error?: string;
};

export default function CheckoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/create-cashfree-order", {
        method: "POST",
      });
      const data = (await res.json()) as CreateOrderResponse;

      if (!res.ok || !data.payment_session_id) {
        throw new Error(data.error || "Failed to create payment session.");
      }

      const cashfree = await load({ mode: "sandbox" });
      if (!cashfree) {
        throw new Error("Cashfree SDK failed to initialize.");
      }

      await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_modal",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Payment initialization failed.";
      setError(message);
      console.error("Payment initialization failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        onClick={handlePayment}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Generating Checkout..." : "Test Buy Pro Plan (₹999)"}
      </button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

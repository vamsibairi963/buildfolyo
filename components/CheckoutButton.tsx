"use client";

import { cashfreeMode } from "@/lib/payments/mode";
import { useState } from "react";
import { load } from "@cashfreepayments/cashfree-js";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Phone, Shield, X } from "lucide-react";

type CreateOrderResponse = {
  order_id?: string;
  payment_session_id?: string;
  error?: string;
};


type Props = {
  plan?: string;
};

export default function CheckoutButton({ plan = "pro" }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pre-checkout modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);



  const openModal = () => {
    setPhoneNumber("");
    setPhoneError(null);
    setError(null);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async () => {
    const clean = phoneNumber.replace(/\s+/g, "");
    if (!/^\d{10}$/.test(clean)) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneError(null);
    setIsModalOpen(false);
    await handlePayment(clean);
  };

  const handlePayment = async (phone: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/create-cashfree-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, phoneNumber: phone }),
      });
      const data = (await res.json().catch(() => ({}))) as CreateOrderResponse;

      if (!res.ok || !data.payment_session_id || !data.order_id) {
        throw new Error(data.error || "Failed to create payment session.");
      }

      const cashfree = await load({ mode: cashfreeMode });
      if (!cashfree) throw new Error("Cashfree SDK failed to initialize.");

      await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_modal",
      });
      window.location.assign("/pricing?order_id=" + encodeURIComponent(data.order_id));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Payment initialization failed.";
      setError(message);
      console.error("Payment initialization failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ── Pre-Checkout Modal ────────────────────────────────── */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 24, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative w-full max-w-md bg-[#0A0A0B] border border-white/10 rounded-[1.75rem] p-8 shadow-[0_0_80px_rgba(99,102,241,0.15)] overflow-hidden"
            >
              {/* Glow orb */}
              <div className="absolute -top-16 -right-16 w-56 h-56 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none" />
              {/* Top rule */}
              <div className="absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

              {/* Close */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-zinc-500 hover:text-white hover:bg-white/10 transition-all"
              >
                <X size={16} />
              </button>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 text-indigo-400">
                <Lock size={24} />
              </div>

              <h2 className="text-2xl font-bold text-white tracking-tight mb-1">
                Secure Checkout
              </h2>
              <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
                We need your mobile number to create a secure payment session
                via Cashfree. Your number is only shared with the payment
                gateway.
              </p>

              {/* Phone input */}
              <div className="mb-2">
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">
                  Mobile Number
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-zinc-500 pointer-events-none">
                    <Phone size={15} />
                    <span className="text-sm font-semibold text-zinc-400">
                      +91
                    </span>
                    <span className="w-px h-4 bg-white/10" />
                  </div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="98765 43210"
                    maxLength={10}
                    value={phoneNumber}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setPhoneNumber(val);
                      if (phoneError) setPhoneError(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleModalSubmit();
                    }}
                    className={`w-full pl-28 pr-5 py-4 rounded-xl border bg-white/[0.04] text-white text-base font-semibold outline-none transition-all placeholder-zinc-700
                      ${
                        phoneError
                          ? "border-red-500/60 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                          : "border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40"
                      }`}
                    autoFocus
                  />
                </div>
                {phoneError && (
                  <p className="mt-2 text-xs text-red-400 font-medium">
                    {phoneError}
                  </p>
                )}
              </div>

              <p className="text-[11px] text-zinc-600 mb-8">
                10-digit Indian mobile number. No country code needed.
              </p>

              {/* CTA */}
              <button
                onClick={handleModalSubmit}
                disabled={loading}
                className="w-full py-4 rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Initializing...
                  </>
                ) : (
                  <>
                    <Lock size={15} /> Continue to Payment
                  </>
                )}
              </button>

              <p className="mt-5 flex items-center justify-center gap-2 text-xs text-zinc-600">
                <Shield size={11} /> Secured by Cashfree Payments
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Trigger Button ───────────────────────────────────── */}
      <div className="space-y-2">
        <button
          onClick={openModal}
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {loading ? "Generating Checkout..." : `Upgrade to ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan`}
        </button>
        {error ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : null}
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { load } from "@cashfreepayments/cashfree-js";
import {
  X, Phone, Lock, Shield, Loader2, Download, CheckCircle2, ArrowRight, ShoppingCart
} from "lucide-react";
import Link from "next/link";

type CashfreeMode = "sandbox" | "production";

interface BuyTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  templateId: string;
  templateName: string;
  sourceCodeFile: string;
  /** true if this user has already purchased this template */
  alreadyPurchased?: boolean;
}

type ModalStep = "phone" | "paying" | "success" | "error";

export default function BuyTemplateModal({
  isOpen,
  onClose,
  templateId,
  templateName,
  sourceCodeFile,
  alreadyPurchased = false,
}: BuyTemplateModalProps) {
  const [step, setStep] = useState<ModalStep>(alreadyPurchased ? "success" : "phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);

  const cashfreeMode: CashfreeMode = "production";

  const resetAndClose = () => {
    setStep(alreadyPurchased ? "success" : "phone");
    setPhoneNumber("");
    setPhoneError(null);
    setErrorMessage("");
    onClose();
  };

  // ── Trigger ZIP download ────────────────────────────────────────────────
  const triggerDownload = async () => {
    setIsDownloading(true);
    try {
      const res = await fetch("/api/templates/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: sourceCodeFile, templateId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Download failed.");

      const link = document.createElement("a");
      link.href = data.downloadUrl;
      link.download = sourceCodeFile;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err: any) {
      setErrorMessage(err.message ?? "Download failed. Please try again.");
      setStep("error");
    } finally {
      setIsDownloading(false);
    }
  };

  // ── Poll verify-template-order until paid or timeout ────────────────────
  const pollVerify = async (orderId: string): Promise<boolean> => {
    for (let i = 0; i < 6; i++) {
      await new Promise((r) => setTimeout(r, 1200));
      const res = await fetch("/api/cashfree/verify-template-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, templateId }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.paid && data.url) {
        // Use the URL returned directly from verify (already a signed URL)
        const link = document.createElement("a");
        link.href = data.url;
        link.download = sourceCodeFile;
        document.body.appendChild(link);
        link.click();
        link.remove();
        return true;
      }
      if (data.orderStatus && data.orderStatus !== "ACTIVE") break;
    }
    return false;
  };

  // ── Main payment handler ────────────────────────────────────────────────
  const handlePay = async () => {
    const clean = phoneNumber.replace(/\s+/g, "");
    if (!/^\d{10}$/.test(clean)) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneError(null);
    setStep("paying");

    try {
      const res = await fetch("/api/create-template-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateId, templateName, phoneNumber: clean }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Could not create order.");

      // Already purchased — skip payment, go straight to download
      if (data.alreadyPurchased) {
        setStep("success");
        return;
      }

      if (!data.payment_session_id || !data.order_id) {
        throw new Error("Invalid order response.");
      }

      const cashfree = await load({ mode: cashfreeMode });
      if (!cashfree) throw new Error("Payment SDK failed to load.");

      await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_modal",
      });

      // After Cashfree modal closes, poll for payment confirmation
      const paid = await pollVerify(data.order_id);
      if (paid) {
        setStep("success");
      } else {
        setErrorMessage("Payment pending. Check your account shortly or contact support.");
        setStep("error");
      }
    } catch (err: any) {
      setErrorMessage(err.message ?? "Something went wrong.");
      setStep("error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={(e) => { if (e.target === e.currentTarget) resetAndClose(); }}
        >
          <motion.div
            initial={{ scale: 0.92, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 24, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative w-full max-w-md bg-[#0A0A0B] border border-white/10 rounded-[1.75rem] p-8 shadow-[0_0_80px_rgba(139,92,246,0.15)] overflow-hidden"
          >
            {/* Glow + top rule */}
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-violet-500/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />

            {/* Close */}
            <button
              onClick={resetAndClose}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-500 hover:text-white hover:bg-white/10 transition-all"
            >
              <X size={16} />
            </button>

            {/* ── PHONE STEP ─────────────────────────────────────────── */}
            {step === "phone" && (
              <>
                <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-6 text-violet-400">
                  <ShoppingCart size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white tracking-tight mb-1">
                  Buy Source Code
                </h2>
                <p className="text-sm text-zinc-400 mb-1 leading-relaxed">
                  Get the full Next.js source code for{" "}
                  <span className="text-white font-semibold">{templateName}</span>
                </p>
                <div className="flex items-center gap-2 mb-8">
                  <span className="text-3xl font-black text-white">₹19</span>
                  <span className="text-zinc-500 text-sm">one-time · yours forever</span>
                </div>

                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">
                  Mobile Number
                </label>
                <div className="relative mb-2">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-zinc-500 pointer-events-none">
                    <Phone size={15} />
                    <span className="text-sm font-semibold text-zinc-400">+91</span>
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
                    onKeyDown={(e) => { if (e.key === "Enter") handlePay(); }}
                    autoFocus
                    className={`w-full pl-28 pr-5 py-4 rounded-xl border bg-white/[0.04] text-white text-base font-semibold outline-none transition-all placeholder-zinc-700
                      ${phoneError
                        ? "border-red-500/60 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                        : "border-white/10 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/40"
                      }`}
                  />
                </div>
                {phoneError && <p className="mb-4 text-xs text-red-400 font-medium">{phoneError}</p>}
                <p className="text-[11px] text-zinc-600 mb-8">10-digit Indian mobile number. No country code needed.</p>

                <button
                  onClick={handlePay}
                  className="w-full py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
                >
                  <Lock size={15} /> Pay ₹19 &amp; Download
                </button>
                <p className="mt-5 flex items-center justify-center gap-2 text-xs text-zinc-600">
                  <Shield size={11} /> Secured by Cashfree Payments
                </p>
              </>
            )}

            {/* ── PAYING STEP ───────────────────────────────────────── */}
            {step === "paying" && (
              <div className="flex flex-col items-center text-center py-8">
                <Loader2 className="w-12 h-12 text-violet-400 animate-spin mb-6" />
                <h2 className="text-xl font-bold text-white mb-2">Processing Payment…</h2>
                <p className="text-sm text-zinc-500">Complete the Cashfree checkout popup. We'll handle the rest.</p>
              </div>
            )}

            {/* ── SUCCESS STEP ──────────────────────────────────────── */}
            {step === "success" && (
              <div className="flex flex-col items-center text-center py-4">
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6 text-green-400">
                  <CheckCircle2 size={32} />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  {alreadyPurchased ? "Already Purchased!" : "Purchase Successful!"}
                </h2>
                <p className="text-zinc-400 text-sm mb-8">
                  <span className="text-white font-semibold">{templateName}</span> source code is yours. Download it below — you can re-download anytime.
                </p>
                <button
                  onClick={triggerDownload}
                  disabled={isDownloading}
                  className="w-full py-4 rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isDownloading ? (
                    <><Loader2 size={16} className="animate-spin" /> Generating Link…</>
                  ) : (
                    <><Download size={16} /> Download {templateName} .ZIP</>
                  )}
                </button>
                <button onClick={resetAndClose} className="mt-4 text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
                  Close
                </button>
              </div>
            )}

            {/* ── ERROR STEP ────────────────────────────────────────── */}
            {step === "error" && (
              <div className="flex flex-col items-center text-center py-4">
                <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6 text-red-400">
                  <X size={32} />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Something went wrong</h2>
                <p className="text-zinc-400 text-sm mb-8">{errorMessage}</p>
                <div className="flex flex-col gap-3 w-full">
                  <button
                    onClick={() => { setStep("phone"); setErrorMessage(""); }}
                    className="w-full py-3 rounded-xl border border-white/10 text-white text-sm font-semibold hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                  >
                    Try Again <ArrowRight size={14} />
                  </button>
                  <Link
                    href="/pricing"
                    onClick={resetAndClose}
                    className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors text-center"
                  >
                    Or upgrade to Developer for unlimited access
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

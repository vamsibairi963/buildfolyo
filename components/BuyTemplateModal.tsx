"use client";

import { cashfreeMode } from "@/lib/payments/mode";
import { useEffect, useEffectEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { load } from "@cashfreepayments/cashfree-js";
import {
  X, Phone, Lock, Shield, Loader2, Download, CheckCircle2, ArrowRight, ShoppingCart,
  Terminal, ChevronRight, Info, Cpu, Globe
} from "lucide-react";
import Link from "next/link";

interface BuyTemplateModalProps {
  isOpen: boolean;
  isFree: boolean;
  returnOrder: string;
  onClose: () => void;
  templateId: string;
  templateName: string;
  sourceCodeFile: string;
  /** true if this user has already purchased this template */
  alreadyPurchased?: boolean;
  /** true if user is DEVELOPER and gets free access */
  isDeveloper?: boolean;
}

type ModalStep = "info" | "phone" | "paying" | "success" | "error";

export default function BuyTemplateModal({
  isOpen,
  onClose,
  templateId,
  templateName,
  sourceCodeFile,
  isFree,
  returnOrder,
  alreadyPurchased = false,
  isDeveloper = false,
}: BuyTemplateModalProps) {
  const router = useRouter();
  const [step, setStep] = useState<ModalStep>(returnOrder ? "paying" : "info");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [showPrereqTooltip, setShowPrereqTooltip] = useState(false);
  

  const [pendingOrder, setPendingOrder] = useState(returnOrder);
  const [verified, setVerified] = useState(false);
  const canDownloadFree = isFree || isDeveloper || alreadyPurchased || verified;

  const resetAndClose = () => {
    setStep("info");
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
      if (res.status === 401) {
        router.push("/sign-in?redirect_url=/templates");
        return;
      }
      if (!res.ok) throw new Error(data.error || "Download failed.");

      const link = document.createElement("a");
      link.href = data.downloadUrl;
      link.download = sourceCodeFile;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Download failed. Please try again.");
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
      if (res.ok && data.paid) {
        if (!data.url) return true;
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

  const verifyPurchase = async (orderId: string) => {
    setPendingOrder(orderId);
    setStep("paying");
    try {
      if (await pollVerify(orderId)) {
        setVerified(true);
        setPendingOrder("");
        setStep("success");
        router.refresh();
        return;
      }
    } catch {
      // Keep the order for a verification retry after a network failure.
    }
    setErrorMessage("Payment unconfirmed. Retry verification before paying again.");
    setStep("error");
  };

  const resumeCheckout = useEffectEvent(verifyPurchase);
  useEffect(() => {
    if (!returnOrder) return;
    window.history.replaceState(null, "", "/templates");
    const timer = setTimeout(() => void resumeCheckout(returnOrder), 0);
    return () => clearTimeout(timer);
  }, [returnOrder]);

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

      if (res.status === 401) {
        router.push("/sign-in?redirect_url=/templates");
        return;
      }

      if (!res.ok) throw new Error(data.error || "Could not create order.");

      // Already purchased — skip payment, go straight to download
      if (data.alreadyPurchased) {
        setVerified(true);
        setStep("success");
        router.refresh();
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

      await verifyPurchase(data.order_id);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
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
            className="relative w-full max-w-2xl bg-[#0A0A0B] border border-white/10 rounded-[1.75rem] p-6 lg:p-8 shadow-[0_0_80px_rgba(139,92,246,0.15)] overflow-hidden"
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

            {/* ── INFO / INSTRUCTIONS STEP ────────────────────────── */}
            {step === "info" && (
              <>
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center">
                    <Terminal className="w-5 h-5 text-fuchsia-400" />
                  </div>
                  <div>
                    <span className="text-xs font-black tracking-widest text-fuchsia-400 uppercase">Local Setup Guide</span>
                    <p className="text-[11px] text-zinc-600 mt-0.5">Full Next.js source · Run anywhere</p>
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2 leading-tight">
                  Two power commands.{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-500">
                    Infinite possibilities.
                  </span>
                </h2>
                <p className="text-zinc-400 text-sm md:text-base mb-5 leading-relaxed max-w-xl">
                  You are downloading the complete Next.js environment source code for{" "}
                  <span className="text-white font-semibold">{templateName}</span>. 
                  Just unzip it and run the two commands below to start customizing.
                </p>

                {/* What you can build chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Host on Vercel for free", "Customize every line", "Your domain · your brand", "Full Next.js source"].map((feat) => (
                    <span key={feat} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs sm:text-sm font-semibold">
                      <CheckCircle2 size={13} className="text-violet-400" />{feat}
                    </span>
                  ))}
                </div>

                {/* Prerequisites Row */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest">Setup Steps</h3>
                  {/* Info tooltip */}
                  <div className="relative">
                    <button
                      onMouseEnter={() => setShowPrereqTooltip(true)}
                      onMouseLeave={() => setShowPrereqTooltip(false)}
                      className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-violet-400 transition-colors"
                    >
                      <Info size={13} />
                      <span>Prerequisites</span>
                    </button>

                    {/* Tooltip */}
                    {showPrereqTooltip && (
                      <div className="absolute right-0 bottom-full mb-3 w-72 bg-[#111114] border border-white/10 rounded-2xl p-4 shadow-[0_0_40px_rgba(0,0,0,0.8)] z-50">
                        <div className="absolute bottom-0 right-4 translate-y-full w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-white/10" />
                        <p className="text-xs font-black text-white uppercase tracking-widest mb-3">Before you start, make sure you have:</p>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Cpu size={14} className="text-fuchsia-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs font-bold text-white">Node.js LTS (v18 or newer)</p>
                              <p className="text-[11px] text-zinc-500 mt-0.5">Download from nodejs.org — pick the LTS version.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Globe size={14} className="text-green-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs font-bold text-white">Verify your install</p>
                              <div className="mt-1.5 space-y-1.5">
                                <div className="bg-black/60 border border-white/8 rounded-lg px-3 py-2 font-mono text-[11px] flex items-center gap-2">
                                  <ChevronRight size={10} className="text-violet-400 shrink-0" />
                                  <span className="text-zinc-300"><span className="text-green-400">node</span> -v</span>
                                  <span className="ml-auto text-zinc-600">→ v18+</span>
                                </div>
                                <div className="bg-black/60 border border-white/8 rounded-lg px-3 py-2 font-mono text-[11px] flex items-center gap-2">
                                  <ChevronRight size={10} className="text-violet-400 shrink-0" />
                                  <span className="text-zinc-300"><span className="text-fuchsia-400">npm</span> -v</span>
                                  <span className="ml-auto text-zinc-600">→ 9+</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Steps */}
                <div className="space-y-3 mb-6">
                  {/* Step 1 */}
                  <div className="flex items-start gap-4 p-4 lg:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-violet-500/20 transition-colors group">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 group-hover:border-violet-500/30 transition-colors">
                      <span className="text-fuchsia-400 font-black font-mono text-base">1</span>
                    </div>
                    <div className="w-full min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-1.5">
                        <h4 className="text-base font-bold text-white">Install Dependencies</h4>
                        <span className="text-xs text-zinc-600 bg-zinc-900 px-2.5 py-0.5 rounded-full border border-zinc-800 font-medium whitespace-nowrap">~30 sec</span>
                      </div>
                      <p className="text-zinc-500 text-sm mb-2.5">Open your terminal inside the unzipped folder, then run:</p>
                      <div className="bg-black border border-white/10 rounded-xl px-4 lg:px-5 py-3 font-mono text-sm sm:text-base flex items-center gap-3">
                        <ChevronRight className="w-4 h-4 text-violet-500 shrink-0" />
                        <span className="text-zinc-300"><span className="text-fuchsia-400">npm</span> install</span>
                        <span className="ml-auto text-zinc-700 text-xs sm:text-sm">or npm i</span>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start gap-4 p-4 lg:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-violet-500/20 transition-colors group">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 group-hover:border-violet-500/30 transition-colors">
                      <span className="text-fuchsia-400 font-black font-mono text-base">2</span>
                    </div>
                    <div className="w-full min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-1.5">
                        <h4 className="text-base font-bold text-white">Start the Dev Server</h4>
                        <span className="text-xs text-zinc-600 bg-zinc-900 px-2.5 py-0.5 rounded-full border border-zinc-800 font-medium whitespace-nowrap">instant</span>
                      </div>
                      <p className="text-zinc-500 text-sm mb-2.5">Launch the local server. Your portfolio goes live at <span className="text-violet-400 font-mono">localhost:3000</span></p>
                      <div className="bg-black border border-white/10 rounded-xl px-4 lg:px-5 py-3 font-mono text-sm sm:text-base flex items-center gap-3">
                        <ChevronRight className="w-4 h-4 text-violet-500 shrink-0" />
                        <span className="text-zinc-300"><span className="text-fuchsia-400">npm</span> run dev</span>
                        <span className="ml-auto text-green-500 text-xs sm:text-sm animate-pulse font-bold">● live</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price + CTA */}
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-violet-500/10 to-transparent border border-violet-500/20 mb-4 lg:mb-5">
                  {!canDownloadFree && (
                    <>
                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <span className="text-3xl lg:text-4xl font-black text-white">₹19</span>
                        <span className="text-lg lg:text-xl font-bold text-zinc-500 line-through decoration-red-500/50 decoration-2">₹49</span>
                      </div>
                      <div className="w-full sm:w-auto">
                        <p className="text-[11px] lg:text-xs text-zinc-400 font-medium">one-time · no subscription · yours forever</p>
                      </div>
                    </>
                  )}
                  {canDownloadFree && (
                    <div className="w-full sm:w-auto">
                      <p className="text-[11px] lg:text-xs text-violet-400 font-bold uppercase tracking-widest">
                        {isFree ? "Free template" : isDeveloper ? "Included in your Developer Plan" : "Already Purchased"}
                      </p>
                    </div>
                  )}
                  <button
                    onClick={canDownloadFree ? triggerDownload : () => setStep("phone")}
                    disabled={isDownloading}
                    className="w-full sm:w-auto sm:ml-auto flex-shrink-0 px-6 lg:px-8 py-3.5 lg:py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm lg:text-base transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.55)] hover:-translate-y-0.5"
                  >
                    {isDownloading ? (
                      <><Loader2 size={17} className="animate-spin" /> Generating Link…</>
                    ) : canDownloadFree ? (
                      <><Download size={17} /> Download Source</>
                    ) : (
                      <>Buy &amp; Download <ArrowRight size={17} /></>
                    )}
                  </button>
                </div>

                {!canDownloadFree && (
                  <p className="flex items-center justify-center gap-2 text-xs text-zinc-600">
                    <Shield size={11} /> Secured by Cashfree Payments · Instant download after payment
                  </p>
                )}
              </>
            )}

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
                <p className="text-sm text-zinc-500">Complete the Cashfree checkout popup. We’ll handle the rest.</p>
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
                    onClick={() => pendingOrder ? verifyPurchase(pendingOrder) : setStep("info")}
                    className="w-full py-3 rounded-xl border border-white/10 text-white text-sm font-semibold hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                  >
                    {pendingOrder ? "Retry verification" : "Try again"} <ArrowRight size={14} />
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

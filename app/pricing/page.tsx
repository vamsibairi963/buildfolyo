"use client";

import { useState, useEffect, Suspense, useEffectEvent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import {
  Check, Zap, ArrowRight, Code2, Shield, Infinity, Sparkles, Crown,
  Unlock, Globe, BarChart3, LayoutDashboard, DownloadCloud, Server, Briefcase, Terminal,
  Phone, Lock, X
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { load } from "@cashfreepayments/cashfree-js";
import confetti from "canvas-confetti";
import { getUserAccount } from "@/lib/actions/user.actions";


type CreateOrderResponse = {
  order_id?: string;
  payment_session_id?: string;
  error?: string;
};

type PlanTier = "pro" | "developer";

type VerifyOrderResponse = {
  paid?: boolean;
  orderStatus?: string;
  error?: string;
};

function PricingContent() {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();
  const [loading, setLoading] = useState<PlanTier | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [purchasedPlan, setPurchasedPlan] = useState<PlanTier | null>(null);

  // ── Pre-Checkout Modal State ────────────────────────────────
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [pendingPlan, setPendingPlan] = useState<PlanTier | null>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const [currentPlan, setCurrentPlan] = useState<string>("FREE");

  const searchParams = useSearchParams();

  // Fetch the current plan on load
  useEffect(() => {
    async function fetchPlan() {
      if (isSignedIn) {
        try {
          const user = await getUserAccount();
          if (user && user.plan) {
            setCurrentPlan(user.plan);
          }
        } catch (e) {
          console.error("Failed to fetch user plan", e);
        }
      }
    }
    fetchPlan();
  }, [isSignedIn]);

  const runCelebration = useEffectEvent(() => {
    setShowSuccessModal(true);
    setError(null);

    const duration = 3 * 1000;
    const end = Date.now() + duration;

    // Dynamically change confetti colors based on the plan!
    const colors = purchasedPlan === "developer"
      ? ["#d946ef", "#f0abfc", "#ffffff"] // Fuchsia for Developer
      : ["#818cf8", "#c084fc", "#ffffff"]; // Indigo for Pro

    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };

    frame();
  });

  const verifyOrder = useEffectEvent(async (orderId: string) => {
    let lastStatus = "";

    for (let attempt = 0; attempt < 6; attempt += 1) {
      const res = await fetch("/api/cashfree/verify-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });

      const data = ((await res.json().catch(() => ({}))) || {}) as VerifyOrderResponse;
      lastStatus = data.orderStatus || "";

      if (res.ok && data.paid) {
        runCelebration();
        router.refresh();
        return true;
      }

      if (lastStatus !== "ACTIVE") {
        break;
      }

      await new Promise((resolve) => setTimeout(resolve, 1200));
    }

    if (lastStatus === "ACTIVE") {
      setError("Payment is still being confirmed. Your account will update automatically once Cashfree marks it as paid.");
      return false;
    }

    setError("Your payment was not completed. Please try again.");
    return false;
  });

  // --- THE CELEBRATION & POPUP LOGIC ---
  useEffect(() => {
    const status = searchParams.get("status");
    const orderId = searchParams.get("order_id");

    if (orderId) {
      void verifyOrder(orderId).finally(() => {
        window.history.replaceState({}, "", "/pricing");
      });
      return;
    }

    if (status === "SUCCESS") {
      runCelebration();
      router.refresh();
      window.history.replaceState({}, "", "/pricing");
      return;
    }

    if (status === "FAILED") {
      setError("Your payment could not be processed. Please try again.");
      window.history.replaceState({}, "", "/pricing");
    }
  }, [searchParams, router, runCelebration, verifyOrder]);

  const cashfreeMode = "production" as const;

  // Opens the pre-checkout modal for the given plan (instead of going straight to Cashfree)
  const openCheckoutModal = (plan: PlanTier) => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }
    setPendingPlan(plan);
    setPhoneNumber("");
    setPhoneError(null);
    setIsCheckoutModalOpen(true);
  };

  // Called when the user clicks "Continue to Payment" inside the modal
  const handleModalSubmit = async () => {
    const clean = phoneNumber.replace(/\s+/g, "");
    if (!/^\d{10}$/.test(clean)) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneError(null);
    setIsCheckoutModalOpen(false);
    if (pendingPlan) await handlePayment(pendingPlan, clean);
  };

  const handlePayment = async (plan: PlanTier, phone: string) => {
    setPurchasedPlan(plan); // Save the plan they selected before checkout
    setLoading(plan);
    setError(null);
    try {
      const res = await fetch("/api/create-cashfree-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, phoneNumber: phone })
      });
      const data = ((await res.json().catch(() => ({}))) || {}) as CreateOrderResponse;

      if (!res.ok || !data.payment_session_id || !data.order_id) {
        throw new Error(data.error || "Could not initialize payment. Please try again.");
      }

      const cashfree = await load({ mode: cashfreeMode });
      if (!cashfree) throw new Error("Payment SDK failed to initialize. Please refresh.");

      await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_modal",
      });

      await verifyOrder(data.order_id);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not initialize payment.";
      setError(message);
    } finally {
      setLoading(null);
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  // Setup Dynamic Content for the Success Modals
  const activePlan = purchasedPlan || "developer"; // Fallback just in case
  const isDev = activePlan === "developer";

  const proBenefits = [
    { text: "Premium Modules Unlocked", icon: Unlock },
    { text: "Custom Subdomain Routing", icon: Globe },
    { text: "Advanced Visitor Analytics", icon: BarChart3 },
    { text: "Professional Dashboard", icon: LayoutDashboard },
  ];

  const devBenefits = [
    { text: "Download Full Source Code", icon: DownloadCloud },
    { text: "Self-Host on Vercel/Netlify", icon: Server },
    { text: "Commercial Usage Rights", icon: Briefcase },
    { text: "Core Developer Functionality", icon: Terminal },
  ];

  const currentBenefits = isDev ? devBenefits : proBenefits;

  return (
    <div className="max-w-[1200px] mx-auto relative z-10 pt-24 pb-16 px-6 w-full flex flex-col items-center">

      {/* --- SUCCESS MODAL OVERLAY --- */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`bg-[#0A0A0B] border rounded-[2rem] p-8 md:p-12 max-w-lg w-full relative overflow-hidden ${isDev
                  ? "border-fuchsia-500/30 shadow-[0_0_80px_rgba(217,70,239,0.2)]"
                  : "border-indigo-500/30 shadow-[0_0_80px_rgba(99,102,241,0.2)]"
                }`}
            >
              {/* Dynamic Background Glow */}
              <div className={`absolute -top-20 -right-20 w-64 h-64 blur-[80px] rounded-full pointer-events-none ${isDev ? "bg-fuchsia-500/20" : "bg-indigo-500/20"
                }`} />

              <div className="relative z-10 flex flex-col items-center text-center">

                {/* Dynamic Header Icon */}
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 border ${isDev
                    ? "bg-fuchsia-500/10 border-fuchsia-500/20 shadow-[0_0_30px_rgba(217,70,239,0.3)] text-fuchsia-400"
                    : "bg-indigo-500/10 border-indigo-500/20 shadow-[0_0_30px_rgba(99,102,241,0.3)] text-indigo-400"
                  }`}>
                  {isDev ? <Code2 className="w-10 h-10" /> : <Crown className="w-10 h-10" />}
                </div>

                <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
                  {isDev ? "Developer Unlocked!" : "Pro Tier Unlocked!"}
                </h2>
                <p className="text-zinc-400 font-medium mb-8">
                  {isDev
                    ? "Welcome to the elite club. You now own the code. Here is what you just unlocked:"
                    : "Your account has been upgraded. You now have access to premium features:"}
                </p>

                {/* Dynamic Benefits List */}
                <div className="w-full space-y-4 mb-10 text-left bg-white/[0.02] border border-white/5 p-6 rounded-2xl">
                  {currentBenefits.map((benefit, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (i * 0.1) }}
                      className="flex items-center gap-4 text-zinc-300 font-medium"
                    >
                      <div className={`p-2.5 rounded-xl border ${isDev
                          ? "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400"
                          : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                        }`}>
                        <benefit.icon size={20} className="stroke-[2.5]" />
                      </div>
                      {benefit.text}
                    </motion.div>
                  ))}
                </div>

                <button
                  onClick={() => router.push("/dashboard")}
                  className="w-full py-4 rounded-xl text-black bg-white font-bold text-lg hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2 hover:-translate-y-0.5"
                >
                  Explore Dashboard <Sparkles size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── PRE-CHECKOUT MODAL ─────────────────────────────────────────── */}
      <AnimatePresence>
        {isCheckoutModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={(e) => { if (e.target === e.currentTarget) setIsCheckoutModalOpen(false); }}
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
                onClick={() => setIsCheckoutModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-zinc-500 hover:text-white hover:bg-white/10 transition-all"
              >
                <X size={16} />
              </button>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 text-indigo-400">
                <Lock size={24} />
              </div>

              <h2 className="text-2xl font-bold text-white tracking-tight mb-1">Secure Checkout</h2>
              <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
                We need your mobile number to create a secure payment session via Cashfree.
                Your number is only shared with the payment gateway.
              </p>

              {/* Phone input */}
              <div className="mb-2">
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">
                  Mobile Number
                </label>
                <div className="relative">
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
                    onKeyDown={(e) => { if (e.key === "Enter") handleModalSubmit(); }}
                    className={`w-full pl-28 pr-5 py-4 rounded-xl border bg-white/[0.04] text-white text-base font-semibold outline-none transition-all placeholder-zinc-700
                      ${phoneError
                        ? "border-red-500/60 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                        : "border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40"
                      }`}
                    autoFocus
                  />
                </div>
                {phoneError && (
                  <p className="mt-2 text-xs text-red-400 font-medium">{phoneError}</p>
                )}
              </div>

              <p className="text-[11px] text-zinc-600 mb-8">
                10-digit Indian mobile number. No country code needed.
              </p>

              {/* CTA */}
              <button
                onClick={handleModalSubmit}
                disabled={loading !== null}
                className="w-full py-4 rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              >
                {loading !== null ? (
                  <><span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Initializing...</>
                ) : (
                  <><Lock size={15} /> Continue to Payment</>
                )}
              </button>

              <p className="mt-5 flex items-center justify-center gap-2 text-xs text-zinc-600">
                <Shield size={11} /> Secured by Cashfree Payments
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-3xl mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-400 text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          Production-Ready Pricing
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 leading-[1.05] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
          Invest in your career. <br />
          Ship your portfolio.
        </h1>

        <p className="text-lg text-zinc-500 font-light max-w-2xl mx-auto leading-relaxed">
          Simple, transparent pricing. Upgrade your architecture and unlock custom domains, premium templates, and zero branding.
        </p>

        {error && (
          <div className="mt-6 px-4 py-3 bg-red-950/30 border border-red-900/50 text-red-400 rounded-lg text-sm inline-block">
            {error}
          </div>
        )}
      </motion.div>

      {/* --- PRICING GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-center max-w-5xl mx-auto relative">

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-500/10 blur-[120px] pointer-events-none rounded-full -z-10" />

        {/* 1. COMMUNITY TIER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="h-[520px] bg-black border border-white/5 rounded-3xl p-8 flex flex-col relative overflow-hidden group"
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          <h3 className="text-xl font-medium text-white tracking-tight mb-2">Community</h3>
          <p className="text-sm text-zinc-500 mb-8">For students and beginners.</p>

          <div className="mb-8 flex items-baseline gap-1">
            <span className="text-4xl font-bold text-white tracking-tighter">₹0</span>
            <span className="text-zinc-500 font-medium">/ year</span>
          </div>

          <button
            onClick={() => {
              if (currentPlan !== "FREE") router.push("/dashboard");
              else if (!isSignedIn) router.push("/sign-up");
            }}
            disabled={currentPlan === "FREE" && isSignedIn}
            className={`w-full py-3 rounded-xl cursor-pointer text-sm font-medium transition-all mb-10 flex items-center justify-center gap-2 ${
              currentPlan === "FREE" && isSignedIn
                ? "bg-zinc-900/50 text-zinc-500 border border-zinc-800/50 cursor-not-allowed"
                : "text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800"
            }`}
            suppressHydrationWarning
          >
            {isLoaded ? (isSignedIn ? (currentPlan === "FREE" ? "Current Plan" : "Included in your plan") : "Deploy for Free") : "Deploy for Free"}
          </button>

          <div className="space-y-4 flex-1">
            {[
              "Access to Free Modules",
              "buildfolyo.com/username routing",
              "Standard Dashboard",
              "Access to Standard Functionality",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm text-zinc-400">
                <Check size={14} className="text-zinc-600" />
                {feature}
              </div>
            ))}
          </div>
        </motion.div>

        {/* 2. PRO TIER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="h-[560px] bg-[#0A0A0B] border border-indigo-500/30 rounded-[2rem] p-8 flex flex-col relative shadow-[0_0_80px_-20px_rgba(99,102,241,0.2)] z-10"
        >
          <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />

          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-white tracking-tight">Pro User</h3>
            <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest border border-indigo-500/20">
              Launch Deal
            </span>
          </div>
          <p className="text-sm text-zinc-400 mb-8">For professionals scaling their career.</p>

          <div className="mb-8 flex flex-col">
            <span className="text-zinc-600 line-through text-xs font-medium decoration-zinc-600 mb-1">₹399 / year</span>
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-bold text-white tracking-tighter">₹39</span>
              <span className="text-indigo-400 font-medium">/ year</span>
            </div>
          </div>

          <button
            onClick={() => openCheckoutModal("pro")}
            disabled={loading !== null || currentPlan === "PRO" || currentPlan === "DEVELOPER"}
            className={`w-full py-3 rounded-xl cursor-pointer text-sm font-semibold transition-all mb-10 flex items-center justify-center gap-2 disabled:opacity-50 ${
              currentPlan === "PRO" || currentPlan === "DEVELOPER"
                ? "bg-zinc-900/40 text-zinc-500 border border-zinc-800/50 cursor-not-allowed"
                : "text-black bg-white hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            }`}
          >
            {loading === "pro" ? "Initializing..." : 
             currentPlan === "PRO" ? "Current Plan" : 
             currentPlan === "DEVELOPER" ? "Included in Developer Plan" : 
             <>Upgrade to Pro <ArrowRight size={16} /></>}
          </button>

          <div className="space-y-4 flex-1">
            {[
              "Everything in Standard",
              "All Premium Modules Unlocked",
              "Custom Sub Domain Name Support",
              "Advanced Visitor Analytics",
              "Professional Dashboard",
              "Access Pro Functionality",
              "Priority Email Support",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm text-zinc-300">
                <div className="rounded-full bg-indigo-500/20 p-0.5">
                  <Check size={12} className="text-indigo-400 stroke-[3]" />
                </div>
                {feature}
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3. DEVELOPER TIER (FUCHSIA GLOW) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="h-[580px] bg-[#0A0A0B] border border-fuchsia-500/30 rounded-[2rem] p-8 flex flex-col relative shadow-[0_0_80px_-20px_rgba(217,70,239,0.15)] z-10"
        >
          <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-fuchsia-400 to-transparent" />

          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-white tracking-tight">Developer</h3>
            <span className="px-2.5 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-400 text-[10px] font-bold uppercase tracking-widest border border-fuchsia-500/20">
              Source Code
            </span>
          </div>
          <p className="text-sm text-zinc-400 mb-8">Own the code. Host it anywhere.</p>

          <div className="mb-8 flex flex-col">
            <span className="text-zinc-600 line-through text-xs font-medium decoration-zinc-600 mb-1">₹999 / year</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-white tracking-tighter">₹399</span>
              <span className="text-fuchsia-400 font-medium">/ year</span>
            </div>
          </div>

          <button
            onClick={() => openCheckoutModal("developer")}
            disabled={loading !== null || currentPlan === "DEVELOPER"}
            className={`w-full py-3 rounded-xl cursor-pointer text-sm font-semibold transition-all mb-10 flex items-center justify-center gap-2 disabled:opacity-50 ${
              currentPlan === "DEVELOPER"
                ? "bg-zinc-900/40 text-fuchsia-500/50 border border-fuchsia-500/20 cursor-not-allowed"
                : "text-white bg-fuchsia-600 hover:bg-fuchsia-500 shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)]"
            }`}
          >
            {loading === "developer" ? "Initializing..." : 
             currentPlan === "DEVELOPER" ? "Current Plan" :
             <>Get source code <Code2 size={16} /></>}3          </button>

          <div className="space-y-4 flex-1">
            {[
              "Everything in Pro",
              "Can Download All Next.js source code Templates ",
              "Self-host (Vercel, Netlify)",
              "Commercial Usage Rights",
              "Priority Developer Support",
              "Access to Core buildfolyo Developer Functionality"
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm text-zinc-300">
                <div className="rounded-full bg-fuchsia-500/20 p-0.5">
                  <Check size={12} className="text-fuchsia-400 stroke-[3]" />
                </div>
                {feature}
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* --- TRUST FOOTER --- */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}
        className="mt-12 flex items-center justify-center gap-6 text-zinc-600 text-xs font-medium"
      >
        <div className="flex items-center gap-2"><Shield size={14} className="text-zinc-500" /> Bank-grade Security via Cashfree</div>
        <div className="w-1 h-1 rounded-full bg-zinc-800" />
        <div className="flex items-center gap-2"><Infinity size={14} className="text-zinc-500" /> Cancel subscription at any time</div>
      </motion.div>

    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col font-sans selection:bg-indigo-500/30">
      <Navbar />

      {/* EXTREMELY SUBTLE BACKGROUND TEXTURE */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-50" />

      <Suspense fallback={
        <div className="flex-1 flex items-center justify-center h-screen">
          <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <PricingContent />
      </Suspense>
    </div>
  );
}
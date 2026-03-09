"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Sparkles, Clock, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion, Variants } from "framer-motion";
import { load } from "@cashfreepayments/cashfree-js";
import confetti from "canvas-confetti";

type CashfreeMode = "sandbox" | "production";

type CreateOrderResponse = {
  payment_session_id?: string;
  error?: string;
};

// SearchParams needs to be wrapped in Suspense in Next.js 13+
function PricingContent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

  const features = [
    "Full access to all Pro Templates",
    "Download Source Code for Pro Templates",
    "Advanced Portfolio Analytics Dashboard",
    "Custom Domain Support",
    "Remove all Folyo Branding",
    "Priority Developer Support",
  ];

  // --- NEW: Handle Post-Payment Popups & Effects ---
  useEffect(() => {
    const status = searchParams.get("status");
    
    if (status === "SUCCESS") {
      // 1. Fire the Celebration!
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#8b5cf6", "#d946ef", "#ffffff"],
      });

      // 2. Clear URL parameters without refreshing (Optional)
      window.history.replaceState({}, "", "/pricing");
      
      // 3. Show a custom success state or modal
      alert("Welcome to Folyo Pro! Your account has been upgraded.");
    }

    if (status === "FAILED") {
      setError("Payment failed. Please try again or contact support if money was deducted.");
      window.history.replaceState({}, "", "/pricing");
    }
  }, [searchParams]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  const cashfreeMode: CashfreeMode =
    process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT?.toLowerCase() === "production"
      ? "production"
      : "sandbox";

  const handlePayment = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/create-cashfree-order", { method: "POST" });
      const data = ((await res.json().catch(() => ({}))) || {}) as CreateOrderResponse;

      if (!res.ok || !data.payment_session_id) {
        throw new Error(data.error || "Could not initialize payment. Please try again.");
      }

      const cashfree = await load({ mode: cashfreeMode });
      if (!cashfree) {
        throw new Error("Payment SDK failed to initialize. Please refresh and try again.");
      }

      await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_modal",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not initialize payment. Please try again.";
      console.error("Payment failed:", error);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto relative z-10 pt-28 pb-12 px-6 lg:px-12 flex-1 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-8 w-full">
      {/* LEFT COLUMN: Copy & Value Prop */}
      <motion.div 
        className="flex-1 w-full max-w-2xl text-center lg:text-left"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-bold mb-8">
          <Sparkles size={16} />
          <span>Folyo Pro Launch Special</span>
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-black tracking-tighter mb-6 leading-[1.1]">
          Unlock your full <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400">
            developer potential.
          </span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
          Join top developers building world-class portfolios in seconds. Get 3 months of full access to premium templates, source code, and advanced analytics for a fraction of the cost.
        </motion.p>

        <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-6 text-zinc-500 font-medium text-sm">
           <div className="flex items-center gap-2">
             <ShieldCheck className="text-green-400" size={20} />
             Secure One-Time Payment
           </div>
           <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
           <div className="flex items-center gap-2">
             <Zap className="text-yellow-400" size={20} />
             Instant Access
           </div>
        </motion.div>
      </motion.div>

      {/* RIGHT COLUMN: The Pricing Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md lg:w-[480px] shrink-0 relative"
      >
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20 w-[85%]">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-bold py-2 px-4 rounded-xl shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 w-full border border-white/20">
            <Clock size={16} />
            Limited Time Offer Ends Soon
          </div>
        </div>

        <div className="bg-zinc-950/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden border-t-violet-500/30">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-violet-600/20 blur-[60px] rounded-full pointer-events-none" />
          <div className="relative z-10 mt-2">
            <div className="mb-8">
              <h3 className="text-2xl font-black text-white mb-2">Pro 3-Month Pass</h3>
              <p className="text-sm text-zinc-400 font-medium">One-time payment. 3 months of power.</p>
            </div>

            <div className="mb-10 flex flex-col">
              <span className="text-zinc-500 line-through text-lg font-bold decoration-red-500/50 decoration-2 mb-1">
                ₹999
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black tracking-tighter text-white">₹39</span>
                <span className="text-zinc-400 font-bold tracking-wide">/ 3 months</span>
              </div>
            </div>

            <motion.button 
              onClick={handlePayment}
              disabled={loading}
              whileHover={!loading ? { scale: 1.02 } : undefined}
              whileTap={!loading ? { scale: 0.98 } : undefined}
              className="w-full py-4 cursor-pointer rounded-xl font-black text-lg mb-10 bg-white text-black hover:bg-violet-600 hover:text-white transition-colors duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {loading ? "Connecting securely..." : <>Claim Offer Now <ArrowRight size={20} /></>}
            </motion.button>
            {error ? <p className="mb-6 text-sm text-red-400 font-medium text-center">{error}</p> : null}

            <div className="space-y-4">
              <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">
                Everything Included:
              </p>
              {features.map((feature, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + (idx * 0.1) }}
                  className="flex items-start gap-4 text-sm text-zinc-300 font-medium"
                >
                  <div className="bg-violet-500/20 rounded-full p-1 mt-0.5">
                    <Check size={14} className="text-violet-400 shrink-0 stroke-[3]" />
                  </div>
                  <span className="leading-snug">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Wrapper for Next.js Suspense boundary
export default function PricingPage() {
  return (
    <>
      <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden flex flex-col">
        <Navbar />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <Suspense fallback={<div className="flex-1 flex items-center justify-center">Loading...</div>}>
          <PricingContent />
        </Suspense>
      </div>
    </>
  );
}
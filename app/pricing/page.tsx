"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Sparkles, Clock, Zap, ShieldCheck, ArrowRight, Infinity } from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion, Variants } from "framer-motion";
import { load } from "@cashfreepayments/cashfree-js";
import confetti from "canvas-confetti";
import { toast } from "sonner";

type CashfreeMode = "sandbox" | "production";

type CreateOrderResponse = {
  payment_session_id?: string;
  error?: string;
};

type BillingCycle = "yearly" | "lifetime";

function PricingContent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("yearly");
  const searchParams = useSearchParams();

  const features = [
    "Full access to all Pro Templates",
    "Custom Domain & Wildcard Support",
    "Remove all Folyo Branding",
    "Download Template Source Code",
    "Advanced Analytics Dashboard",
    "Priority Developer Support",
  ];

  // --- Handle Post-Payment Popups & Effects ---
  useEffect(() => {
    const status = searchParams.get("status");
    
    if (status === "SUCCESS") {
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ["#8b5cf6", "#d946ef", "#ffffff"] });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ["#8b5cf6", "#d946ef", "#ffffff"] });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();

      toast.success("Welcome to BuildFolyo Pro!", {
        description: "Your account has been upgraded. All premium features are unlocked.",
        icon: <Sparkles className="text-violet-400" />,
        style: { background: '#050505', border: '1px solid rgba(139, 92, 246, 0.3)', color: '#fff' }
      });

      window.history.replaceState({}, "", "/dashboard");
    }

    if (status === "FAILED") {
      toast.error("Payment Failed", {
        description: "Your payment could not be processed. Please try again.",
        style: { background: '#050505', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#fff' }
      });
      window.history.replaceState({}, "", "/pricing");
    }
  }, [searchParams]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  const cashfreeMode: CashfreeMode = process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT?.toLowerCase() === "production" ? "production" : "sandbox";

  const handlePayment = async () => {
    setLoading(true);
    setError(null);
    try {
      // Send the selected billing cycle to the backend
      const res = await fetch("/api/create-cashfree-order", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: billingCycle })
      });
      const data = ((await res.json().catch(() => ({}))) || {}) as CreateOrderResponse;

      if (!res.ok || !data.payment_session_id) {
        throw new Error(data.error || "Could not initialize payment. Please try again.");
      }

      const cashfree = await load({ mode: cashfreeMode });
      if (!cashfree) throw new Error("Payment SDK failed to initialize. Please refresh.");

      await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_modal",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not initialize payment.";
      console.error("Payment failed:", error);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto relative z-10 pt-28 pb-12 px-6 lg:px-12 flex-1 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-8 w-full">
      {/* LEFT COLUMN: Copy & Value Prop */}
      <motion.div className="flex-1 w-full max-w-2xl text-center lg:text-left" variants={containerVariants} initial="hidden" animate="visible">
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
          Join top developers building world-class portfolios in seconds. Upgrade to Pro for custom domains, premium templates, and zero branding.
        </motion.p>

        <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-6 text-zinc-500 font-medium text-sm">
           <div className="flex items-center gap-2"><ShieldCheck className="text-green-400" size={20} /> Secure Checkout</div>
           <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
           <div className="flex items-center gap-2"><Zap className="text-yellow-400" size={20} /> Instant Access</div>
        </motion.div>
      </motion.div>

      {/* RIGHT COLUMN: The Pricing Card */}
      <motion.div initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }} className="w-full max-w-md lg:w-[480px] shrink-0 relative">
        
        {/* The Animated Toggle */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-20 w-full max-w-[280px]">
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-1 rounded-full flex relative shadow-xl">
            {/* Active Highlight Background */}
            <motion.div 
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-violet-600 rounded-full"
              animate={{ left: billingCycle === "yearly" ? "4px" : "50%" }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
            />
            <button onClick={() => setBillingCycle("yearly")} className={`relative z-10 w-1/2 py-2 text-sm font-bold transition-colors ${billingCycle === "yearly" ? "text-white" : "text-zinc-400 hover:text-white"}`}>
              Yearly
            </button>
            <button onClick={() => setBillingCycle("lifetime")} className={`relative z-10 w-1/2 py-2 text-sm font-bold flex items-center justify-center gap-1 transition-colors ${billingCycle === "lifetime" ? "text-white" : "text-zinc-400 hover:text-white"}`}>
              Lifetime <Infinity size={14} />
            </button>
          </div>
        </div>

        <div className="bg-zinc-950/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden border-t-violet-500/30">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-violet-600/20 blur-[60px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 mt-2">
            <div className="mb-8">
              <h3 className="text-2xl font-black text-white mb-2">
                {billingCycle === "yearly" ? "Pro Developer" : "Founder's Pass"}
              </h3>
              <p className="text-sm text-zinc-400 font-medium">
                {billingCycle === "yearly" ? "Billed annually. Cancel anytime." : "Pay once. Yours forever."}
              </p>
            </div>

            {/* Dynamic Price Display */}
            <div className="mb-10 flex flex-col h-[80px] justify-center">
              <span className="text-zinc-500 line-through text-lg font-bold decoration-red-500/50 decoration-2 mb-1">
                {billingCycle === "yearly" ? "₹999" : "₹1,999"}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black tracking-tighter text-white">
                  {billingCycle === "yearly" ? "₹39" : "₹999"}
                </span>
                <span className="text-zinc-400 font-bold tracking-wide">
                  {billingCycle === "yearly" ? "/ year" : "/ forever"}
                </span>
              </div>
            </div>

            <motion.button 
              onClick={handlePayment}
              disabled={loading}
              whileHover={!loading ? { scale: 1.02 } : undefined}
              whileTap={!loading ? { scale: 0.98 } : undefined}
              className="w-full py-4 cursor-pointer rounded-xl font-black text-lg mb-10 bg-white text-black hover:bg-violet-600 hover:text-white transition-colors duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {loading ? "Connecting securely..." : <>Claim {billingCycle === "yearly" ? "Yearly" : "Lifetime"} Deal <ArrowRight size={20} /></>}
            </motion.button>
            {error ? <p className="mb-6 text-sm text-red-400 font-medium text-center">{error}</p> : null}

            <div className="space-y-4">
              <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">Everything Included:</p>
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-4 text-sm text-zinc-300 font-medium">
                  <div className="bg-violet-500/20 rounded-full p-1 mt-0.5">
                    <Check size={14} className="text-violet-400 shrink-0 stroke-[3]" />
                  </div>
                  <span className="leading-snug">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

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
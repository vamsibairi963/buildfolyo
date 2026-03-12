"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Check, Zap, ArrowRight, Code2, Shield, Infinity } from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { load } from "@cashfreepayments/cashfree-js";
import confetti from "canvas-confetti";
import { toast } from "sonner";

type CashfreeMode = "sandbox" | "production";

type CreateOrderResponse = {
  payment_session_id?: string;
  error?: string;
};

type PlanTier = "pro" | "developer";

function PricingContent() {
  const router = useRouter();
  const [loading, setLoading] = useState<PlanTier | null>(null);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const status = searchParams.get("status");
    
    if (status === "SUCCESS") {
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ["#ffffff", "#a1a1aa", "#52525b"] });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ["#ffffff", "#a1a1aa", "#52525b"] });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();

      toast.success("Welcome to BuildFolyo Premium.", {
        description: "Your architecture is now unrestricted.",
        style: { background: '#000', border: '1px solid #27272a', color: '#fff' }
      });

      window.history.replaceState({}, "", "/dashboard");
    }

    if (status === "FAILED") {
      toast.error("Transaction Failed", {
        description: "Your payment could not be processed. Please try again.",
        style: { background: '#000', border: '1px solid #7f1d1d', color: '#fff' }
      });
      window.history.replaceState({}, "", "/pricing");
    }
  }, [searchParams]);

  const cashfreeMode: CashfreeMode = process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT?.toLowerCase() === "production" ? "production" : "sandbox";

  const handlePayment = async (plan: PlanTier) => {
    setLoading(plan);
    setError(null);
    try {
      const res = await fetch("/api/create-cashfree-order", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan })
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
      setError(message);
    } finally {
      setLoading(null);
    }
  };

  return (
    // 👇 FIX 1: Changed pt-32 to pt-24 to move the entire block higher up the page
    <div className="max-w-[1200px] mx-auto relative z-10 pt-24 pb-16 px-6 w-full flex flex-col items-center">
      
      {/* --- HERO SECTION --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        // 👇 FIX 2: Changed mb-24 to mb-12 to tighten the gap between text and cards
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
        
        {/* Ambient Glow behind the Pro card */}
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
            onClick={() => router.push("/sign-up")}
            className="w-full py-3 rounded-xl text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-all mb-10 flex items-center justify-center gap-2"
          >
            Deploy for Free
          </button>

          <div className="space-y-4 flex-1">
            {[
              "Access to Free Modules",
              "folyo.dev/username routing",
              "Standard Analytics",
              "Community Discord",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm text-zinc-400">
                <Check size={14} className="text-zinc-600" />
                {feature}
              </div>
            ))}
          </div>
        </motion.div>

        {/* 2. PRO TIER (THE FOCAL POINT) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="h-[560px] bg-[#0A0A0B] border border-indigo-500/30 rounded-[2rem] p-8 flex flex-col relative shadow-[0_0_80px_-20px_rgba(99,102,241,0.2)] z-10"
        >
          <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />
          
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-medium text-white tracking-tight">Pro Architect</h3>
            <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest border border-indigo-500/20">
              Launch Deal
            </span>
          </div>
          <p className="text-sm text-zinc-400 mb-8">For professionals scaling their career.</p>
          
          <div className="mb-8 flex flex-col">
            <span className="text-zinc-600 line-through text-xs font-medium decoration-zinc-600 mb-1">₹499 / year</span>
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-bold text-white tracking-tighter">₹39</span>
              <span className="text-indigo-400 font-medium">/ year</span>
            </div>
          </div>
          
          <button 
            onClick={() => handlePayment("pro")}
            disabled={loading !== null}
            className="w-full py-3 rounded-xl text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] mb-10 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading === "pro" ? "Initializing..." : <>Upgrade to Pro <ArrowRight size={16} /></>}
          </button>

          <div className="space-y-4 flex-1">
            {[
              "All Premium Modules Unlocked",
              "Custom Domain Name Support",
              "Remove Folyo Branding",
              "Advanced Visitor Analytics",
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

        {/* 3. DEVELOPER TIER */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="h-[520px] bg-black border border-white/5 rounded-3xl p-8 flex flex-col relative overflow-hidden group"
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          <h3 className="text-xl font-medium text-white tracking-tight mb-2">Developer</h3>
          <p className="text-sm text-zinc-500 mb-8">Own the code. Host it anywhere.</p>
          
          <div className="mb-8 flex flex-col">
            <span className="text-zinc-700 line-through text-xs font-medium decoration-zinc-700 mb-1">₹999 / year</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-white tracking-tighter">₹79</span>
              <span className="text-zinc-500 font-medium">/ year</span>
            </div>
          </div>
          
          <button 
            onClick={() => handlePayment("developer")}
            disabled={loading !== null}
            className="w-full py-3 rounded-xl text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-all mb-10 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading === "developer" ? "Initializing..." : <>Get Source Code <Code2 size={16} /></>}
          </button>

          <div className="space-y-4 flex-1">
            {[
              "Everything in Pro",
              "Download Next.js Source Code",
              "Self-host (Vercel, Netlify)",
              "Commercial Usage Rights",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm text-zinc-400">
                <Check size={14} className="text-zinc-600" />
                {feature}
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* --- TRUST FOOTER --- */}
      {/* 👇 FIX 3: Changed mt-20 to mt-12 to bring the footer slightly closer to the cards */}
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
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Check, Sparkles, Zap, ShieldCheck, ArrowRight, Code2, Globe, Infinity, Terminal } from "lucide-react";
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

type PlanTier = "pro" | "developer";

function PricingContent() {
  const router = useRouter();
  const [loading, setLoading] = useState<PlanTier | null>(null);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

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

      toast.success("Welcome to BuildFolyo Premium!", {
        description: "Your account has been upgraded successfully.",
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
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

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
      console.error("Payment failed:", error);
      setError(message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto relative z-10 pt-24 pb-20 px-6 lg:px-12 w-full flex flex-col items-center">
      
      {/* HEADER SECTION */}
      <motion.div className="text-center max-w-3xl mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-bold mb-6">
          <Zap size={16} />
          <span>Limited Time Launch Prices</span>
        </div>
        <h1 className="text-5xl lg:text-6xl font-black tracking-tighter mb-6 leading-[1.1]">
          Deploy your portfolio.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400">
            Scale your career.
          </span>
        </h1>
        <p className="text-lg text-zinc-400 font-medium">
          Choose the perfect architecture for your next big opportunity. Upgrade once, deploy forever.
        </p>
        {error && (
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm font-bold">
            {error}
          </div>
        )}
      </motion.div>

      {/* PRICING GRID */}
      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        animate="visible" 
        className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-stretch"
      >
        {/* ========================================= */}
        {/* 1. STARTER TIER                           */}
        {/* ========================================= */}
        <motion.div variants={itemVariants} className="bg-zinc-950/50 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col hover:border-white/20 transition-colors">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Terminal size={20} className="text-zinc-400"/> Community</h3>
            <p className="text-sm text-zinc-400 font-medium">Perfect for students and absolute beginners.</p>
          </div>
          <div className="mb-8 flex flex-col h-[80px] justify-center">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black tracking-tighter text-white">₹0</span>
              <span className="text-zinc-500 font-bold">/ forever</span>
            </div>
          </div>
          <button 
            onClick={() => router.push("/sign-up")}
            className="w-full py-3.5 rounded-xl font-bold text-base mb-8 bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            Start Building <ArrowRight size={18} />
          </button>
          <div className="space-y-4 flex-1">
            <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4">Core Infrastructure:</p>
            {[
              "Access to 20+ Free Modules",
              "Standard folyo.dev/username routing",
              "Basic Analytics Dashboard",
              "Community Support",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-zinc-300 font-medium">
                <Check size={16} className="text-zinc-500 shrink-0 mt-0.5" />
                <span className="leading-snug">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ========================================= */}
        {/* 2. PRO ARCHITECT TIER                     */}
        {/* ========================================= */}
        <motion.div variants={itemVariants} className="bg-zinc-900/80 backdrop-blur-2xl border border-violet-500/30 rounded-[2rem] p-8 flex flex-col relative shadow-[0_0_40px_rgba(139,92,246,0.15)] transform md:-translate-y-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-violet-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
            Most Popular
          </div>
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Globe size={20} className="text-violet-400"/> Pro User</h3>
            <p className="text-sm text-zinc-400 font-medium">For professionals ready to stand out.</p>
          </div>
          <div className="mb-8 flex flex-col h-[80px] justify-center">
            <span className="text-zinc-500 line-through text-sm font-bold decoration-red-500/50 decoration-2 mb-1">₹499 (Save 92%)</span>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black tracking-tighter text-white">₹39</span>
              <span className="text-violet-400 font-bold">/ lifetime</span>
            </div>
          </div>
          <button 
            onClick={() => handlePayment("pro")}
            disabled={loading !== null}
            className="w-full py-3.5 rounded-xl font-black text-base mb-8 bg-violet-600 text-white hover:bg-violet-500 transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading === "pro" ? "Processing..." : <>Claim Pro Deal <ArrowRight size={18} /></>}
          </button>
          <div className="space-y-4 flex-1">
            <p className="text-xs font-black text-violet-400 uppercase tracking-widest mb-4">Everything in Free, plus:</p>
            {[
              "Unlock 60+ Premium Pro Modules",
              "Custom Subdomain Integration",
              "Remove all Folyo Branding",
              "Advanced Visitor Analytics",
              "Priority Email Support",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-zinc-200 font-medium">
                <div className="bg-violet-500/20 rounded-full p-0.5 mt-0.5"><Check size={12} className="text-violet-400 shrink-0 stroke-[3]" /></div>
                <span className="leading-snug">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ========================================= */}
        {/* 3. PRO DEVELOPER TIER                     */}
        {/* ========================================= */}
        <motion.div variants={itemVariants} className="bg-zinc-950/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col relative hover:border-fuchsia-500/30 transition-colors group">
          <div className="absolute -inset-0.5 bg-gradient-to-b from-fuchsia-500/20 to-transparent rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="relative z-10">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Code2 size={20} className="text-fuchsia-400"/> Pro Developer</h3>
              <p className="text-sm text-zinc-400 font-medium">Own the code. Ultimate flexibility.</p>
            </div>
            <div className="mb-8 flex flex-col h-[80px] justify-center">
              <span className="text-zinc-500 line-through text-sm font-bold decoration-red-500/50 decoration-2 mb-1">₹999 (Save 92%)</span>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-tighter text-white">₹79</span>
                <span className="text-fuchsia-400 font-bold">/ lifetime</span>
              </div>
            </div>
            <button 
              onClick={() => handlePayment("developer")}
              disabled={loading !== null}
              className="w-full py-3.5 rounded-xl font-black text-base mb-8 bg-white text-black hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading === "developer" ? "Processing..." : <>Claim Dev Deal <Code2 size={18} /></>}
            </button>
            <div className="space-y-4 flex-1">
              <p className="text-xs font-black text-fuchsia-400 uppercase tracking-widest mb-4">Everything in Pro, plus:</p>
              {[
                "Download full Next.js Source Code",
                "Self-host anywhere (Vercel, Netlify)",
                "Commercial Usage Rights",
                "Early access to beta templates",
                "Direct Developer Discord Access",
              ].map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-zinc-200 font-medium">
                  <div className="bg-fuchsia-500/20 rounded-full p-0.5 mt-0.5"><Check size={12} className="text-fuchsia-400 shrink-0 stroke-[3]" /></div>
                  <span className="leading-snug">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </motion.div>

      {/* TRUST FOOTER */}
      <motion.div variants={itemVariants} initial="hidden" animate="visible" className="mt-16 flex flex-wrap items-center justify-center gap-6 text-zinc-500 font-medium text-sm">
         <div className="flex items-center gap-2"><ShieldCheck className="text-green-400" size={18} /> Bank-grade Security via Cashfree</div>
         <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-zinc-800" />
         <div className="flex items-center gap-2"><Infinity className="text-blue-400" size={18} /> One-time payment, yours forever</div>
      </motion.div>

    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden flex flex-col">
        <Navbar />
        {/* Background Grid & Blobs */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <Suspense fallback={<div className="flex-1 flex items-center justify-center font-bold tracking-widest text-violet-500 animate-pulse">INITIALIZING SECURE CHECKOUT...</div>}>
          <PricingContent />
        </Suspense>
      </div>
    </>
  );
}
"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, ArrowRight, Check, X, Loader2, ExternalLink, Copy,
  LayoutTemplate, Lock, Zap, HardDrive, ShieldCheck, CalendarDays, Crown, Code2
} from "lucide-react";

import { getUserAccount, updateUserAccount, checkUsernameAvailability } from "@/lib/actions/user.actions";
import { PORTFOLIO_TEMPLATES, normalizeTemplateId } from "@/lib/config/templates";

interface DashboardState {
  name: string;
  email: string;
  username: string;
  theme: string;
  plan: string;
  activatedAt: string | null;
  expiresAt: string | null;
}

// ============================================================================
// CUSTOM HANDCRAFTED ANIMATED SVGS (Replacing Basic Icons)
// ============================================================================

const AnimatedNetworkSVG = () => (
  <svg viewBox="0 0 100 100" className="w-9 h-9 drop-shadow-[0_0_12px_rgba(139,92,246,0.8)]">
    {/* Orbiting rings creating a 3D globe effect */}
    <motion.ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="#8b5cf6" strokeWidth="3" transform="rotate(30 50 50)" />
    <motion.ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="#c084fc" strokeWidth="2" transform="rotate(-30 50 50)" />
    <motion.ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="#a78bfa" strokeWidth="1" transform="rotate(90 50 50)" />
    {/* Orbiting data packet */}
    <motion.circle cx="50" cy="10" r="4" fill="#ffffff" animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "50px 50px" }} className="drop-shadow-[0_0_8px_rgba(255,255,255,1)]" />
    <circle cx="50" cy="50" r="8" fill="#d946ef" className="animate-pulse" />
  </svg>
);

const AnimatedArchSVG = () => (
  <svg viewBox="0 0 100 100" className="w-9 h-9 drop-shadow-[0_0_12px_rgba(139,92,246,0.8)]">
    {/* Microchip Base */}
    <rect x="25" y="25" width="50" height="50" rx="8" fill="#000" stroke="#8b5cf6" strokeWidth="4" />
    {/* Pulsing Core */}
    <motion.rect x="38" y="38" width="24" height="24" rx="4" fill="#c084fc" animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity }} />
    {/* Data Traces Drawing In and Out */}
    <motion.path d="M 25 35 L 5 35 M 25 50 L 5 50 M 25 65 L 5 65 M 75 35 L 95 35 M 75 50 L 95 50 M 75 65 L 95 65 M 35 25 L 35 5 M 50 25 L 50 5 M 65 25 L 65 5 M 35 75 L 35 95 M 50 75 L 50 95 M 65 75 L 65 95" fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
  </svg>
);

const AnimatedTelemetrySVG = () => (
  <svg viewBox="0 0 100 100" className="w-9 h-9 drop-shadow-[0_0_12px_rgba(139,92,246,0.8)]">
    {/* Grid Lines */}
    <line x1="10" y1="90" x2="90" y2="90" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
    <line x1="10" y1="10" x2="10" y2="90" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
    {/* Animated Bars */}
    <motion.rect x="25" y="50" width="10" height="40" rx="3" fill="#8b5cf6" initial={{ height: 10, y: 80 }} animate={{ height: 40, y: 50 }} transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }} />
    <motion.rect x="50" y="30" width="10" height="60" rx="3" fill="#c084fc" initial={{ height: 20, y: 70 }} animate={{ height: 60, y: 30 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", delay: 0.2 }} />
    <motion.rect x="75" y="15" width="10" height="75" rx="3" fill="#fbcfe8" initial={{ height: 30, y: 60 }} animate={{ height: 75, y: 15 }} transition={{ duration: 1.8, repeat: Infinity, repeatType: "reverse", delay: 0.4 }} />
  </svg>
);

const AnimatedBillingSVG = () => (
  <svg viewBox="0 0 100 100" className="w-9 h-9 drop-shadow-[0_0_12px_rgba(167,139,250,0.8)]">
    <rect x="10" y="25" width="80" height="50" rx="8" fill="none" stroke="#a78bfa" strokeWidth="4" />
    <path d="M 10 40 L 90 40" stroke="#8b5cf6" strokeWidth="4" />
    <rect x="22" y="55" width="16" height="10" rx="3" fill="#c084fc" />
    <motion.circle cx="75" cy="60" r="5" fill="#fbcfe8" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity }} />
    <motion.circle cx="60" cy="60" r="5" fill="#fbcfe8" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }} />
    {/* Holographic Sheen Sweep */}
    <motion.path d="M 15 70 L 40 30" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.5" animate={{ x: [-20, 80], opacity: [0, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} style={{ clipPath: "polygon(10px 25px, 90px 25px, 90px 75px, 10px 75px)" }} />
  </svg>
);


export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  
  const [formData, setFormData] = useState<DashboardState>({
    name: "", email: "Loading...", username: "", theme: "default", plan: "FREE", activatedAt: null, expiresAt: null
  });
  
  const [isLoading, setIsLoading] = useState(true);

  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [isSavingUsername, setIsSavingUsername] = useState(false);
  const [originalUsername, setOriginalUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showRoutingSuccess, setShowRoutingSuccess] = useState(false);
  
  const [routingTab, setRoutingTab] = useState<"standard" | "pro">("standard");

  const [totalViews, setTotalViews] = useState<number | string>("---");
  const [uniqueVisitors, setUniqueVisitors] = useState<number | string>("---");
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!isLoaded || !user?.id) return;
      setIsLoadingAnalytics(true);
      try {
        const response = await fetch('/api/analytics?userId=' + user.id);
        const data = await response.json();
        if (data.totalViews !== undefined) {
          setTotalViews(data.totalViews);
          setUniqueVisitors(data.uniqueVisitors);
        } else {
          setTotalViews(0); setUniqueVisitors(0);
        }
      } catch (error) {
        setTotalViews(0); setUniqueVisitors(0);
      } finally {
        setIsLoadingAnalytics(false);
      }
    };
    fetchAnalytics();
  }, [isLoaded, user]);

  useEffect(() => {
    const loadAccount = async () => {
      const dbUser = await getUserAccount();
      if (dbUser) {
        setFormData({
          name: dbUser.name || "", 
          email: dbUser.email || "",
          username: dbUser.username || "", 
          theme: dbUser.theme || "default",
          plan: dbUser.plan || "FREE",
          activatedAt: dbUser.subscriptionDetails?.activatedAt || null,
          expiresAt: dbUser.subscriptionDetails?.expiresAt || null,
        });
        setOriginalUsername(dbUser.username || "");
      }
      setIsLoading(false);
    };
    loadAccount();
  }, []);

  useEffect(() => {
    if (!isEditingUsername || !formData.username) {
      setUsernameError(""); 
      setIsCheckingUsername(false);
      return;
    }

    if (formData.username === originalUsername) {
      setUsernameError(""); 
      setIsCheckingUsername(false); 
      return; 
    }

    setIsCheckingUsername(true); 
    setUsernameError("");
    
    const delayDebounceFn = setTimeout(async () => {
      const formatted = formData.username.toLowerCase().replace(/[^a-z0-9-]/g, '-');
      const result = await checkUsernameAvailability(formatted);
      if (!result.available && result.error) {
        setUsernameError(result.error);
      }
      setIsCheckingUsername(false);
    }, 500);
    
    return () => clearTimeout(delayDebounceFn);
  }, [formData.username, isEditingUsername, originalUsername]);

  const handleUsernameSave = async () => {
    if (formData.username === originalUsername) { 
      setIsEditingUsername(false); 
      setUsernameError(""); 
      return; 
    }
    
    setIsSavingUsername(true); 
    setUsernameError("");
    const formattedUsername = formData.username.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    const result = await updateUserAccount({ name: formData.name, username: formattedUsername });
    
    if (result.success) {
      setFormData(prev => ({ ...prev, username: formattedUsername }));
      setOriginalUsername(formattedUsername);
      setIsEditingUsername(false);
      triggerSuccessToast();
    } else {
      setUsernameError(result.error || "Username taken.");
    }
    setIsSavingUsername(false);
  };

  const triggerSuccessToast = () => {
    setShowRoutingSuccess(true);
    setTimeout(() => setShowRoutingSuccess(false), 3500);
  };

  const copyToClipboard = (domain: string) => {
    navigator.clipboard.writeText(`https://${domain}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "---";
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const activeTemplate = PORTFOLIO_TEMPLATES.find(t => t.id === normalizeTemplateId(formData.theme)) || PORTFOLIO_TEMPLATES[0];
  const isProActive = formData.plan === "PRO" || formData.plan === "DEVELOPER";

  // Unified Theme Generator
  const getPlanTheme = () => {
    if (formData.plan === "DEVELOPER") return {
      accent: "text-violet-400",
      border: "border-violet-500/40 shadow-[0_0_30px_rgba(139,92,246,0.15)]",
      bg: "bg-violet-500/10",
      gradientText: "text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400",
      icon: <Code2 className="w-8 h-8 text-violet-400" />
    };
    if (formData.plan === "PRO") return {
      accent: "text-amber-400", 
      border: "border-amber-500/40 shadow-[0_0_30px_rgba(245,158,11,0.15)]",
      bg: "bg-amber-500/10",
      gradientText: "text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500",
      icon: <Crown className="w-8 h-8 text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
    };
    return {
      accent: "text-zinc-300",
      border: "border-white/10",
      bg: "bg-[#040405]",
      gradientText: "text-white",
      icon: <LayoutTemplate className="w-8 h-8 text-zinc-400" />
    };
  };

  const planTheme = getPlanTheme();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-4">
         <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans pb-32 relative selection:bg-violet-500/30">
      
      {/* PREMIUM VIOLET AMBIENT BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
      <div className="absolute top-0 inset-x-0 h-[800px] bg-gradient-to-b from-violet-900/10 via-[#050505] to-[#050505] pointer-events-none z-0" />
      <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none z-0" />

      <Navbar />

      <main className="px-6 pt-32 md:pt-40 md:px-12 xl:px-16 max-w-[1600px] mx-auto relative z-10">
        
        {/* TOAST */}
        <AnimatePresence>
          {showRoutingSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} 
              className="fixed bottom-10 right-10 bg-[#09090B] border border-violet-500/30 shadow-[0_20px_40px_rgba(0,0,0,0.8)] px-6 py-4 rounded-xl flex items-center gap-4 z-50"
            >
              <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/30">
                <Check className="w-5 h-5 text-violet-400" />
              </div>
              <span className="text-lg font-bold text-white">Systems Synchronized</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- HEADER --- */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 relative">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-mono font-bold text-zinc-400 uppercase tracking-[0.2em]">Environment / Overview</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-black text-white tracking-tighter mb-3 drop-shadow-lg">
              Dashboard Overview
            </h1>
          </div>
          <div className="flex items-center gap-3">
             <Link href="/builder" className="group px-8 py-4 bg-white text-black text-lg font-black rounded-xl transition-all hover:bg-zinc-200 flex items-center gap-3 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                Launch Builder <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
             </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* 1. DOMAINS & ROUTING */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            className="lg:col-span-7 bg-[#09090B] border-2 border-white/[0.08] hover:border-violet-500/20 transition-colors duration-500 rounded-2xl flex flex-col relative overflow-hidden shadow-2xl"
          >
            <div className="p-8 border-b-2 border-white/[0.04] flex items-center justify-between bg-black/40">
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">Edge Routing</h2>
                <p className="text-lg text-zinc-400 mt-2 font-medium">Manage domains and network access.</p>
              </div>
              {/* REPLACED WITH HANDCRAFTED ANIMATED SVG */}
              <div className="w-16 h-16 bg-violet-500/10 rounded-xl border-2 border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.1)] flex items-center justify-center">
                <AnimatedNetworkSVG />
              </div>
            </div>

            <div className="flex px-8 gap-8 bg-[#09090B] border-b-2 border-white/[0.04] relative">
              <button 
                onClick={() => setRoutingTab("standard")}
                className={`py-6 text-lg font-black transition-colors duration-200 relative cursor-pointer ${routingTab === "standard" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                Standard Alias
                {routingTab === "standard" && (
                  <motion.div layoutId="activeTabDomain" className="absolute bottom-0 left-0 right-0 h-[4px] bg-violet-500 rounded-t-full shadow-[0_-2px_10px_rgba(139,92,246,0.5)]" />
                )}
              </button>
              <button 
                onClick={() => setRoutingTab("pro")}
                className={`py-6 text-lg font-black transition-colors duration-200 relative flex items-center gap-2 cursor-pointer ${routingTab === "pro" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                Custom Subdomain {formData.plan !== "FREE" && <ShieldCheck className="w-6 h-6 text-violet-500" />}
                {routingTab === "pro" && (
                  <motion.div layoutId="activeTabDomain" className="absolute bottom-0 left-0 right-0 h-[4px] bg-violet-500 rounded-t-full shadow-[0_-2px_10px_rgba(139,92,246,0.5)]" />
                )}
              </button>
            </div>

            <div className="p-8 flex-1 bg-[#09090B] relative z-10 min-h-[260px]">
              <AnimatePresence mode="wait">
                
                {routingTab === "standard" ? (
                  <motion.div key="standard" initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 5 }}>
                    
                    <div className={`flex items-stretch border-2 rounded-xl overflow-hidden transition-all duration-300 bg-[#000000] ${usernameError ? 'border-red-500/50 focus-within:ring-2 focus-within:ring-red-500/50' : 'border-white/[0.08] hover:border-white/[0.15] focus-within:border-violet-500/50 focus-within:ring-4 focus-within:ring-violet-500/10'}`}>
                      <div className="px-6 py-5 border-r-2 border-white/[0.05] bg-[#040405] flex items-center text-zinc-500 text-xl font-mono font-bold tracking-wide">
                        buildfolyo.com/
                      </div>
                      <input
                        type="text" disabled={!isEditingUsername} value={formData.username}
                        onChange={(e) => { setFormData({ ...formData, username: e.target.value }); setUsernameError(""); }}
                        className="w-full px-6 py-5 outline-none text-xl font-black text-white bg-transparent disabled:text-zinc-600 placeholder:text-zinc-700"
                        placeholder="your-alias"
                      />
                      <div className="px-4 flex items-center bg-[#040405]">
                        {!isEditingUsername ? (
                          <button onClick={() => setIsEditingUsername(true)} className="px-6 py-3 text-lg font-bold text-zinc-200 bg-white/[0.05] hover:bg-white/[0.1] rounded-lg transition-colors border-2 border-white/[0.05] cursor-pointer">
                            Edit
                          </button>
                        ) : (
                          <div className="flex items-center gap-3">
                            <button onClick={() => { setFormData(prev => ({ ...prev, username: originalUsername })); setIsEditingUsername(false); setUsernameError(""); }} className="p-3 text-zinc-400 hover:text-white transition-colors cursor-pointer bg-white/[0.05] rounded-lg border-2 border-white/[0.05]">
                              <X className="w-6 h-6" />
                            </button>
                            <button onClick={handleUsernameSave} disabled={isSavingUsername || isCheckingUsername || !!usernameError} className="px-6 py-3 text-lg font-bold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.4)]">
                              {isSavingUsername ? <Loader2 className="w-6 h-6 animate-spin" /> : "Deploy"}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-8 flex items-center justify-between">
                      <div className="text-lg font-bold">
                        {isCheckingUsername ? (
                          <span className="text-zinc-500 flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Verifying network</span>
                        ) : usernameError ? (
                          <span className="text-red-400 flex items-center gap-2"><X className="w-5 h-5"/> {usernameError}</span>
                        ) : (isEditingUsername && formData.username) ? (
                          formData.username === originalUsername ? (
                            <span className="text-zinc-400 flex items-center gap-2"><Check className="w-5 h-5"/> Current Alias</span>
                          ) : (
                            <span className="text-emerald-400 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]"><Check className="w-5 h-5"/> Alias Available</span>
                          )
                        ) : null}
                      </div>

                      {formData.username && !isEditingUsername && (
                        <div className="flex gap-6">
                          <button onClick={() => copyToClipboard(`buildfolyo.com/${formData.username}`)} className="text-lg font-bold text-zinc-400 hover:text-white flex items-center gap-2 transition-colors cursor-pointer">
                            {copied ? "Copied" : "Copy"} <Copy className="w-5 h-5" />
                          </button>
                          <a href={`/${formData.username}`} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-violet-400 hover:text-violet-300 flex items-center gap-2 transition-colors cursor-pointer">
                            Visit Live <ExternalLink className="w-5 h-5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  
                  <motion.div key="pro" initial={{ opacity: 0, x: 5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -5 }}>
                    {!isProActive ? (
                      <div className="flex flex-col items-center justify-center p-10 border-2 border-white/[0.05] border-dashed rounded-xl text-center bg-[#040405] h-[200px]">
                        <Lock className="w-8 h-8 text-zinc-600 mb-4" />
                        <h3 className="text-xl font-black text-zinc-300 mb-2">Architecture Locked</h3>
                        <p className="text-lg font-medium text-zinc-600 mb-6">Requires Pro or Developer tier.</p>
                        <Link href="/pricing" className="px-8 py-3 bg-violet-600/10 border-2 border-violet-500/20 text-violet-400 text-lg font-bold rounded-xl hover:bg-violet-600/20 transition-colors cursor-pointer">
                          Upgrade Tier
                        </Link>
                      </div>
                    ) : (
                      <div>
                        <div className={`flex items-stretch border-2 rounded-xl overflow-hidden transition-all duration-300 bg-[#000000] ${usernameError ? 'border-red-500/50 focus-within:ring-2 focus-within:ring-red-500/50' : 'border-white/[0.08] hover:border-white/[0.15] focus-within:border-violet-500/50 focus-within:ring-4 focus-within:ring-violet-500/10'}`}>
                          <input
                            type="text" disabled={!isEditingUsername} value={formData.username}
                            onChange={(e) => { setFormData({ ...formData, username: e.target.value }); setUsernameError(""); }}
                            className="w-full px-6 py-5 outline-none text-xl font-black text-white bg-transparent disabled:text-zinc-600 text-right placeholder:text-zinc-700"
                            placeholder="subdomain"
                          />
                          <div className={`px-6 py-5 border-l-2 border-r-2 border-white/[0.05] bg-[#040405] flex items-center text-xl font-mono font-bold shrink-0 text-violet-400`}>
                            .buildfolyo.com
                          </div>

                          <div className="px-4 flex items-center bg-[#040405]">
                            {!isEditingUsername ? (
                              <button onClick={() => setIsEditingUsername(true)} className="px-6 py-3 text-lg font-bold text-zinc-200 bg-white/[0.05] hover:bg-white/[0.1] rounded-lg transition-colors border-2 border-white/[0.05] cursor-pointer">
                                Edit
                              </button>
                            ) : (
                              <div className="flex items-center gap-3">
                                <button onClick={() => { setFormData(prev => ({ ...prev, username: originalUsername })); setIsEditingUsername(false); setUsernameError(""); }} className="p-3 text-zinc-400 hover:text-white transition-colors cursor-pointer bg-white/[0.05] rounded-lg border-2 border-white/[0.05]">
                                  <X className="w-6 h-6" />
                                </button>
                                <button onClick={handleUsernameSave} disabled={isSavingUsername || isCheckingUsername || !!usernameError} className="px-6 py-3 text-lg font-bold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.4)]">
                                  {isSavingUsername ? <Loader2 className="w-6 h-6 animate-spin" /> : "Deploy"}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="mt-8 flex items-center justify-between">
                          <div className="text-lg font-bold">
                            {isCheckingUsername ? (
                              <span className="text-zinc-500 flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Verifying</span>
                            ) : usernameError ? (
                              <span className="text-red-400 flex items-center gap-2"><X className="w-5 h-5"/> {usernameError}</span>
                            ) : (isEditingUsername && formData.username) ? (
                              formData.username === originalUsername ? (
                                <span className="text-zinc-400 flex items-center gap-2"><Check className="w-5 h-5"/> Current Subdomain</span>
                              ) : (
                                <span className="text-emerald-400 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]"><Check className="w-5 h-5"/> Subdomain Available</span>
                              )
                            ) : null}
                          </div>
                          
                          {formData.username && !isEditingUsername && (
                            <div className="flex items-center gap-6">
                              <button onClick={() => copyToClipboard(`${formData.username}.buildfolyo.com`)} className="text-lg font-bold text-zinc-400 hover:text-white flex items-center gap-2 transition-colors cursor-pointer">
                                {copied ? "Copied" : "Copy"} <Copy className="w-5 h-5" />
                              </button>
                              <a href={`https://${formData.username}.buildfolyo.com`} target="_blank" rel="noopener noreferrer" className={`text-lg font-bold text-violet-400 hover:text-violet-300 flex items-center gap-2 transition-colors cursor-pointer`}>
                                Visit Live <ExternalLink className="w-5 h-5" />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* 2. THE ANIMATED TOPOLOGY DIAGRAM */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 bg-[#09090B] border-2 border-white/[0.08] hover:border-violet-500/20 transition-colors duration-500 rounded-2xl flex flex-col relative overflow-hidden shadow-2xl"
          >
            <div className="p-8 border-b-2 border-white/[0.04] flex items-center justify-between bg-black/40">
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">System Architecture</h2>
                <p className="text-lg text-zinc-400 mt-2 font-medium">Live deployment topology.</p>
              </div>
              {/* REPLACED WITH HANDCRAFTED ANIMATED SVG */}
              <div className="w-16 h-16 bg-violet-500/10 rounded-xl border-2 border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.1)] flex items-center justify-center">
                <AnimatedArchSVG />
              </div>
            </div>
            
            <div className="p-8 flex-1 flex flex-col justify-between">
              
              <div className="w-full sm:aspect-[16/9] aspect-[3/4] rounded-2xl bg-[#030303] border-2 border-white/[0.08] relative overflow-hidden mb-10 flex items-center justify-center shadow-inner py-10 sm:py-0">
                
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_2px,transparent_2px),linear-gradient(to_bottom,#ffffff04_2px,transparent_2px)] bg-[size:24px_24px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.1)_0%,transparent_70%)]" />

                <div className="hidden sm:block absolute top-[40%] left-[10%] w-[80%] h-[3px] bg-white/[0.05] overflow-hidden rounded-full">
                   <motion.div 
                     animate={{ x: ["-100%", "400%"] }} 
                     transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} 
                     className="w-1/3 h-full bg-gradient-to-r from-transparent via-violet-500 to-transparent shadow-[0_0_15px_rgba(139,92,246,1)]" 
                   />
                </div>
                {/* Mobile vertical beam */}
                <div className="sm:hidden absolute top-[10%] left-[50%] h-[80%] w-[3px] bg-white/[0.05] overflow-hidden rounded-full -translate-x-1/2">
                   <motion.div 
                     animate={{ y: ["-100%", "400%"] }} 
                     transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} 
                     className="h-1/3 w-full bg-gradient-to-b from-transparent via-violet-500 to-transparent shadow-[0_0_15px_rgba(139,92,246,1)]" 
                   />
                </div>
                
                <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between w-full px-4 sm:px-12 -translate-y-4 gap-6 sm:gap-0">
                  
                  <div className="flex flex-col items-center gap-3">
                    <motion.div 
                      animate={{ boxShadow: ["0 0 10px rgba(255,255,255,0.05)", "0 0 20px rgba(139,92,246,0.2)", "0 0 10px rgba(255,255,255,0.05)"] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-16 h-16 rounded-2xl border-2 border-white/[0.15] bg-[#0A0A0A] flex items-center justify-center relative overflow-hidden"
                    >
                      <HardDrive className="w-8 h-8 text-zinc-300 relative z-10" />
                    </motion.div>
                  </div>

                  <div className="flex flex-col items-center relative">
                    <div className={`w-24 h-24 rounded-3xl border-2 bg-[#050505] flex items-center justify-center z-10 relative shadow-[0_0_40px_rgba(139,92,246,0.2)] ${planTheme.border}`}>
                       <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-3xl border-2 border-dashed border-violet-500/30" />
                       <LayoutTemplate className={`w-10 h-10 ${planTheme.accent}`} />
                    </div>
                    <div className="absolute top-28 sm:top-28 sm:static mt-2 sm:mt-0 text-center w-48">
                      <span className="text-white font-bold text-sm tracking-widest block truncate bg-violet-500/10 border border-violet-500/20 px-3 py-1.5 rounded-lg">
                         {activeTemplate.name}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <motion.div 
                      animate={{ boxShadow: ["0 0 10px rgba(255,255,255,0.05)", "0 0 20px rgba(139,92,246,0.2)", "0 0 10px rgba(255,255,255,0.05)"] }}
                      transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                      className="w-16 h-16 rounded-2xl border-2 border-white/[0.15] bg-[#0A0A0A] flex items-center justify-center relative overflow-hidden"
                    >
                      <Globe className="w-8 h-8 text-zinc-300 relative z-10" />
                    </motion.div>
                  </div>

                </div>

                <div className="absolute bottom-5 left-5 flex items-center gap-2">
                  <span className="flex items-center gap-2 text-sm font-mono font-bold text-white uppercase tracking-widest bg-black/80 backdrop-blur-md border border-white/[0.1] px-4 py-2 rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 opacity-90 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span> Edge Synced
                  </span>
                </div>
              </div>

              <div className="flex gap-6">
                <Link href="/templates" className="flex-1 py-4 bg-white/[0.03] hover:bg-white/[0.08] border-2 border-white/[0.1] text-zinc-200 text-lg font-bold rounded-xl transition-colors flex items-center justify-center cursor-pointer">
                  Change Template
                </Link>
                {formData.username && (
                  <a 
                    href={isProActive ? `https://${formData.username}.buildfolyo.com` : `/${formData.username}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex-1 py-4 bg-white text-black text-lg font-bold rounded-xl transition-colors hover:bg-zinc-200 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                  >
                    View Live <ExternalLink className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* 3. ALIVE TELEMETRY GRAPH - NEW DOUBLE POLYNOMIAL OVERLAY */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-7 bg-[#09090B] border-2 border-white/[0.08] hover:border-violet-500/20 transition-colors duration-500 rounded-2xl flex flex-col relative overflow-hidden shadow-2xl"
          >
            <div className="p-8 border-b-2 border-white/[0.04] flex items-center justify-between bg-black/40 relative z-10">
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">Live Telemetry</h2>
                <p className="text-lg text-zinc-400 mt-2 font-medium">Real-time traffic metrics.</p>
              </div>
              {/* REPLACED WITH HANDCRAFTED ANIMATED SVG */}
              <div className="w-16 h-16 bg-violet-500/10 rounded-xl border-2 border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.1)] flex items-center justify-center">
                <AnimatedTelemetrySVG />
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col relative overflow-hidden">
              {!isProActive ? (
                <div className="flex flex-col items-center justify-center p-10 h-full min-h-[300px] border-2 border-white/[0.05] border-dashed rounded-xl text-center bg-[#040405]">
                  <Lock className="w-8 h-8 text-zinc-600 mb-4" />
                  <h3 className="text-xl font-black text-zinc-300 mb-2">Telemetry Locked</h3>
                  <p className="text-lg font-medium text-zinc-600 mb-6">Advanced analytics require Pro or Developer tier.</p>
                  <Link href="/pricing" className="px-8 py-3 bg-violet-600/10 border-2 border-violet-500/20 text-violet-400 text-lg font-bold rounded-xl hover:bg-violet-600/20 transition-colors cursor-pointer">
                    Upgrade Tier
                  </Link>
                </div>
              ) : (
                <>
                  <div className="flex gap-16 z-20 mb-8">
                    <div>
                      <p className="text-base font-bold text-zinc-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        Total Views
                      </p>
                      <p className="text-6xl font-black text-white tracking-tighter drop-shadow-md">
                        {isLoadingAnalytics ? <Loader2 className="w-8 h-8 animate-spin text-zinc-600 mt-2" /> : totalViews}
                      </p>
                    </div>
                    <div>
                      <p className="text-base font-bold text-zinc-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        Unique Visitors
                      </p>
                      <p className="text-6xl font-black text-white tracking-tighter drop-shadow-md">
                        {isLoadingAnalytics ? <Loader2 className="w-8 h-8 animate-spin text-zinc-600 mt-2" /> : uniqueVisitors}
                      </p>
                    </div>
                  </div>

                  {/* NEW DOUBLE POLYNOMIAL GRAPH (ADAPTED TO VIOLET THEME) */}
                  <div className="w-full h-72 relative mt-auto border-t-2 border-white/[0.04] pt-4">
                     
                     <svg viewBox="0 0 600 200" className="w-full h-full relative z-10 overflow-visible" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="primaryCurve" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#22d3ee" /> {/* Cyan Start */}
                          <stop offset="50%" stopColor="#8b5cf6" /> {/* Violet Middle */}
                          <stop offset="100%" stopColor="#fbcfe8" /> {/* Pink End */}
                        </linearGradient>
                        <linearGradient id="secondaryCurve" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.5" />
                          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                        </linearGradient>
                        <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Secondary/Background Curve */}
                      <motion.path 
                        initial={{ pathLength: 0, opacity: 0 }} 
                        animate={{ pathLength: 1, opacity: 1 }} 
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d="M 0,160 C 150,160 200,100 300,120 C 400,140 450,50 600,70" 
                        fill="none" stroke="url(#secondaryCurve)" strokeWidth="2" strokeLinecap="round"
                        strokeDasharray="6 6"
                      />

                      {/* Primary/Foreground Double Polynomial */}
                      <motion.path 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        transition={{ duration: 1.5 }}
                        d="M 0,180 C 100,180 160,50 300,80 C 440,110 500,20 600,30 L 600,200 L 0,200 Z" 
                        fill="url(#curveFill)" 
                      />

                      <motion.path 
                        initial={{ pathLength: 0 }} 
                        animate={{ pathLength: 1 }} 
                        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
                        d="M 0,180 C 100,180 160,50 300,80 C 440,110 500,20 600,30" 
                        fill="none" stroke="url(#primaryCurve)" strokeWidth="4" strokeLinecap="round"
                        className="drop-shadow-[0_0_12px_rgba(139,92,246,0.8)]"
                      />
                      
                      {/* Glowing end node (Pink to match the gradient end) */}
                      <motion.circle
                         initial={{ opacity: 0, scale: 0 }} 
                         animate={{ opacity: 1, scale: 1 }} 
                         transition={{ delay: 2.5, duration: 0.5, type: "spring" }}
                         cx="600" cy="30" r="6" fill="#000" stroke="#fbcfe8" strokeWidth="4"
                         className="drop-shadow-[0_0_15px_rgba(251,207,232,1)]"
                      />
                    </svg>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* 4. ACTIVE SUBSCRIPTION (VIP GOLD PRO TREATMENT) */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}
            className={`lg:col-span-5 bg-[#09090B] border-2 border-white/[0.08] hover:${planTheme.border} transition-colors duration-500 rounded-2xl flex flex-col relative overflow-hidden shadow-2xl group`}
          >
            {isProActive && (
              <div className={`absolute top-0 right-0 w-[500px] h-[500px] ${planTheme.bg} blur-[120px] rounded-full pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700`} />
            )}

            <div className="p-8 border-b-2 border-white/[0.04] flex items-center justify-between bg-black/40 relative z-10">
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">Billing & Plan</h2>
                <p className="text-lg text-zinc-400 mt-2 font-medium">Your current subscription tier.</p>
              </div>
              {/* REPLACED WITH HANDCRAFTED ANIMATED SVG */}
              <div className="w-16 h-16 bg-white/[0.05] rounded-xl border-2 border-white/[0.1] flex items-center justify-center">
                <AnimatedBillingSVG />
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col justify-between relative z-10">
              
              <div className="mb-10">
                <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-5">
                      <div className={`p-4 rounded-xl border-2 bg-[#050505] shadow-lg ${planTheme.border}`}>
                         {planTheme.icon}
                      </div>
                      
                      <div>
                         <h3 className={`text-4xl font-black tracking-tighter drop-shadow-sm ${planTheme.gradientText}`}>
                            {formData.plan === "DEVELOPER" ? "Developer" : formData.plan === "PRO" ? "Pro Architect" : "Community"}
                         </h3>
                      </div>
                   </div>

                   <span className="px-4 py-2 text-sm font-mono font-bold uppercase tracking-widest rounded-lg border-2 bg-black/50 text-white border-white/[0.1] backdrop-blur-md">
                      Active
                   </span>
                </div>

                {isProActive && (
                  <div className="grid grid-cols-2 gap-6 mt-8 p-6 rounded-2xl bg-[#000000] border-2 border-white/[0.06] shadow-inner">
                    <div>
                      <p className="text-sm font-mono font-bold text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <CalendarDays className={`w-5 h-5 ${planTheme.accent}`} /> Activated
                      </p>
                      <p className="text-xl font-black text-white">{formatDate(formData.activatedAt)}</p>
                    </div>
                    <div>
                      <p className="text-sm font-mono font-bold text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Zap className={`w-5 h-5 ${planTheme.accent}`} /> Renews
                      </p>
                      <p className="text-xl font-black text-white">{formatDate(formData.expiresAt)}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-5 mb-12">
                 <p className="text-sm font-mono font-bold text-zinc-500 uppercase tracking-widest mb-6 border-b-2 border-white/[0.06] pb-4">Included Features</p>
                 
                 {formData.plan === "DEVELOPER" ? (
                    <>
                      {["Full Source Code Access", "Commercial Rights", "All Pro Modules", "Priority Support"].map((f, i) => (
                        <div key={i} className="flex items-center gap-4 text-lg font-bold text-white">
                          <Check className="w-6 h-6 text-violet-400 stroke-[3]" /> {f}
                        </div>
                      ))}
                    </>
                 ) : formData.plan === "PRO" ? (
                    <>
                      {["Premium Modules", "Custom Subdomain", "White-label", "Advanced Analytics"].map((f, i) => (
                        <div key={i} className="flex items-center gap-4 text-lg font-bold text-white">
                          <Check className="w-6 h-6 text-amber-400 stroke-[3]" /> {f}
                        </div>
                      ))}
                    </>
                 ) : (
                    <>
                      {["Free Modules", "buildfolyo.com Subdomain", "Basic Analytics"].map((f, i) => (
                        <div key={i} className="flex items-center gap-4 text-lg font-bold text-zinc-400">
                          <Check className="w-6 h-6 text-zinc-600 stroke-[3]" /> {f}
                        </div>
                      ))}
                    </>
                 )}
              </div>

              {!isProActive ? (
                <Link href="/pricing" className="w-full py-5 bg-white text-black text-lg font-black rounded-xl transition-all hover:bg-zinc-200 hover:scale-[1.02] flex items-center justify-center cursor-pointer shadow-lg">
                  Upgrade Plan
                </Link>
              ) : formData.plan === "PRO" ? (
                <Link href="/pricing" className="w-full py-5 bg-white/[0.05] hover:bg-white/[0.1] border-2 border-white/[0.1] text-white text-lg font-black rounded-xl transition-all hover:scale-[1.02] flex items-center justify-center cursor-pointer shadow-md">
                  View Developer Tier
                </Link>
              ) : (
                <button className="w-full py-5 bg-violet-600/10 border-2 border-violet-500/20 text-violet-300 text-lg font-black rounded-xl flex items-center justify-center cursor-default">
                  Maximum Tier Unlocked
                </button>
              )}
            </div>
          </motion.div>

        </div>
      </main>
      
    </div>
  );
}
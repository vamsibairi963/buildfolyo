"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, ArrowRight, Check, X, Loader2,
  Activity, ExternalLink, Copy,
  LayoutTemplate, Lock, Sparkles, Cpu, CreditCard, CalendarDays, Code2, Zap
} from "lucide-react";

import { getUserAccount, updateUserAccount, checkUsernameAvailability, getUserPortfolio } from "@/lib/actions/user.actions";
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

  // Analytics Fetch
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

  // Load User Data & Pro Status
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

  // Username Debounce
  useEffect(() => {
    if (!isEditingUsername || !formData.username || formData.username === originalUsername) {
      setUsernameError(""); return;
    }
    setIsCheckingUsername(true); setUsernameError("");
    const delayDebounceFn = setTimeout(async () => {
      const formatted = formData.username.toLowerCase().replace(/[^a-z0-9-]/g, '-');
      const result = await checkUsernameAvailability(formatted);
      if (!result.available && result.error) setUsernameError(result.error);
      setIsCheckingUsername(false);
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [formData.username, isEditingUsername, originalUsername]);

  const handleUsernameSave = async () => {
    if (formData.username === originalUsername) { 
      setIsEditingUsername(false); setUsernameError(""); return; 
    }
    setIsSavingUsername(true); setUsernameError("");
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#000000] flex flex-col items-center justify-center gap-4">
         <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-10 h-10 border-2 border-white/10 border-t-white rounded-full" />
         <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.2em]">Booting Core</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-zinc-100 font-sans pb-32 relative selection:bg-zinc-800">
      
      {/* --- ELITE TEXTURE BACKGROUND --- */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute top-0 inset-x-0 h-[800px] bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none z-0" />
      <div className="absolute top-0 inset-x-0 flex justify-center pointer-events-none z-0">
         <div className="w-full max-w-[800px] h-[300px] bg-violet-500/10 blur-[120px] rounded-full opacity-40" />
      </div>

      <Navbar />

      <main className="px-6 pt-32 md:pt-40 md:px-12 max-w-[1200px] mx-auto relative z-10">
        
        {/* --- MINIMAL TOAST --- */}
        <AnimatePresence>
          {showRoutingSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} 
              className="fixed bottom-10 right-10 bg-[#18181B] border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.8)] px-5 py-4 rounded-xl flex items-center gap-3 z-50"
            >
              <Check className="w-5 h-5 text-green-500" />
              <span className="text-base font-medium text-white">System Synchronized</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- THE HEADER --- */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 relative">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-[0.2em]">Command Center Online</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">
              Overview
            </h1>
            <p className="text-zinc-400 text-lg">
              Manage your production deployments, routing, and telemetry.
            </p>
          </div>
          <div className="flex items-center gap-3">
             <Link href="/builder" className="group px-6 py-3 bg-white text-black text-base font-bold rounded-xl transition-all hover:bg-zinc-200 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                Launch Studio <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </Link>
          </div>
        </div>

        {/* --- BALANCED 2-COLUMN GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* 1. DOMAINS & ROUTING (Spans 7 cols) */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-[#09090B] border border-white/[0.08] hover:border-white/[0.15] transition-colors duration-300 rounded-2xl overflow-hidden flex flex-col shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/5 blur-[80px] rounded-full pointer-events-none" />

            <div className="p-8 border-b border-white/[0.04] flex items-center justify-between bg-black/20 relative z-10">
              <div>
                <h2 className="text-xl font-semibold text-white mb-1.5">Domains & Routing</h2>
                <p className="text-sm text-zinc-400">Configure how the world accesses your portfolio.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <Globe className="w-6 h-6 text-zinc-300" />
              </div>
            </div>

            <div className="flex border-b border-white/[0.04] px-8 gap-8 bg-[#040405] relative z-10">
              <button 
                onClick={() => setRoutingTab("standard")}
                className={`py-4 text-base font-medium border-b-2 transition-all duration-300 ${routingTab === "standard" ? "border-white text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"}`}
              >
                Standard Alias
              </button>
              <button 
                onClick={() => setRoutingTab("pro")}
                className={`py-4 text-base font-medium border-b-2 transition-all duration-300 flex items-center gap-2 ${routingTab === "pro" ? "border-violet-400 text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"}`}
              >
                Pro Subdomain <Sparkles className={`w-4 h-4 ${routingTab === "pro" ? "text-violet-400" : "text-zinc-600"}`} />
              </button>
            </div>

            <div className="p-8 flex-1 bg-[#09090B] relative z-10 min-h-[220px]">
              <AnimatePresence mode="wait">
                
                {/* --- STANDARD TAB --- */}
                {routingTab === "standard" ? (
                  <motion.div key="standard" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                    <label className="text-sm font-medium text-zinc-300 mb-3 block">Folyo Directory Link</label>
                    <div className={`flex items-stretch border-2 rounded-xl overflow-hidden transition-all duration-300 bg-[#000000] focus-within:border-white/40 shadow-inner ${usernameError ? 'border-red-500/50' : 'border-white/[0.08] hover:border-white/[0.15]'}`}>
                      <div className="px-5 py-3.5 border-r border-white/[0.05] bg-zinc-950 flex items-center text-zinc-500 text-base font-medium">
                        folyo.dev/
                      </div>
                      <input
                        type="text" disabled={!isEditingUsername} value={formData.username}
                        onChange={(e) => { setFormData({ ...formData, username: e.target.value }); setUsernameError(""); }}
                        className="w-full px-4 py-3.5 outline-none text-base font-bold text-white bg-transparent disabled:text-zinc-500"
                        placeholder="username"
                      />
                      <div className="px-3 flex items-center bg-zinc-950/50">
                        {!isEditingUsername ? (
                          <button onClick={() => setIsEditingUsername(true)} className="px-5 py-2 text-sm font-bold text-zinc-200 bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 rounded-lg transition-all border border-white/5">
                            Edit
                          </button>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button onClick={() => { setFormData(prev => ({ ...prev, username: originalUsername })); setIsEditingUsername(false); setUsernameError(""); }} className="p-2.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                              <X className="w-5 h-5" />
                            </button>
                            <button onClick={handleUsernameSave} disabled={isSavingUsername || isCheckingUsername || !!usernameError} className="px-5 py-2 text-sm font-bold text-black bg-white hover:bg-zinc-200 hover:scale-105 active:scale-95 rounded-lg transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg">
                              {isSavingUsername ? <Loader2 className="w-4 h-4 animate-spin" /> : "Deploy"}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-5 h-6 flex items-center justify-between">
                      <div className="text-sm font-medium">
                        {isCheckingUsername ? <span className="text-zinc-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</span> : 
                         usernameError ? <span className="text-red-400 flex items-center gap-1.5"><X className="w-4 h-4"/> {usernameError}</span> : 
                         (isEditingUsername && formData.username && formData.username !== originalUsername) ? <span className="text-green-500 flex items-center gap-1.5"><Check className="w-4 h-4"/> Ready to deploy</span> : null}
                      </div>
                      {formData.username && !isEditingUsername && (
                        <div className="flex gap-4">
                          <button onClick={() => copyToClipboard(`folyo.dev/${formData.username}`)} className="text-sm font-medium text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors">
                            {copied ? "Copied!" : "Copy URL"} <Copy className="w-4 h-4" />
                          </button>
                          <Link href={`/${formData.username}`} target="_blank" className="text-sm font-bold text-violet-400 hover:text-violet-300 flex items-center gap-1.5 transition-colors">
                            Visit Live <ExternalLink className="w-4 h-4" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  
                  /* --- PRO TAB --- */
                  <motion.div key="pro" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                    {!isProActive ? (
                      <div className="flex flex-col items-center justify-center p-8 bg-[#000000] border-2 border-white/[0.05] rounded-xl shadow-inner h-full text-center">
                        <div className="bg-[#18181B] border border-white/10 p-3 rounded-full mb-3 shadow-xl">
                          <Lock className="w-5 h-5 text-zinc-400" />
                        </div>
                        <h3 className="text-base font-bold text-white mb-2">Pro Subdomain Locked</h3>
                        <p className="text-sm text-zinc-400 mb-5 max-w-[280px]">Upgrade to secure a clean, professional domain (e.g. yourname.buildfolyo.com).</p>
                        <Link href="/pricing" className="px-6 py-2.5 bg-white text-black text-sm font-bold rounded-lg hover:bg-zinc-200 transition-all">
                          Upgrade to Pro
                        </Link>
                      </div>
                    ) : (
                      <div>
                        <label className="text-sm font-medium text-zinc-300 mb-3 flex items-center gap-2">
                          Dedicated Subdomain
                          <span className={`border px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider font-bold ${formData.plan === 'DEVELOPER' ? 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30' : 'bg-violet-500/15 text-violet-300 border-violet-500/30'}`}>Active</span>
                        </label>
                        
                        <div className={`flex items-stretch border-2 rounded-xl overflow-hidden transition-all duration-300 bg-[#000000] shadow-inner ${usernameError ? 'border-red-500/50' : formData.plan === 'DEVELOPER' ? 'border-white/[0.1] focus-within:border-fuchsia-500/50 hover:border-white/[0.2]' : 'border-white/[0.1] focus-within:border-violet-500/50 hover:border-white/[0.2]'}`}>
                          <input
                            type="text" disabled={!isEditingUsername} value={formData.username}
                            onChange={(e) => { setFormData({ ...formData, username: e.target.value }); setUsernameError(""); }}
                            className="w-full px-5 py-3.5 outline-none text-base font-bold text-white bg-transparent disabled:text-zinc-500 text-right"
                            placeholder="username"
                          />
                          <div className={`px-4 py-3.5 border-l border-r border-white/[0.05] bg-zinc-950 flex items-center text-base font-medium shrink-0 ${formData.plan === 'DEVELOPER' ? 'text-fuchsia-400' : 'text-violet-400'}`}>
                            .buildfolyo.com
                          </div>

                          <div className="px-3 flex items-center bg-zinc-950/50">
                            {!isEditingUsername ? (
                              <button onClick={() => setIsEditingUsername(true)} className="px-5 py-2 text-sm font-bold text-zinc-200 bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 rounded-lg transition-all border border-white/5">
                                Edit
                              </button>
                            ) : (
                              <div className="flex items-center gap-2">
                                <button onClick={() => { setFormData(prev => ({ ...prev, username: originalUsername })); setIsEditingUsername(false); setUsernameError(""); }} className="p-2.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                  <X className="w-5 h-5" />
                                </button>
                                <button onClick={handleUsernameSave} disabled={isSavingUsername || isCheckingUsername || !!usernameError} className="px-5 py-2 text-sm font-bold text-black bg-white hover:bg-zinc-200 hover:scale-105 active:scale-95 rounded-lg transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg">
                                  {isSavingUsername ? <Loader2 className="w-4 h-4 animate-spin" /> : "Deploy"}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="mt-5 h-6 flex items-center justify-between">
                          <div className="text-sm font-medium">
                            {isCheckingUsername ? <span className="text-zinc-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</span> : 
                             usernameError ? <span className="text-red-400 flex items-center gap-1.5"><X className="w-4 h-4"/> {usernameError}</span> : 
                             (isEditingUsername && formData.username && formData.username !== originalUsername) ? <span className="text-green-500 flex items-center gap-1.5"><Check className="w-4 h-4"/> Ready to deploy</span> : null}
                          </div>
                          
                          {formData.username && !isEditingUsername && (
                            <div className="flex items-center gap-4">
                              <button onClick={() => copyToClipboard(`${formData.username}.buildfolyo.com`)} className="text-sm font-medium text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors">
                                {copied ? "Copied!" : "Copy Domain"} <Copy className="w-4 h-4" />
                              </button>
                              <Link href={`https://${formData.username}.buildfolyo.com`} target="_blank" className={`text-sm font-bold hover:text-white flex items-center gap-1.5 transition-colors ${formData.plan === 'DEVELOPER' ? 'text-fuchsia-400' : 'text-violet-400'}`}>
                                Visit Live <ExternalLink className="w-4 h-4" />
                              </Link>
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

          {/* 2. THE OPTIMIZED ENVIRONMENT PREVIEW (Spans 5 cols) */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 bg-[#09090B] border border-white/[0.08] hover:border-white/[0.15] transition-colors duration-300 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="p-8 border-b border-white/[0.04] flex items-center justify-between bg-black/20">
              <div>
                <h2 className="text-xl font-semibold text-white mb-1.5">Environment View</h2>
                <p className="text-sm text-zinc-400">Current active deployment.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <Cpu className="w-6 h-6 text-zinc-300" />
              </div>
            </div>
            
            <div className="p-8 flex-1 flex flex-col justify-between group">
              
              <div className="w-full aspect-video rounded-xl bg-[#000000] border border-white/[0.1] relative overflow-hidden mb-6 shadow-inner group-hover:border-white/[0.2] transition-colors duration-500">
                 <img 
                   src={activeTemplate.thumbnail || "/templates/default-preview.webp"} 
                   alt="theme preview" 
                   className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                 <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <span className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span> Production
                    </span>
                 </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-base font-semibold text-white">{activeTemplate.name} Engine</span>
                </div>
                <div className="flex gap-3">
                  <Link href="/templates" className="flex-1 py-3.5 bg-white/5 hover:bg-white/10 border border-white/[0.1] text-white text-sm font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center">
                    Swap Template
                  </Link>
                  {formData.username && (
                    <Link href={`/${formData.username}`} target="_blank" className="flex-1 py-3.5 bg-zinc-100 hover:bg-white text-black text-sm font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                      Live Preview <ExternalLink className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. TELEMETRY GRAPH (Spans 7 cols) */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 bg-[#09090B] border border-white/[0.08] hover:border-white/[0.15] transition-colors duration-300 rounded-2xl overflow-hidden flex flex-col shadow-2xl group"
          >
            <div className="p-8 border-b border-white/[0.04] flex items-center justify-between bg-black/20 relative z-10">
              <div>
                <h2 className="text-xl font-semibold text-white mb-1.5">Global Telemetry</h2>
                <p className="text-sm text-zinc-400">Traffic analysis across deployments.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <Activity className="w-6 h-6 text-zinc-300 group-hover:text-white transition-colors" />
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col relative overflow-hidden gap-6">
              <div className="flex gap-8 z-20">
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white"></span> Views
                  </p>
                  <p className="text-4xl font-bold text-white tracking-tight">
                    {isLoadingAnalytics ? <span className="animate-pulse opacity-50">--</span> : totalViews}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${formData.plan === 'DEVELOPER' ? 'bg-fuchsia-500' : 'bg-violet-500'}`}></span> Unique
                  </p>
                  <p className="text-4xl font-bold text-white tracking-tight">
                    {isLoadingAnalytics ? <span className="animate-pulse opacity-50">--</span> : uniqueVisitors}
                  </p>
                </div>
              </div>

              {/* TELEMETRIC CURVE GRAPH */}
              <div className="w-full h-40 relative mt-auto border-t border-white/5 pt-4">
                 <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-60 transition-opacity group-hover:opacity-100" />
                 
                 <svg viewBox="0 0 400 100" className="w-full h-full relative z-10 overflow-visible" preserveAspectRatio="none">
                  <motion.path 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1.5 }}
                    d="M0 100 L 0 70 Q 100 90 200 40 T 400 30 L 400 100 Z" 
                    fill="url(#premium-glow-gradient)" 
                  />
                  <motion.path 
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, ease: "easeOut" }}
                    d="M0 70 Q 100 90 200 40 T 400 30" 
                    fill="none" stroke="url(#line-gradient)" strokeWidth="3" strokeLinecap="round"
                    className="drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                  />
                  
                  <motion.circle
                     initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2, duration: 0.5 }}
                     cx="400" cy="30" r="4" fill="#FFFFFF" className="drop-shadow-[0_0_10px_rgba(255,255,255,1)]"
                  />

                  <defs>
                    <linearGradient id="premium-glow-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
                      <stop offset="100%" stopColor={formData.plan === 'DEVELOPER' ? "#d946ef" : "#8b5cf6"} stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </motion.div>

          {/* 4. ACTIVE SUBSCRIPTION & ARCHITECTURE (Spans 5 cols) -> Replaces Identity Context */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-5 bg-[#09090B] border border-white/[0.08] hover:border-white/[0.15] transition-colors duration-300 rounded-2xl overflow-hidden flex flex-col shadow-2xl relative"
          >
            {/* Dynamic Plan Glow */}
            {formData.plan === "DEVELOPER" && (
              <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/10 blur-[80px] rounded-full pointer-events-none" />
            )}
            {formData.plan === "PRO" && (
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 blur-[80px] rounded-full pointer-events-none" />
            )}

            <div className="p-8 border-b border-white/[0.04] flex items-center justify-between bg-black/20 relative z-10">
              <div>
                <h2 className="text-xl font-semibold text-white mb-1.5">Subscription Tier</h2>
                <p className="text-sm text-zinc-400">Manage your active architecture.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <CreditCard className="w-6 h-6 text-zinc-300" />
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col justify-between relative z-10">
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-3">
                      {formData.plan === "DEVELOPER" ? (
                        <div className="bg-fuchsia-500/20 p-2 rounded-lg border border-fuchsia-500/30">
                           <Code2 className="w-6 h-6 text-fuchsia-400" />
                        </div>
                      ) : formData.plan === "PRO" ? (
                        <div className="bg-violet-500/20 p-2 rounded-lg border border-violet-500/30">
                           <Sparkles className="w-6 h-6 text-violet-400" />
                        </div>
                      ) : (
                        <div className="bg-white/10 p-2 rounded-lg border border-white/20">
                           <LayoutTemplate className="w-6 h-6 text-zinc-400" />
                        </div>
                      )}
                      
                      <div>
                         <h3 className="text-2xl font-black text-white tracking-tight">
                            {formData.plan === "DEVELOPER" ? "Dev Pro" : formData.plan === "PRO" ? "Pro" : "Community"}
                         </h3>
                         <p className="text-sm text-zinc-400 font-medium">
                            {formData.plan === "DEVELOPER" ? "Ultimate Access" : formData.plan === "PRO" ? "Architect Level" : "Standard Engine"}
                         </p>
                      </div>
                   </div>

                   {/* Status Badge */}
                   <span className={`px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full border ${
                      formData.plan === "DEVELOPER" ? "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30" : 
                      formData.plan === "PRO" ? "bg-violet-500/10 text-violet-400 border-violet-500/30" : 
                      "bg-zinc-800 text-zinc-300 border-zinc-700"
                   }`}>
                      Active
                   </span>
                </div>

                {/* Date Breakdown for Premium Users */}
                {isProActive && (
                  <div className="grid grid-cols-2 gap-4 mt-6 p-4 rounded-xl bg-[#000000] border border-white/[0.05] shadow-inner">
                    <div>
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <CalendarDays className="w-3.5 h-3.5" /> Activated
                      </p>
                      <p className="text-sm font-semibold text-zinc-200">{formatDate(formData.activatedAt)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" /> Expires On
                      </p>
                      <p className="text-sm font-semibold text-zinc-200">{formatDate(formData.expiresAt)}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3 mb-8 bg-white/[0.02] border border-white/5 rounded-xl p-5">
                 <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Current Benefits</p>
                 
                 {formData.plan === "DEVELOPER" ? (
                    <>
                      {["Full Next.js Source Code", "Commercial Hosting Rights", "All Pro Modules & Routing", "Priority Discord Access"].map((f, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm text-zinc-300 font-medium">
                          <Check className="w-4 h-4 text-fuchsia-400 shrink-0 stroke-[3]" /> {f}
                        </div>
                      ))}
                    </>
                 ) : formData.plan === "PRO" ? (
                    <>
                      {["Unlock 60+ Premium Modules", "Custom .buildfolyo.com Domain", "Remove all Folyo Branding", "Advanced Analytics Dashboard"].map((f, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm text-zinc-300 font-medium">
                          <Check className="w-4 h-4 text-violet-400 shrink-0 stroke-[3]" /> {f}
                        </div>
                      ))}
                    </>
                 ) : (
                    <>
                      {["Access to 20+ Free Modules", "Standard folyo.dev Routing", "Basic Analytics Engine"].map((f, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm text-zinc-400 font-medium">
                          <Check className="w-4 h-4 text-zinc-500 shrink-0 stroke-[3]" /> {f}
                        </div>
                      ))}
                    </>
                 )}
              </div>

              {/* Dynamic CTA */}
              {!isProActive ? (
                <Link href="/pricing" className="w-full py-3.5 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 hover:from-amber-500/20 hover:to-yellow-500/20 border border-amber-500/30 text-amber-400 text-sm font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                  <Zap className="w-4 h-4" /> Upgrade Architecture
                </Link>
              ) : formData.plan === "PRO" ? (
                <Link href="/pricing" className="w-full py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2">
                  View Developer Upgrade
                </Link>
              ) : (
                <button className="w-full py-3.5 bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-400 text-sm font-bold rounded-xl flex items-center justify-center gap-2 cursor-default">
                  <Code2 className="w-4 h-4" /> Maximum Tier Unlocked
                </button>
              )}
            </div>
          </motion.div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
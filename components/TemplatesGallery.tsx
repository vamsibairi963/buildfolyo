"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import DownloadModal from "@/components/DownloadModal";
import BuyTemplateModal from "@/components/BuyTemplateModal";
import { X, ExternalLink, CheckCircle2, Lock, ArrowRight, Menu, ChevronLeft, Zap, Unlock, Layers, ArrowUpRight, Terminal } from "lucide-react";
import { GlowingGridIcon, NeonCodeIcon, CyberTerminalIcon, GlassServerIcon, HolographicPenIcon, WireframeCubeIcon, CyberCpuIcon } from "@/components/PremiumIcons";
import {
  GlowingAllIcon,
  GlassMinimalIcon,
  CreativeSparkIcon,
  ProfessionalEliteIcon
} from "@/components/PremiumIcons";

import Navbar from "@/components/Navbar";
import { updateUserTheme } from "@/lib/actions/user.actions";
import { PORTFOLIO_TEMPLATES, CATEGORIES, TemplateConfig } from "@/lib/config/templates";

const getCategoryIcon = (category: string) => {
  const iconClass = "w-[22px] h-[22px]"; 

  switch (category.toLowerCase()) {
    case "all": return <GlowingAllIcon className={iconClass} />;
    case "minimalistic":
    case "minimal": return <GlassMinimalIcon className={iconClass} />;
    case "developer": return <NeonCodeIcon className={iconClass} />;
    case "terminal vibe": return <CyberTerminalIcon className={iconClass} />;
    case "backend nerd": return <GlassServerIcon className={iconClass} />;
    case "ui/ux baddie": return <HolographicPenIcon className={iconClass} />;
    case "framer 3d": return <WireframeCubeIcon className={iconClass} />;
    case "cyber pookie": return <CyberCpuIcon className={iconClass} />;
    case "creative": return <CreativeSparkIcon className={iconClass} />;
    case "professional": return <ProfessionalEliteIcon className={iconClass} />;
    default: return <GlowingGridIcon className={iconClass} />;
  }
};

// 1. Define the prop we are receiving from the server
interface TemplatesGalleryProps {
  orderId: string;
  templateId?: string;
  initialUserPlan: string;
  /** Template IDs the current user has already individually purchased */
  purchasedTemplates?: string[];
}

// 2. Pass the prop into the function
export default function TemplatesGallery({ orderId, templateId, initialUserPlan, purchasedTemplates = [] }: TemplatesGalleryProps) {
  const router = useRouter();
  
  const [activeCategory, setActiveCategory] = useState("All");
  const [activePlan, setActivePlan] = useState<"All" | "Free" | "Pro">("All");
  
  const [isPending, startTransition] = useTransition();
  
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateConfig | null>(null);
  const [isApplying, setIsApplying] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Download Modal State (DEVELOPER users)
  const [downloadTemplate, setDownloadTemplate] = useState<TemplateConfig | null>(null);
  // Buy Modal State (FREE / PRO users)
  const [returnOrder, setReturnOrder] = useState(orderId);
  const [buyTemplate, setBuyTemplate] = useState<TemplateConfig | null>(() =>
    orderId ? PORTFOLIO_TEMPLATES.find(item => item.id === templateId) ?? null : null
  );

  // 3. Use the prop passed from the server!
  const currentUserPlan = initialUserPlan;

  const filteredTemplates = PORTFOLIO_TEMPLATES.filter(t => {
    const matchesCategory = activeCategory === "All" || t.category === activeCategory;
    const matchesPlan = 
      activePlan === "All" ? true : 
      activePlan === "Pro" ? t.isPremium === true : 
      t.isPremium === false;

    return matchesCategory && matchesPlan;
  });

  const handleApplyTheme = async (themeId: string) => {
    setIsApplying(themeId);
    const result = await updateUserTheme(themeId);
    if (result.success) {
      router.push("/builder");
    } else {
      // If not logged in, properly route them via builder so middleware intercepts
      // and preserves the specific template choice after sign-in!
      router.push(`/builder?template=${themeId}`);
    }
    setIsApplying(null);
  };

  const handleCategoryChange = (cat: string) => {
    startTransition(() => {
      setActiveCategory(cat);
    });
  };

  const handlePlanChange = (plan: "All" | "Free" | "Pro") => {
    startTransition(() => {
      setActivePlan(plan);
    });
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-[#0A0A0A] pt-28 pb-32 px-6 lg:px-12 flex flex-col lg:flex-row items-start gap-8 max-w-[120rem] mx-auto relative">

        <aside
          className={`sticky top-20 lg:top-28 z-40 flex flex-col shrink-0 transition-all duration-500 ease-in-out lg:max-h-[calc(100vh-8rem)] ${isSidebarOpen ? "w-full lg:w-64" : "w-full lg:w-[4.5rem]"}`}
        >
          {/* The container block */}
          <div className="flex flex-col gap-2 p-2 lg:p-3 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-2xl border border-gray-200/50 dark:border-zinc-800/50 rounded-2xl lg:rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="hidden lg:flex items-center justify-center w-12 h-12 self-end bg-white dark:bg-zinc-900 text-black dark:text-white hover:scale-110 shadow-sm border border-gray-200 dark:border-zinc-800 rounded-full transition-all duration-300 shrink-0 cursor-pointer z-10 mb-4"
              title={isSidebarOpen ? "Minimize to Icons" : "Expand Menu"}
            >
              {isSidebarOpen ? <ChevronLeft size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
            </button>

            <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto w-full items-center lg:items-stretch [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
              
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`group flex items-center cursor-pointer transition-all duration-300 shrink-0 rounded-xl lg:rounded-2xl border 
                      px-4 py-2.5 lg:py-3.5 
                      ${isSidebarOpen ? "lg:justify-start lg:w-full gap-2.5 lg:gap-4" : "lg:justify-center lg:w-12 lg:h-12 lg:px-0 lg:py-0"}
                      ${isActive
                        ? "bg-violet-600 border-violet-600 text-white shadow-md lg:shadow-lg shadow-violet-600/20"
                        : "border-gray-200/50 dark:border-zinc-800/50 lg:border-transparent bg-white/50 dark:bg-zinc-900/40 lg:bg-transparent lg:dark:bg-transparent text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-900 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-zinc-700"
                      }`}
                    title={!isSidebarOpen ? cat : undefined}
                  >
                    <div className={`shrink-0 flex items-center justify-center ${isActive ? "text-white" : "text-gray-400 group-hover:text-violet-500 transition-colors"}`}>
                      {getCategoryIcon(cat)}
                    </div>

                    <span
                      className={`whitespace-nowrap font-bold text-sm lg:text-base transition-all duration-300 
                        block
                        ${isSidebarOpen ? "lg:opacity-100 lg:max-w-[200px]" : "lg:opacity-0 lg:max-w-0 lg:m-0 lg:hidden"}
                      `}
                    >
                      {cat}
                    </span>
                  </button>
                );
              })}

              <div className="w-px h-8 lg:w-full lg:h-px bg-gray-300 dark:bg-zinc-800/80 mx-2 lg:my-2 lg:mx-0 shrink-0" />

              <button
                onClick={() => handlePlanChange("All")}
                className={`group flex items-center cursor-pointer transition-all duration-300 shrink-0 rounded-xl lg:rounded-2xl border 
                  px-4 py-2.5 lg:py-3.5 
                  ${isSidebarOpen ? "lg:justify-start lg:w-full gap-2.5 lg:gap-4" : "lg:justify-center lg:w-12 lg:h-12 lg:px-0 lg:py-0"}
                  ${activePlan === "All"
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-black border-zinc-900 dark:border-white shadow-md"
                    : "border-gray-200/50 dark:border-zinc-800/50 lg:border-transparent bg-white/50 dark:bg-zinc-900/40 lg:bg-transparent lg:dark:bg-transparent text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-900 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-zinc-700"
                  }`}
                title={!isSidebarOpen ? "All Plans" : undefined}
              >
                <div className={`shrink-0 flex items-center justify-center ${activePlan === "All" ? "text-white dark:text-black" : "text-gray-400"}`}>
                  <Layers className="w-4 h-4 lg:w-5 lg:h-5" />
                </div>
                <span className={`whitespace-nowrap font-bold text-sm lg:text-base transition-all duration-300 block ${isSidebarOpen ? "lg:opacity-100 lg:max-w-[200px]" : "lg:opacity-0 lg:max-w-0 lg:m-0 lg:hidden"}`}>
                  All Tiers
                </span>
              </button>

              <button
                onClick={() => handlePlanChange("Free")}
                className={`group flex items-center cursor-pointer transition-all duration-300 shrink-0 rounded-xl lg:rounded-2xl border 
                  px-4 py-2.5 lg:py-3.5 
                  ${isSidebarOpen ? "lg:justify-start lg:w-full gap-2.5 lg:gap-4" : "lg:justify-center lg:w-12 lg:h-12 lg:px-0 lg:py-0"}
                  ${activePlan === "Free"
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-black border-zinc-900 dark:border-white shadow-md"
                    : "border-gray-200/50 dark:border-zinc-800/50 lg:border-transparent bg-white/50 dark:bg-zinc-900/40 lg:bg-transparent lg:dark:bg-transparent text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-900 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-zinc-700"
                  }`}
                title={!isSidebarOpen ? "Free Templates" : undefined}
              >
                <div className={`shrink-0 flex items-center justify-center ${activePlan === "Free" ? "text-white dark:text-black" : "text-gray-400"}`}>
                  <Unlock className="w-4 h-4 lg:w-5 lg:h-5" />
                </div>
                <span className={`whitespace-nowrap font-bold text-sm lg:text-base transition-all duration-300 block ${isSidebarOpen ? "lg:opacity-100 lg:max-w-[200px]" : "lg:opacity-0 lg:max-w-0 lg:m-0 lg:hidden"}`}>
                  Free Modules
                </span>
              </button>

              <button
                onClick={() => handlePlanChange("Pro")}
                className={`group flex items-center cursor-pointer transition-all duration-300 shrink-0 rounded-xl lg:rounded-2xl border 
                  px-4 py-2.5 lg:py-3.5 
                  ${isSidebarOpen ? "lg:justify-start lg:w-full gap-2.5 lg:gap-4" : "lg:justify-center lg:w-12 lg:h-12 lg:px-0 lg:py-0"}
                  ${activePlan === "Pro"
                    ? "bg-amber-500 border-amber-500 text-black shadow-md shadow-amber-500/20"
                    : "border-gray-200/50 dark:border-zinc-800/50 lg:border-transparent bg-white/50 dark:bg-zinc-900/40 lg:bg-transparent lg:dark:bg-transparent text-gray-600 dark:text-zinc-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-500 hover:border-amber-200 dark:hover:border-amber-500/30"
                  }`}
                title={!isSidebarOpen ? "Pro Templates" : undefined}
              >
                <div className={`shrink-0 flex items-center justify-center ${activePlan === "Pro" ? "text-black" : "text-gray-400 group-hover:text-amber-500"}`}>
                  <Zap className="w-4 h-4 lg:w-5 lg:h-5" />
                </div>
                <span className={`whitespace-nowrap font-bold text-sm lg:text-base transition-all duration-300 block ${isSidebarOpen ? "lg:opacity-100 lg:max-w-[200px]" : "lg:opacity-0 lg:max-w-0 lg:m-0 lg:hidden"}`}>
                  Pro Modules
                </span>
              </button>

            </nav>
          </div>
        </aside>

        <main className={`flex-1 w-full transition-opacity duration-300 min-h-screen ${isPending ? 'opacity-60' : 'opacity-100'}`}>

          <div className="mb-10 flex flex-col">
            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-3 transition-all">
              {activeCategory === "All" && activePlan === "All" ? "All Architecture" : 
               activePlan === "Pro" ? `Pro ${activeCategory === "All" ? "Modules" : activeCategory}` :
               activePlan === "Free" ? `Free ${activeCategory === "All" ? "Modules" : activeCategory}` :
               `${activeCategory}`}
            </h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 font-medium">
              Found {filteredTemplates.length} stunning modules
            </p>
          </div>

          <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            <AnimatePresence mode="wait">
              {filteredTemplates.map((template) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  key={template.id}
                  className="relative flex flex-col rounded-2xl bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 overflow-hidden hover:shadow-2xl hover:border-violet-300 dark:hover:border-violet-700/50 transition-shadow transition-colors duration-300 group"
                >
                  <div
                    className="relative h-64 lg:h-80 w-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center overflow-hidden border-b border-gray-200 dark:border-zinc-800 cursor-pointer"
                    onClick={() => setSelectedTemplate(template)}
                  >
                    <Image fill sizes="(max-width: 768px) 100vw, 50vw"
                      src={template.thumbnail}
                      alt={`${template.name} Preview`}
                      draggable={false}
                      className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://placehold.co/800x600/1a1a1a/60a5fa?text=Preview+Coming+Soon";
                      }}
                    />

                    {template.isPremium && (
                      <span className="absolute top-4 left-4 bg-yellow-400 text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg z-10">
                        Pro
                      </span>
                    )}

                    {/* PAYWALL: Show lock for free users on premium templates */}
                    {template.isPremium && currentUserPlan !== "PRO" && currentUserPlan !== "DEVELOPER" ? (
                      <Link
                        href="/pricing"
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-4 right-4 z-20 px-4 py-2 bg-amber-500/90 backdrop-blur-md text-black border border-amber-400/50 rounded-full font-black text-xs flex items-center gap-2 shadow-lg opacity-0 group-hover:opacity-100 hover:bg-amber-400 transition-opacity transition-colors duration-300 uppercase tracking-wider"
                      >
                        <Lock className="w-3.5 h-3.5" /> Upgrade to Unlock
                      </Link>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApplyTheme(template.id);
                        }}
                        disabled={isApplying === template.id}
                        className="absolute top-4 right-4 z-20 px-4 py-2 bg-black/50 backdrop-blur-md text-white border border-white/20 rounded-full font-bold flex items-center gap-2 shadow-lg opacity-0 group-hover:opacity-100 hover:bg-violet-400 transition-opacity transition-colors duration-300 cursor-pointer"
                      >
                        {isApplying === template.id ? "Deploying..." : <><span>Quick Build</span> <ArrowRight className="w-4 h-4 hover:animate-spin transition-transform duration-300" /></>}
                      </button>
                    )}
                  </div>

                  <a
                    href={`/preview/${template.id}`}
                    target="_blank"
                    className="p-5 cursor-pointer bg-white dark:bg-zinc-950 flex-1 flex flex-col group/bottom"
                  >
                    <div className="flex justify-between items-start mb-2 relative z-10 transition-opacity duration-300 group-hover/bottom:opacity-30">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{template.name}</h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 relative z-10 transition-opacity duration-300 group-hover/bottom:opacity-30">
                      {template.shortDescription}
                    </p>

                    <div className="absolute bottom-0 left-0 w-full h-[35%] bg-zinc-950/60 backdrop-blur-md opacity-0 group-hover/bottom:opacity-100 transition-all duration-300 flex items-center justify-center z-20 border-t border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.15)]">
                      <span className="text-white text-base font-extrabold flex items-center gap-2.5 transform translate-y-4 group-hover/bottom:translate-y-0 transition-transform duration-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                        Live Preview <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                      </span>
                    </div>
                  </a>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </main>

        {/* --- STATIC PREVIEW MODAL --- */}
        {selectedTemplate && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/60 transition-opacity">
            <div className="absolute inset-0" onClick={() => setSelectedTemplate(null)}></div>

            <div className="bg-white dark:bg-zinc-950 w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh] border border-gray-200 dark:border-zinc-800 animate-in zoom-in-95 duration-200">

              <button
                onClick={() => setSelectedTemplate(null)}
                className="absolute top-4 right-4 z-50 p-2 bg-black/40 hover:bg-black/60 border border-white/10 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full h-64 sm:h-80 md:h-[400px] bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center relative shrink-0 border-b border-gray-200 dark:border-zinc-800 overflow-hidden">
                <div className="absolute inset-0 w-full h-full">
                  <Image fill sizes="(max-width: 768px) 100vw, 50vw"
                    src={selectedTemplate.thumbnail}
                    alt={`${selectedTemplate.name} Preview`}
                    draggable={false}
                    className="w-full h-full object-cover object-top select-none pointer-events-none"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://placehold.co/800x600/1a1a1a/60a5fa?text=Preview+Coming+Soon";
                    }}
                  />
                </div>

                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-semibold border border-white/10 z-10 shadow-xl">
                  Static Preview
                </div>
              </div>

              <div className="p-6 sm:p-10 overflow-y-auto custom-scrollbar flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <span className="text-xs font-black text-violet-600 uppercase tracking-widest">{selectedTemplate.category} Architecture</span>
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mt-2 mb-4">
                    {selectedTemplate.name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg mb-6">
                    {selectedTemplate.detailedDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-md bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs font-bold text-gray-600 dark:text-gray-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="w-full md:w-72 shrink-0 flex flex-col gap-4">
                  {/* PAYWALL: Locked modal CTA for free users on premium templates */}
                  {selectedTemplate.isPremium && currentUserPlan !== "PRO" && currentUserPlan !== "DEVELOPER" ? (
                    <Link
                      href="/pricing"
                      className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-black rounded-xl font-black hover:from-amber-400 hover:to-yellow-300 transition-all shadow-lg shadow-amber-500/30 hover:-translate-y-1 flex items-center justify-center gap-2.5 text-base uppercase tracking-wide"
                    >
                      <Lock className="w-5 h-5" /> Upgrade to Unlock
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleApplyTheme(selectedTemplate.id)}
                      disabled={isApplying === selectedTemplate.id}
                      className="w-full py-4 bg-violet-600 text-white rounded-xl font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-500/25 hover:-translate-y-1 flex items-center justify-center gap-2 text-lg cursor-pointer"
                    >
                      {isApplying === selectedTemplate.id ? "Deploying..." : <> <CheckCircle2 className="w-5 h-5" /> Build This Template</>}
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <a href={`/preview/${selectedTemplate.id}`} target="_blank" className="flex flex-col items-center justify-center gap-1.5 py-4 bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors text-gray-900 dark:text-white text-sm cursor-pointer">
                      <ExternalLink className="w-5 h-5 text-gray-500" />
                      Live Demo
                    </a>

                    {/* Source Code Button — varies by plan */}
                    {currentUserPlan === "DEVELOPER" ? (
                      // DEVELOPER: free unlimited download (uses setup guide modal)
                      <button
                        onClick={() => setDownloadTemplate(selectedTemplate)}
                        className="flex flex-col items-center justify-center gap-1.5 py-4 bg-gray-900 dark:bg-zinc-800 border border-gray-800 text-white rounded-xl font-semibold hover:bg-black dark:hover:bg-zinc-700 transition-colors text-sm cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                      >
                        <Terminal className="w-5 h-5 text-fuchsia-400" />
                        Download Source
                      </button>
                    ) : !selectedTemplate.isPremium || purchasedTemplates.includes(selectedTemplate.id) ? (
                      // Already purchased — re-download for free
                      <button
                        onClick={() => setBuyTemplate(selectedTemplate)}
                        className="flex flex-col items-center justify-center gap-1.5 py-4 bg-green-900/30 border border-green-500/30 text-green-400 rounded-xl font-semibold hover:bg-green-900/50 transition-colors text-sm cursor-pointer"
                      >
                        <Terminal className="w-5 h-5 text-green-400" />
                        {selectedTemplate.isPremium ? "Re-download" : "Free ZIP"}
                      </button>
                    ) : (
                      // FREE / PRO — buy for ₹19
                      <button
                        onClick={() => setBuyTemplate(selectedTemplate)}
                        className="flex flex-col items-center justify-center gap-1.5 py-4 bg-violet-900/30 border border-violet-500/30 text-violet-400 rounded-xl font-semibold hover:bg-violet-900/50 transition-colors text-sm cursor-pointer"
                      >
                        <Terminal className="w-5 h-5 text-violet-400" />
                        Get Source Code
                      </button>
                    )}
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* --- DYNAMIC DOWNLOAD MODAL --- */}
      {/* --- DEVELOPER: Full DownloadModal --- */}
      <DownloadModal 
        isOpen={!!downloadTemplate}
        onClose={() => setDownloadTemplate(null)}
        templateId={downloadTemplate?.id || ""}
        templateName={downloadTemplate?.name || ""}
        fileName={downloadTemplate?.sourceCodeFile || ""}
        userPlan={currentUserPlan}
      />

      {/* --- ALL USERS: BuyTemplateModal --- */}
      <BuyTemplateModal
        isOpen={!!buyTemplate}
        key={buyTemplate?.id}
        returnOrder={returnOrder}
        isFree={buyTemplate?.isPremium === false}
        onClose={() => { setBuyTemplate(null); setReturnOrder(""); }}
        templateId={buyTemplate?.id || ""}
        templateName={buyTemplate?.name || ""}
        sourceCodeFile={buyTemplate?.sourceCodeFile || ""}
        alreadyPurchased={!!buyTemplate && purchasedTemplates.includes(buyTemplate.id)}
        isDeveloper={currentUserPlan === "DEVELOPER"}
      />
    </>
  );
}

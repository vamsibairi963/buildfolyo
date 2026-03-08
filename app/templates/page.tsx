"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
// 👇 FIX: We must keep these specific Lucide icons for the UI buttons and modals!
import { X, CheckCircle2, Eye, Github, Lock, ArrowRight, Menu, ChevronLeft } from "lucide-react";
// 👇 Your premium custom icons for the sidebar
import {
  GlowingGridIcon,
  GlassLayersIcon,
  NeonCodeIcon,
  CyberTerminalIcon,
  GlassServerIcon,
  HolographicPenIcon,
  WireframeCubeIcon,
  CyberCpuIcon
} from "@/components/PremiumIcons";
import {
  GlowingAllIcon,
  GlassMinimalIcon,
  CreativeSparkIcon,
  ProfessionalEliteIcon
  // ... any others you are using
} from "@/components/PremiumIcons";

import Navbar from "@/components/Navbar";
import { updateUserTheme } from "@/lib/actions/user.actions";
import { PORTFOLIO_TEMPLATES, CATEGORIES, TemplateConfig } from "@/lib/config/templates";

const getCategoryIcon = (category: string) => {
  const iconClass = "w-[22px] h-[22px]"; // Forces perfect sizing

  switch (category.toLowerCase()) {
    case "all":
      return <GlowingAllIcon className={iconClass} />;

    case "minimalistic":
    case "minimal":
      return <GlassMinimalIcon className={iconClass} />;
    case "developer":
      return <NeonCodeIcon className={iconClass} />;
    case "terminal vibe":
      return <CyberTerminalIcon className={iconClass} />;
    case "backend nerd":
      return <GlassServerIcon className={iconClass} />;
    case "ui/ux baddie":
      return <HolographicPenIcon className={iconClass} />;
    case "framer 3d":
      return <WireframeCubeIcon className={iconClass} />;
    case "cyber pookie":
      return <CyberCpuIcon className={iconClass} />;
    case "creative":
      return <CreativeSparkIcon className={iconClass} />;

    case "professional":
      return <ProfessionalEliteIcon className={iconClass} />;
    default:
      return <GlowingGridIcon className={iconClass} />;

  }
};

export default function TemplatesPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateConfig | null>(null);
  const [isApplying, setIsApplying] = useState<string | null>(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const filteredTemplates = activeCategory === "All"
    ? PORTFOLIO_TEMPLATES
    : PORTFOLIO_TEMPLATES.filter(t => t.category === activeCategory);

  const handleApplyTheme = async (themeId: string) => {
    setIsApplying(themeId);
    const result = await updateUserTheme(themeId);
    if (result.success) {
      router.push("/builder");
    } else {
      router.push("/sign-up");
    }
    setIsApplying(null);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-[#0A0A0A] pt-28 pb-32 px-6 lg:px-12 flex flex-col lg:flex-row items-start gap-8 max-w-[120rem] mx-auto relative">

        {/* ======================================================== */}
        {/* 🎛️ THE "REMOTE CONTROL" STICKY PILL SIDEBAR             */}
        {/* ======================================================== */}
        <aside
          className={`sticky top-28 flex flex-col gap-2 p-3 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800/80 rounded-[2rem] shadow-2xl z-20 transition-[width] duration-500 ease-in-out shrink-0 h-fit max-h-[calc(100vh-8rem)] ${isSidebarOpen ? "w-full lg:w-64" : "w-full lg:w-[4.5rem]"
            }`}
        >
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="hidden lg:flex items-center justify-center w-12 h-12 self-end bg-white text-black hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] rounded-full transition-all duration-300 shrink-0 cursor-pointer z-10 mb-6"
            title={isSidebarOpen ? "Minimize to Icons" : "Expand Menu"}
          >
            {isSidebarOpen ? <ChevronLeft size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
          </button>

          <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto pb-2 lg:pb-0 h-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`group flex items-center cursor-pointer font-bold transition-all duration-300 shrink-0 rounded-2xl ${isSidebarOpen
                      ? "justify-start gap-4 px-4 py-3.5 w-full"
                      : "justify-center w-12 h-12"
                    } ${isActive
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                      : "text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-900 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  title={!isSidebarOpen ? cat : undefined}
                >
                  <div className={`shrink-0 flex items-center justify-center ${isActive ? "text-white" : "text-gray-400 group-hover:text-violet-500 transition-colors"}`}>
                    {getCategoryIcon(cat)}
                  </div>

                  <span
                    className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${isSidebarOpen ? "opacity-100 max-w-[200px] delay-100" : "opacity-0 max-w-0 m-0 duration-200"
                      }`}
                  >
                    {cat}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* ======================================================== */}
        {/* 🖼️ MAIN GALLERY                                          */}
        {/* ======================================================== */}
        <main className="flex-1 w-full transition-all duration-500 min-h-screen">

          <div className="mb-10 flex flex-col">
            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-3 transition-all">
              {activeCategory === "All" ? "All Architecture" : `${activeCategory}`}
            </h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 font-medium">
              Found {filteredTemplates.length} stunning modules
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 transition-all duration-500">
            {filteredTemplates.map((template) => (

              <div
                key={template.id}
                className="flex flex-col rounded-2xl bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 overflow-hidden hover:shadow-2xl hover:border-violet-300 dark:hover:border-violet-700/50 transition-all duration-300 group"
              >
                <div
                  className="relative h-64 lg:h-80 w-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center overflow-hidden border-b border-gray-200 dark:border-zinc-800 cursor-pointer"
                  onClick={() => setSelectedTemplate(template)}
                >
                  <img
                    src={template.thumbnail}
                    alt={`${template.name} Preview`}
                    className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://placehold.co/800x600/1a1a1a/60a5fa?text=Preview+Coming+Soon";
                    }}
                  />

                  {template.isPremium && (
                    <span className="absolute top-4 left-4 bg-yellow-400 text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg z-10">
                      Pro
                    </span>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleApplyTheme(template.id);
                    }}
                    disabled={isApplying === template.id}
                    className="absolute top-4 right-4 z-20 px-4 py-2 bg-black/50 backdrop-blur-md text-white border border-white/20 rounded-full font-bold flex items-center gap-2 shadow-lg opacity-0 group-hover:opacity-100 hover:bg-violet-400 transition-all duration-300 cursor-pointer"
                  >
                    {isApplying === template.id ? "Deploying..." : <>Quick Build <ArrowRight className="w-4 h-4 hover:animate-spin transition-transform duration-300" /></>}
                  </button>
                </div>

                <a
                  href={`/preview/${template.id}`}
                  target="_blank"
                  className="relative p-5 cursor-pointer bg-white dark:bg-zinc-950 block group/bottom"
                >
                  <div className="flex justify-between items-start mb-2 relative z-10 transition-opacity duration-300 group-hover/bottom:opacity-30">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{template.name}</h3>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 relative z-10 transition-opacity duration-300 group-hover/bottom:opacity-30">
                    {template.shortDescription}
                  </p>

                  <div className="absolute inset-0 bg-white/30 dark:bg-zinc-950/30 backdrop-blur-[2px] opacity-0 group-hover/bottom:opacity-100 transition-all duration-300 flex items-center justify-center z-20">
                    <span className="text-violet-800 dark:text-violet-300 font-extrabold flex items-center gap-2 drop-shadow-md bg-white/80 dark:bg-black/80 px-5 py-2 rounded-full transform translate-y-2 group-hover/bottom:translate-y-0 transition-transform duration-300">
                      <Eye className="w-4 h-4" /> Live Preview
                    </span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </main>

        {/* ======================================================== */}
        {/* THE EXPANDED MODAL                                       */}
        {/* ======================================================== */}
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
                  <img
                    src={selectedTemplate.thumbnail}
                    alt={`${selectedTemplate.name} Preview`}
                    className="w-full h-full object-cover object-top"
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
                  <button
                    onClick={() => handleApplyTheme(selectedTemplate.id)}
                    disabled={isApplying === selectedTemplate.id}
                    className="w-full py-4 bg-violet-600 text-white rounded-xl font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-500/25 hover:-translate-y-1 flex items-center justify-center gap-2 text-lg cursor-pointer"
                  >
                    {isApplying === selectedTemplate.id ? "Deploying..." : <> <CheckCircle2 className="w-5 h-5" /> Build This Template</>}
                  </button>

                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <a href={`/preview/${selectedTemplate.id}`} target="_blank" className="flex flex-col items-center justify-center gap-1.5 py-4 bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors text-gray-900 dark:text-white text-sm cursor-pointer">
                      <Eye className="w-5 h-5 text-gray-500" />
                      Live Demo
                    </a>

                    {!selectedTemplate.isPremium ? (
                      <a href="https://github.com/alexfypp/folyo" target="_blank" className="flex flex-col items-center justify-center gap-1.5 py-4 bg-gray-900 dark:bg-zinc-800 border border-gray-800 text-white rounded-xl font-semibold hover:bg-black dark:hover:bg-zinc-700 transition-colors text-sm cursor-pointer">
                        <Github className="w-5 h-5 text-gray-400" />
                        Source
                      </a>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-1.5 py-4 bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 text-yellow-700 dark:text-yellow-500 rounded-xl font-semibold text-sm cursor-not-allowed">
                        <Lock className="w-5 h-5 opacity-70" />
                        Pro Only
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
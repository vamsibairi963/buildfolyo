"use client";

import { PORTFOLIO_TEMPLATES, normalizeTemplateId } from "@/lib/config/templates";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion"; // 👇 FIX: Added AnimatePresence for the popup
import dynamic from "next/dynamic";
import {
  Globe, ArrowRight, LayoutTemplate, Edit2, Check, X, Loader2,
  Activity, ExternalLink, Copy, TerminalSquare, ShieldCheck, Zap, Eye
} from "lucide-react";
import { getUserAccount, updateUserAccount, checkUsernameAvailability, getPortfolio } from "@/lib/actions/user.actions";
import Footer from "@/components/Footer";
// --- TEMPLATE REGISTRY FOR LIVE PREVIEW ---
const ModernTemplate = dynamic(() => import("@/components/templates/ModernTemplate"));
const CyberpunkTemplate = dynamic(() => import("@/components/templates/CyberpunkTemplate"));
const BentoTemplate = dynamic(() => import("@/components/templates/BentoTemplate"));
const TerminalTemplate = dynamic(() => import("@/components/templates/TerminalTemplate"));
const SaaSTemplate = dynamic(() => import("@/components/templates/SaaSTemplate"));
const StudentTemplate = dynamic(() => import("@/components/templates/StudentPremiumTemplate"));
const AeroGlassTemplate = dynamic(() => import("@/components/templates/AeroGlassTemplate"));
const MonochromeSupremeTemplate = dynamic(() => import("@/components/templates/MonochromeSupremeTemplate"));
const DesignerCanvasTemplate = dynamic(() => import("@/components/templates/DesignerCanvasTemplate"));
const Cyberpunk = dynamic(() => import("@/components/templates/Cyberpunk")); // Added alias for easier URL access
const NeoBrutalistTemplate = dynamic(() => import("@/components/templates/NeoBrutalistTemplate"));
const AvantGardeTemplate = dynamic(() => import("@/components/templates/AvantGardeTemplate"));
const DesktopOSTemplate = dynamic(() => import("@/components/templates/DesktopOSTemplate"));
const RetroOSTemplate = dynamic(() => import("@/components/templates/RetroOSTemplate"));
const VisionOSTemplate = dynamic(() => import("@/components/templates/VisionOSTemplate"));
const DocSiteTemplate = dynamic(() => import("@/components/templates/DocSiteTemplate"));
const BentoOsTemplate = dynamic(() => import("@/components/templates/BentoOSTemplate"));
const TilingOSTemplate = dynamic(() => import("@/components/templates/TilingOSTemplate"));
const MinimalistProTemplate = dynamic(() => import("@/components/templates/MinimalistProTemplate"));
const VsCodeTemplate = dynamic(() => import("@/components/templates/VSCodeTemplate"));
const AIAssistantTemplate = dynamic(() => import("@/components/templates/AIAssistantTemplate"));
const NotionTemplate = dynamic(() => import("@/components/templates/NotionTemplate"));
const ReceiptTemplate = dynamic(() => import("@/components/templates/ReceiptTemplate"));
const BlueprintTemplate = dynamic(() => import("@/components/templates/BlueprintTemplate"));
const MusicPlayerTemplate = dynamic(() => import("@/components/templates/MusicPlayerTemplate"));
const DevConsoleTemplate = dynamic(() => import("@/components/templates/DevConsoleTemplate"));
const DailyDeveloperTemplate = dynamic(() => import("@/components/templates/DailyDeveloperTemplate"));
const HeroSelectTemplate = dynamic(() => import("@/components/templates/HeroSelectTemplate"));
const ExecutiveSheetTemplate = dynamic(() => import("@/components/templates/ExecutiveSheetTemplate"));
const Bento3DTemplate = dynamic(() => import("@/components/templates/Bento3DTemplate"));
const GlitchTemplate = dynamic(() => import("@/components/templates/GlitchTemplate"));
const EditorialTemplate = dynamic(() => import("@/components/templates/EditorialTemplate"));
const PolaroidTemplate = dynamic(() => import("@/components/templates/PolaroidTemplate"));
const TerminalFluxTemplate = dynamic(() => import("@/components/templates/TerminalFluxTemplate"));
const HexagonHiveTemplate = dynamic(() => import("@/components/templates/HexagonHiveTemplate"));
const OrbitTemplate = dynamic(() => import("@/components/templates/OrbitTemplate"));
const SkewDivideTemplate = dynamic(() => import("@/components/templates/SkewDivideTemplate"));
const BauhausTemplate = dynamic(() => import("@/components/templates/BauhausTemplate"));
const VerticalTraceTemplate = dynamic(() => import("@/components/templates/VerticalTraceTemplate"));

// BATCH 1: STUDENT TEMPLATES
const StudentHackathonTemplate = dynamic(() => import("@/components/templates/StudentHackathonTemplate"));
const StudentBootcampTemplate = dynamic(() => import("@/components/templates/StudentBootcampTemplate"));
const StudentResearchTemplate = dynamic(() => import("@/components/templates/StudentResearchTemplate"));
const StudentCreativeTemplate = dynamic(() => import("@/components/templates/StudentCreativeTemplate"));
const StudentDeveloperTemplate = dynamic(() => import("@/components/templates/StudentDeveloperTemplate"));

// BATCH 2: ACADEMIC & CLEAN
const ScholarBaseTemplate = dynamic(() => import("@/components/templates/ScholarBaseTemplate"));
const CampusCleanTemplate = dynamic(() => import("@/components/templates/CampusCleanTemplate"));
const GradFlowTemplate = dynamic(() => import("@/components/templates/GradFlowTemplate"));
const ThesisThemeTemplate = dynamic(() => import("@/components/templates/ThesisThemeTemplate"));
const AlumniSimpleTemplate = dynamic(() => import("@/components/templates/AlumniSimpleTemplate"));

// BATCH 3: ACADEMIC & CLEAN
const UniStandardTemplate = dynamic(() => import("@/components/templates/UniStandardTemplate"));
const CollegeGridTemplate = dynamic(() => import("@/components/templates/CollegeGridTemplate"));
const FreshmanBaseTemplate = dynamic(() => import("@/components/templates/FreshmanBaseTemplate"));
const SeniorCapstoneTemplate = dynamic(() => import("@/components/templates/SeniorCapstoneTemplate"));
const DegreeCanvasTemplate = dynamic(() => import("@/components/templates/DegreeCanvasTemplate"));

// PHASE 2 BATCH 1: DEVELOPER / HACKER
const TerminalStudentTemplate = dynamic(() => import("@/components/templates/TerminalStudentTemplate"));
const IDEDarkModeTemplate = dynamic(() => import("@/components/templates/IDEDarkModeTemplate"));
const CodeBlockTemplate = dynamic(() => import("@/components/templates/CodeBlockTemplate"));
const SyntaxHighlighterTemplate = dynamic(() => import("@/components/templates/SyntaxHighlighterTemplate"));
const CommitLogTemplate = dynamic(() => import("@/components/templates/CommitLogTemplate"));
const BranchFlowTemplate = dynamic(() => import("@/components/templates/BranchFlowTemplate"));
const PullRequestTemplate = dynamic(() => import("@/components/templates/PullRequestTemplate"));
const LocalhostPortTemplate = dynamic(() => import("@/components/templates/LocalhostPortTemplate"));
const BugHunterTemplate = dynamic(() => import("@/components/templates/BugHunterTemplate"));
const UbuntuDesktopTemplate = dynamic(() => import("@/components/templates/UbuntuDesktopTemplate"));

// PHASE 2 BATCH 2: MODERN UI & SAAS
const BentoStudentTemplate = dynamic(() => import("@/components/templates/BentoStudentTemplate"));
const GlassCampusTemplate = dynamic(() => import("@/components/templates/GlassCampusTemplate"));
const NeobrutalistGradTemplate = dynamic(() => import("@/components/templates/NeobrutalistGradTemplate"));
const PastelCodeTemplate = dynamic(() => import("@/components/templates/PastelCodeTemplate"));
const BoldResumeTemplate = dynamic(() => import("@/components/templates/BoldResumeTemplate"));
const GridIronTemplate = dynamic(() => import("@/components/templates/GridIronTemplate"));
const AppleEsqueTemplate = dynamic(() => import("@/components/templates/AppleEsqueTemplate"));
const LinearCloneTemplate = dynamic(() => import("@/components/templates/LinearCloneTemplate"));
const NotionStudentTemplate = dynamic(() => import("@/components/templates/NotionStudentTemplate"));

// PHASE 3 BATCH 1: TECH-STACK
const DataGridTemplate = dynamic(() => import("@/components/templates/DataGridTemplate"));
const BackendSlateTemplate = dynamic(() => import("@/components/templates/BackendSlateTemplate"));
const CloudNativeTemplate = dynamic(() => import("@/components/templates/CloudNativeTemplate"));
const GameDevTemplate = dynamic(() => import("@/components/templates/GameDevTemplate"));
const AIResearcherTemplate = dynamic(() => import("@/components/templates/AIResearcherTemplate"));
const Web3ScholarTemplate = dynamic(() => import("@/components/templates/Web3ScholarTemplate"));
const MobileFirstTemplate = dynamic(() => import("@/components/templates/MobileFirstTemplate"));
const DevOpsPipelineTemplate = dynamic(() => import("@/components/templates/DevOpsPipelineTemplate"));
const SystemAdminTemplate = dynamic(() => import("@/components/templates/SystemAdminTemplate"));
const FrontendPlayTemplate = dynamic(() => import("@/components/templates/FrontendPlayTemplate"));

// PHASE 3 BATCH 2: PROFESSIONAL
const CorporateStarterTemplate = dynamic(() => import("@/components/templates/CorporateStarterTemplate"));
const AgencyPrepTemplate = dynamic(() => import("@/components/templates/AgencyPrepTemplate"));
const FreelanceJuniorTemplate = dynamic(() => import("@/components/templates/FreelanceJuniorTemplate"));
const TheInternTemplate = dynamic(() => import("@/components/templates/TheInternTemplate"));
const FirstJobTemplate = dynamic(() => import("@/components/templates/FirstJobTemplate"));
const ResumePlusTemplate = dynamic(() => import("@/components/templates/ResumePlusTemplate"));
const TimelineFlowTemplate = dynamic(() => import("@/components/templates/TimelineFlowTemplate"));
const ThePortfolioTemplate = dynamic(() => import("@/components/templates/ThePortfolioTemplate"));
const ThePitchTemplate = dynamic(() => import("@/components/templates/ThePitchTemplate"));
const CVBuilderTemplate = dynamic(() => import("@/components/templates/CVBuilderTemplate"));

// PREMIUM PRO TIER (51-60)
const AwwwardsScrollTemplate = dynamic(() => import("@/components/templates/AwwwardsScrollTemplate"));
const GlassVoidTemplate = dynamic(() => import("@/components/templates/GlassVoidTemplate"));
const AppleKeynoteTemplate = dynamic(() => import("@/components/templates/AppleKeynoteTemplate"));
const BrutalEleganceTemplate = dynamic(() => import("@/components/templates/BrutalEleganceTemplate"));
const LiquidMetalTemplate = dynamic(() => import("@/components/templates/LiquidMetalTemplate"));
const CyberSpatialTemplate = dynamic(() => import("@/components/templates/CyberSpatialTemplate"));
const SwissArchitectTemplate = dynamic(() => import("@/components/templates/SwissArchitectTemplate"));
const DynamicGradientTemplate = dynamic(() => import("@/components/templates/DynamicGradientTemplate"));
const MagneticFlowTemplate = dynamic(() => import("@/components/templates/MagneticFlowTemplate"));
const ScrollyTellerTemplate = dynamic(() => import("@/components/templates/ScrollyTellerTemplate"));

const TEMPLATE_REGISTRY: Record<string, any> = {
  "default": ModernTemplate,
  "dark": CyberpunkTemplate,
  "bento": BentoTemplate,
  "terminal": TerminalTemplate,
  "saas": SaaSTemplate,
  "student": StudentTemplate,
  "DeveloperPremium": StudentTemplate,
  "aeroglass": AeroGlassTemplate,
  "monochrome": MonochromeSupremeTemplate,
  "studio-supreme": MonochromeSupremeTemplate,
  "canvas": DesignerCanvasTemplate,
  "designer": DesignerCanvasTemplate,
  "designer-canvas": DesignerCanvasTemplate,
  "cyberpunk": Cyberpunk, // Added alias for easier URL access
  "neobrutalism": NeoBrutalistTemplate,
  "neo": NeoBrutalistTemplate,
  "avantgarde": AvantGardeTemplate,
  "desktop": DesktopOSTemplate,
  "retro": RetroOSTemplate,
  "retro-os": RetroOSTemplate,
  "vision": VisionOSTemplate,
  "vision-os": VisionOSTemplate,
  "docsite": DocSiteTemplate,
  "bento-os": BentoOsTemplate,
  "tiling-os": TilingOSTemplate,
  "minimalist-pro": MinimalistProTemplate,
  "vscode-theme": VsCodeTemplate,
  "ai-assistant": AIAssistantTemplate,
  "notion": NotionTemplate,
  "receipt": ReceiptTemplate,
  "blueprint": BlueprintTemplate,
  "music-player": MusicPlayerTemplate,
  "dev-console": DevConsoleTemplate,
  "daily-developer": DailyDeveloperTemplate,
  "hero-select": HeroSelectTemplate,
  "executive-sheet": ExecutiveSheetTemplate,
  "bento-3d": Bento3DTemplate,
  "glitch-canvas": GlitchTemplate,
  "editorial-vogue": EditorialTemplate,
  "analog-memory": PolaroidTemplate,
  "matrix-scroll": TerminalFluxTemplate,
  "glitch": GlitchTemplate,
  "editorial": EditorialTemplate,
  "polaroid": PolaroidTemplate,
  "terminal-flux": TerminalFluxTemplate,
  "hexagon-hive": HexagonHiveTemplate,
  "hive-grid": HexagonHiveTemplate,
  "orbit": OrbitTemplate,
  "solar-system": OrbitTemplate,
  "skew-divide": SkewDivideTemplate,
  "bauhaus-shape": BauhausTemplate,
  "vertical-trace": VerticalTraceTemplate,
  "student-hackathon": StudentHackathonTemplate,
  "student-bootcamp": StudentBootcampTemplate,
  "student-research": StudentResearchTemplate,
  "student-creative": StudentCreativeTemplate,
  "student-developer": StudentDeveloperTemplate,

  // BATCH 2 & 3
  "scholar-base": ScholarBaseTemplate,
  "campus-clean": CampusCleanTemplate,
  "grad-flow": GradFlowTemplate,
  "thesis-theme": ThesisThemeTemplate,
  "alumni-simple": AlumniSimpleTemplate,
  "uni-standard": UniStandardTemplate,
  "college-grid": CollegeGridTemplate,
  "freshman-base": FreshmanBaseTemplate,
  "senior-capstone": SeniorCapstoneTemplate,
  "degree-canvas": DegreeCanvasTemplate,

  // PHASE 2 BATCH 1
  "terminal-student": TerminalStudentTemplate,
  "ide-dark-mode": IDEDarkModeTemplate,
  "code-block": CodeBlockTemplate,
  "syntax-highlighter": SyntaxHighlighterTemplate,
  "commit-log": CommitLogTemplate,
  "branch-flow": BranchFlowTemplate,
  "pull-request": PullRequestTemplate,
  "localhost-port": LocalhostPortTemplate,
  "bug-hunter": BugHunterTemplate,
  "ubuntu-desktop": UbuntuDesktopTemplate,

  // PHASE 2 BATCH 2
  "bento-student": BentoStudentTemplate,
  "glass-campus": GlassCampusTemplate,
  "neobrutalist-grad": NeobrutalistGradTemplate,
  "pastel-code": PastelCodeTemplate,
  "bold-resume": BoldResumeTemplate,
  "grid-iron": GridIronTemplate,
  "apple-esque": AppleEsqueTemplate,
  "linear-clone": LinearCloneTemplate,
  "notion-student": NotionStudentTemplate,

  // PHASE 3 BATCH 1: TECH-STACK
  "data-grid": DataGridTemplate,
  "backend-slate": BackendSlateTemplate,
  "cloud-native": CloudNativeTemplate,
  "game-dev": GameDevTemplate,
  "ai-researcher": AIResearcherTemplate,
  "web3-scholar": Web3ScholarTemplate,
  "mobile-first": MobileFirstTemplate,
  "devops-pipeline": DevOpsPipelineTemplate,
  "system-admin": SystemAdminTemplate,
  "frontend-play": FrontendPlayTemplate,

  // PHASE 3 BATCH 2: PROFESSIONAL
  "corporate-starter": CorporateStarterTemplate,
  "agency-starter": AgencyPrepTemplate,
  "freelance-junior": FreelanceJuniorTemplate,
  "the-intern": TheInternTemplate,
  "first-job": FirstJobTemplate,
  "resume-plus": ResumePlusTemplate,
  "timeline-flow": TimelineFlowTemplate,
  "the-portfolio": ThePortfolioTemplate,
  "the-pitch": ThePitchTemplate,
  "cv-builder": CVBuilderTemplate,

  // PREMIUM PRO TIER (51-60)
  "awwwards-scroll": AwwwardsScrollTemplate,
  "glass-void": GlassVoidTemplate,
  "apple-keynote": AppleKeynoteTemplate,
  "brutal-elegance": BrutalEleganceTemplate,
  "liquid-metal": LiquidMetalTemplate,
  "cyber-spatial": CyberSpatialTemplate,
  "swiss-architect": SwissArchitectTemplate,
  "dynamic-gradient": DynamicGradientTemplate,
  "magnetic-flow": MagneticFlowTemplate,
  "scrolly-teller": ScrollyTellerTemplate,
};

interface DashboardState {
  name: string;
  email: string;
  username: string;
  theme: string;
}

export default function DashboardPage() {
  const [formData, setFormData] = useState<DashboardState>({
    name: "", email: "Loading...", username: "", theme: "default"
  });

  const [portfolioData, setPortfolioData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [isSavingUsername, setIsSavingUsername] = useState(false);
  const [originalUsername, setOriginalUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [copied, setCopied] = useState(false);

  // 👇 NEW: State for the sleek inline success popup
  const [showRoutingSuccess, setShowRoutingSuccess] = useState(false);
  const [showHeroLivePreview, setShowHeroLivePreview] = useState(false);

  const { user, isLoaded } = useUser();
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
    if (typeof window === "undefined") return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timeoutId: number | null = null;

    const evaluatePreviewMode = () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }

      const navWithDeviceMemory = navigator as Navigator & { deviceMemory?: number };
      const deviceMemory = navWithDeviceMemory.deviceMemory ?? 8;
      const cpuCores = navigator.hardwareConcurrency ?? 8;
      const isLowPowerDevice = deviceMemory <= 4 || cpuCores <= 4;
      const shouldEnableLivePreview =
        desktopQuery.matches && !reduceMotionQuery.matches && !isLowPowerDevice;

      if (!shouldEnableLivePreview) {
        setShowHeroLivePreview(false);
        return;
      }

      // Defer heavy preview mount slightly to keep scrolling responsive on initial load.
      timeoutId = window.setTimeout(() => {
        setShowHeroLivePreview(true);
      }, 240);
    };

    const handleMediaChange = () => {
      evaluatePreviewMode();
    };

    evaluatePreviewMode();
    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleMediaChange);
      reduceMotionQuery.addEventListener("change", handleMediaChange);
    } else {
      desktopQuery.addListener(handleMediaChange);
      reduceMotionQuery.addListener(handleMediaChange);
    }

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      if (typeof desktopQuery.removeEventListener === "function") {
        desktopQuery.removeEventListener("change", handleMediaChange);
        reduceMotionQuery.removeEventListener("change", handleMediaChange);
      } else {
        desktopQuery.removeListener(handleMediaChange);
        reduceMotionQuery.removeListener(handleMediaChange);
      }
    };
  }, []);

  useEffect(() => {
    if (!isEditingUsername || !formData.username || formData.username === originalUsername) {
      setUsernameError(""); return;
    }
    setIsCheckingUsername(true); setUsernameError("");
    const delayDebounceFn = setTimeout(async () => {
      const formatted = formData.username.toLowerCase().replace(/\s+/g, '-');
      const result = await checkUsernameAvailability(formatted);
      if (!result.available && result.error) setUsernameError(result.error);
      setIsCheckingUsername(false);
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [formData.username, isEditingUsername, originalUsername]);

  useEffect(() => {
    const loadAccountAndPortfolio = async () => {
      const dbUser = await getUserAccount();
      if (dbUser) {
        setFormData({
          name: dbUser.name || "", email: dbUser.email || "",
          username: dbUser.username || "", theme: dbUser.theme || "default"
        });
        setOriginalUsername(dbUser.username || "");
      }
      const dbPortfolio = await getPortfolio();
      if (dbPortfolio) setPortfolioData(dbPortfolio);
      setIsLoading(false);
    };
    loadAccountAndPortfolio();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const result = await updateUserAccount({
      name: formData.name, username: formData.username.toLowerCase().replace(/\s+/g, '-'),
    });
    if (result.success) {
      setFormData(prev => ({ ...prev, username: formData.username.toLowerCase().replace(/\s+/g, '-') }));
      setOriginalUsername(formData.username.toLowerCase().replace(/\s+/g, '-'));
      setIsEditingUsername(false);
    }
    setIsSaving(false);
  };

  const handleUsernameSave = async () => {
    if (formData.username === originalUsername) { setIsEditingUsername(false); setUsernameError(""); return; }
    setIsSavingUsername(true); setUsernameError("");
    const formattedUsername = formData.username.toLowerCase().replace(/\s+/g, '-');
    const result = await updateUserAccount({ name: formData.name, username: formattedUsername });
    if (result.success) {
      setFormData(prev => ({ ...prev, username: formattedUsername }));
      setOriginalUsername(formattedUsername);
      setIsEditingUsername(false);

      // 👇 NEW: Trigger the success popup for 3.5 seconds
      setShowRoutingSuccess(true);
      setTimeout(() => setShowRoutingSuccess(false), 3500);
    } else {
      setUsernameError(result.error || "Username taken.");
    }
    setIsSavingUsername(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`https://folyo.dev/${formData.username}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const normalizedTheme = normalizeTemplateId(formData.theme || "default");
  const activeTemplate = PORTFOLIO_TEMPLATES.find(t => t.id === normalizedTheme) || PORTFOLIO_TEMPLATES[0];
  const SelectedTemplate = TEMPLATE_REGISTRY[activeTemplate.id] || TEMPLATE_REGISTRY["default"];
  const livePreviewHref = formData.username ? `/${formData.username}` : "";

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#000]">
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 border-t-2 border-violet-500 rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-r-2 border-white/20 rounded-full animate-spin reverse"></div>
            <Zap className="w-5 h-5 text-violet-500 animate-pulse" />
          </div>
          <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.3em]">Booting Core Systems</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000] text-gray-100 selection:bg-violet-500/30 font-sans pb-32 relative overflow-hidden">

      {/* MACRO BACKGROUND EFFECTS */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-violet-900/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[50%] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      <Navbar />

      <main className="px-6 pt-40 md:px-12 max-w-[1600px] mx-auto relative z-10 space-y-12">

        {/* ========================================================= */}
        {/* ROW 1: THE LIVE STUDIO GATEWAY (Massive Hero)             */}
        {/* ========================================================= */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full bg-[#050505] border border-white/5 rounded-[3rem] p-8 md:p-16 relative overflow-hidden flex flex-col xl:flex-row items-center gap-16 shadow-[0_0_100px_rgba(0,0,0,1)]">

          <Link
            href={livePreviewHref || "#"}
            target={livePreviewHref ? "_blank" : undefined}
            onClick={(e) => {
              if (!livePreviewHref) e.preventDefault();
            }}
            aria-label="Open live portfolio preview"
            title={livePreviewHref ? "Open live portfolio" : "Set username to enable live preview"}
            className={`absolute top-6 right-6 md:top-8 md:right-8 z-40 h-11 w-11 rounded-full border flex items-center justify-center transition-all ${
              livePreviewHref
                ? "border-violet-400/40 bg-violet-500/10 text-violet-300 hover:text-white hover:bg-violet-500/20 hover:scale-105 shadow-[0_0_24px_rgba(139,92,246,0.2)]"
                : "border-white/10 bg-white/5 text-gray-600 cursor-not-allowed"
            }`}
          >
            <Eye className="w-5 h-5" />
          </Link>

          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)", backgroundSize: "4rem 4rem" }}></div>

          <div className="flex-1 relative z-10 w-full">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <span className={`w-2 h-2 rounded-full ${formData.username ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></span>
              <span className="text-[10px] font-mono text-gray-300 uppercase tracking-widest">
                {formData.username ? 'System Online & Routing' : 'System in Draft Mode'}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight mb-6">
              Your Portfolio <br /> is <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-600">Ready.</span>
            </h1>

            <p className="text-lg text-gray-400 mb-10 max-w-xl font-medium leading-relaxed">
              Deploying the <strong className="text-white">{activeTemplate.name}</strong> environment. Enter the studio to inject your projects, configure your stack, and ship to production.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Link href="/builder" className="group relative px-8 py-4 bg-white text-black text-sm font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all flex items-center gap-3 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                Launch Studio <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/templates" className="px-8 py-4 bg-[#111] text-gray-300 text-sm font-bold uppercase tracking-widest rounded-2xl hover:bg-white/10 hover:text-white transition-colors border border-white/5 flex items-center gap-2">
                <LayoutTemplate className="w-4 h-4" /> Change Template
              </Link>
            </div>
          </div>

          <div className="w-full xl:w-[540px] h-[400px] relative z-10 hidden lg:flex items-center justify-center shrink-0 perspective-1000">
            <div className="absolute inset-0 bg-violet-600/20 blur-[100px] rounded-full"></div>

            <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="w-[500px] h-[350px] bg-[#0A0A0A] border border-white/20 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden relative z-20">
              <div className="h-10 bg-[#111] border-b border-white/10 flex items-center px-4 gap-3 shrink-0 relative z-30">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="ml-4 px-3 py-1 bg-black/60 rounded-md border border-white/5 text-[10px] font-mono text-gray-500 flex items-center gap-2">
                  <ShieldCheck size={12} className="text-green-400" /> folyo.dev/{formData.username || "preview"}
                </div>
              </div>
              <div className="flex-1 relative bg-black overflow-hidden pointer-events-none">
                {showHeroLivePreview ? (
                  <div className="absolute top-0 left-0 w-[1280px] h-[800px] origin-top-left" style={{ transform: "scale(0.390625)" }}>
                    {portfolioData ? (
                      <SelectedTemplate data={portfolioData} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/50 bg-zinc-950 text-2xl">Awaiting Builder Data...</div>
                    )}
                  </div>
                ) : (
                  <>
                    <img
                      src={activeTemplate.thumbnail || "/templates/default-preview.webp"}
                      alt={`${activeTemplate.name} preview`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top opacity-90"
                    />
                    <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/60 border border-white/10 text-gray-300">
                      Smooth Preview Mode
                    </div>
                  </>
                )}
              </div>
            </motion.div>

            <motion.div animate={{ y: [10, -10, 10] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 bottom-4 w-48 h-24 bg-[#111]/90 backdrop-blur-md border border-violet-500/30 rounded-xl shadow-[0_0_30px_rgba(139,92,246,0.2)] p-4 flex items-center gap-4 z-30">
              <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/50">
                <Globe className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <div className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Status</div>
                <div className="text-sm font-bold text-white">Production Ready</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* ROW 2: NETWORK IDENTITY & TRAFFIC (Massive Grid)          */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">

          {/* LEFT: Network Routing (Username & Domain) */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#050505] border border-white/5 rounded-[3rem] p-10 md:p-14 relative flex flex-col justify-between overflow-hidden">

            {/* 👇 NEW: The Absolute Positioned Success Popup */}
            <AnimatePresence>
              {showRoutingSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="absolute top-8 left-1/2 -translate-x-1/2 bg-[#0A0A0A] border border-green-500/30 shadow-[0_0_40px_rgba(34,197,94,0.15)] px-6 py-3 rounded-full flex items-center gap-3 z-50"
                >
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-green-400" />
                  </div>
                  <span className="text-sm font-bold text-white tracking-wide">Routing Configuration Saved!</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <div className="flex items-center gap-3 mb-10">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/5 shadow-inner">
                  <TerminalSquare className="w-6 h-6 text-gray-300" />
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Routing Link</h2>
              </div>

              <div className="space-y-8">
                <div className="group">
                  <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-3 block pl-1">Primary Domain Name</label>
                  <div className={`flex flex-col sm:flex-row items-stretch border rounded-2xl overflow-hidden transition-all duration-500 bg-[#020202] shadow-inner relative z-10
                        ${usernameError ? 'border-red-500/50 shadow-[0_0_30px_rgba(239,68,68,0.1)]' :
                      isEditingUsername ? 'border-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.1)]' :
                        'border-white/10 hover:border-white/20'}`}
                  >
                    <div className="px-6 py-5 border-b sm:border-b-0 sm:border-r border-white/5 bg-white/5 flex items-center justify-center shrink-0">
                      <span className="font-mono text-sm text-gray-400">folyo.dev/</span>
                    </div>

                    <input
                      type="text" disabled={!isEditingUsername} value={formData.username}
                      onChange={(e) => { setFormData({ ...formData, username: e.target.value }); if (usernameError) setUsernameError(""); }}
                      className="w-full px-6 py-5 outline-none font-mono text-base font-bold transition-colors bg-transparent text-white disabled:text-gray-500"
                      placeholder="your-name"
                    />

                    <div className="flex items-center justify-center px-4 py-4 sm:py-0 border-t sm:border-t-0 border-white/5 sm:border-none bg-[#020202]">
                      {!isEditingUsername ? (
                        <div className="flex gap-2 w-full sm:w-auto">
                          {formData.username && (
                            <button onClick={copyToClipboard} className="flex-1 sm:flex-none p-3 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-all flex items-center justify-center" title="Copy URL">
                              {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                            </button>
                          )}
                          <button onClick={() => setIsEditingUsername(true)} className="flex-1 sm:flex-none px-6 py-3 text-sm font-bold text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                            Edit Routing
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <button onClick={() => { setFormData(prev => ({ ...prev, username: originalUsername })); setIsEditingUsername(false); setUsernameError(""); }} className="p-3 text-gray-400 hover:text-red-400 transition-all rounded-xl bg-white/5 flex items-center justify-center">
                            <X className="w-5 h-5" />
                          </button>
                          <button onClick={handleUsernameSave} disabled={isSavingUsername || isCheckingUsername || !!usernameError} className="flex-1 sm:flex-none px-6 py-3 text-sm font-bold text-black bg-white hover:bg-gray-200 transition-all rounded-xl disabled:opacity-50 flex items-center justify-center gap-2">
                            {isSavingUsername ? <Loader2 className="w-4 h-4 animate-spin" /> : "Deploy URL"}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 h-5 pl-2">
                    {isCheckingUsername ? (
                      <p className="text-xs font-bold text-violet-400 flex items-center gap-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Querying DNS...</p>
                    ) : usernameError ? (
                      <p className="text-xs font-bold text-red-400 flex items-center gap-2"><X className="w-3.5 h-3.5" /> {usernameError}</p>
                    ) : (isEditingUsername && formData.username && formData.username !== originalUsername) ? (
                      <p className="text-xs font-bold text-green-400 flex items-center gap-2"><Check className="w-3.5 h-3.5" /> Domain Available</p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            {/* 👇 FIX: The Hyper-Interactive Live Link Area */}
            {formData.username && (
              <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_15px_rgba(34,197,94,0.6)]"></span>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white">Connection Secure</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Status: 200 OK</span>
                  </div>
                </div>

                <Link
                  href={`/${formData.username}`}
                  target="_blank"
                  className="group relative px-6 py-3.5 bg-violet-500/10 hover:bg-violet-500/20 rounded-2xl font-bold transition-all border border-violet-500/30 hover:border-violet-400 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] flex items-center justify-center gap-3 overflow-hidden"
                >
                  {/* Glass Sweep Animation */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-400/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                  <span className="relative z-10 text-violet-300 group-hover:text-white transition-colors flex items-center gap-2">
                    Visit Your  Live Portfolio
                    {/* Animated Arrow that shoots up and right */}
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </span>
                </Link>
              </div>
            )}
          </motion.div>

          {/* RIGHT: Traffic Pulse (Analytics) */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#050505] border border-white/5 rounded-[3rem] p-10 md:p-14 flex flex-col relative overflow-hidden">

            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-blue-900/10 via-transparent to-transparent pointer-events-none"></div>

            <div className="flex items-center justify-between mb-12 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20 shadow-inner">
                  <Activity className="w-6 h-6 text-blue-400" />
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Global Pulse</h2>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest bg-yellow-400/10 text-yellow-500 border border-yellow-400/20 px-4 py-1.5 rounded-full backdrop-blur-md">Pro Feature</span>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-6 relative z-10">
              <div className="bg-[#0A0A0A] rounded-[2rem] border border-white/5 p-8 flex flex-col justify-between shadow-inner relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-4">Total Views</p>
                <p className="text-5xl md:text-6xl font-light text-white font-mono tracking-tighter">
                  {isLoadingAnalytics ? <span className="animate-pulse text-gray-800">---</span> : totalViews}
                </p>
              </div>

              <div className="bg-[#0A0A0A] rounded-[2rem] border border-white/5 p-8 flex flex-col justify-between shadow-inner relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-4">Unique Visitors</p>
                <p className="text-5xl md:text-6xl font-light text-white font-mono tracking-tighter">
                  {isLoadingAnalytics ? <span className="animate-pulse text-gray-800">---</span> : uniqueVisitors}
                </p>
              </div>
            </div>

            <div className="mt-8 h-24 w-full relative z-10 opacity-30">
              <svg viewBox="0 0 400 100" className="w-full h-full drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" preserveAspectRatio="none">
                <path d="M0 80 Q 50 20 100 60 T 200 40 T 300 70 T 400 10" fill="none" stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" />
                <path d="M0 100 L 0 80 Q 50 20 100 60 T 200 40 T 300 70 T 400 10 L 400 100 Z" fill="url(#gradient)" opacity="0.2" />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>

          {/* ========================================================= */}
          {/* ROW 3: ACCOUNT IDENTITY (Full Width Span)                 */}
          {/* ========================================================= */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
            className="xl:col-span-2 bg-[#050505] border border-white/5 rounded-[3rem] p-10 md:p-14 relative overflow-hidden">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/5 shadow-inner">
                  <ShieldCheck className="w-6 h-6 text-gray-300" />
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Security & Identity</h2>
              </div>
              <button onClick={handleSave} disabled={isSaving} className="px-8 py-4 bg-white text-black text-sm font-black uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3">
                {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Identity Context"}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-3 block pl-1">Authorized Email</label>
                <input type="email" disabled value={formData.email} className="w-full px-6 py-5 bg-[#020202] border border-white/5 rounded-2xl text-gray-600 text-base font-medium cursor-not-allowed shadow-inner" />
              </div>
              <div className="group">
                <label className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-3 block pl-1 group-focus-within:text-violet-400 transition-colors">Developer Name</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-6 py-5 bg-[#020202] border border-white/10 rounded-2xl text-white text-base font-bold focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 outline-none transition-all shadow-inner" />
              </div>
            </div>
          </motion.div>

        </div>
      </main>
      <Footer />
    </div>
  );
}

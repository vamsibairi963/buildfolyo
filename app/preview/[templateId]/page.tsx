"use client";

import { use, useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock, Lightbulb } from "lucide-react";
import { getMockUserByIndex, mockUser, mockUsers } from "@/lib/dummy-data";
import { updateUserTheme, getUserAccount } from "@/lib/actions/user.actions";
import { normalizeTemplateId, PORTFOLIO_TEMPLATES } from "@/lib/config/templates";
import TemplateLoading from "@/components/TemplateLoading";
// ==========================================
// 1. THE LAZY LOAD REGISTRY
// ==========================================
const loading = () => <TemplateLoading />;
const TEMPLATE_REGISTRY = {
  "default": dynamic(() => import("@/components/templates/ModernTemplate"), { loading }),
  "dark": dynamic(() => import("@/components/templates/CyberpunkTemplate"), { loading }),
  "bento": dynamic(() => import("@/components/templates/BentoTemplate"), { loading }),
  "terminal": dynamic(() => import("@/components/templates/TerminalTemplate"), { loading }),
  "saas": dynamic(() => import("@/components/templates/SaaSTemplate"), { loading }),
  "student": dynamic(() => import("@/components/templates/StudentPremiumTemplate"), { loading }),
  "developer-premium": dynamic(() => import("@/components/templates/StudentPremiumTemplate"), { loading }),
  "aeroglass": dynamic(() => import("@/components/templates/AeroGlassTemplate"), { loading }),
  "monochrome": dynamic(() => import("@/components/templates/MonochromeSupremeTemplate"), { loading }),
  "canvas": dynamic(() => import("@/components/templates/DesignerCanvasTemplate"), { loading }),
  "designer": dynamic(() => import("@/components/templates/DesignerCanvasTemplate"), { loading }),
  "designer-canvas": dynamic(() => import("@/components/templates/DesignerCanvasTemplate"), { loading }),
  "cyberpunk": dynamic(() => import("@/components/templates/Cyberpunk"), { loading }),
  "avantgarde": dynamic(() => import("@/components/templates/AvantGardeTemplate"), { loading }),
  "neobrutalism": dynamic(() => import("@/components/templates/NeoBrutalistTemplate"), { loading }),
  "neo": dynamic(() => import("@/components/templates/NeoBrutalistTemplate"), { loading }),
  "desktop": dynamic(() => import("@/components/templates/DesktopOSTemplate"), { loading }),
  "retro": dynamic(() => import("@/components/templates/RetroOSTemplate"), { loading }),
  "retro-os": dynamic(() => import("@/components/templates/RetroOSTemplate"), { loading }),
  "vision": dynamic(() => import("@/components/templates/VisionOSTemplate"), { loading }),
  "vision-os": dynamic(() => import("@/components/templates/VisionOSTemplate"), { loading }),
  "docsite": dynamic(() => import("@/components/templates/DocSiteTemplate"), { loading }),
  "bento-os": dynamic(() => import("@/components/templates/BentoOSTemplate"), { loading }),
  "tiling-os": dynamic(() => import("@/components/templates/TilingOSTemplate"), { loading }),
  "minimalist-pro": dynamic(() => import("@/components/templates/MinimalistProTemplate"), { loading }),
  "vscode-theme": dynamic(() => import("@/components/templates/VSCodeTemplate"), { loading }),
  "ai-assistant": dynamic(() => import("@/components/templates/AIAssistantTemplate"), { loading }),
  "notion": dynamic(() => import("@/components/templates/NotionTemplate"), { loading }),
  "receipt": dynamic(() => import("@/components/templates/ReceiptTemplate"), { loading }),
  "blueprint": dynamic(() => import("@/components/templates/BlueprintTemplate"), { loading }),
  "music-player": dynamic(() => import("@/components/templates/MusicPlayerTemplate"), { loading }),
  "dev-console": dynamic(() => import("@/components/templates/DevConsoleTemplate"), { loading }),
  "daily-developer": dynamic(() => import("@/components/templates/DailyDeveloperTemplate"), { loading }),
  "hero-select": dynamic(() => import("@/components/templates/HeroSelectTemplate"), { loading }),
  "executive-sheet": dynamic(() => import("@/components/templates/ExecutiveSheetTemplate"), { loading }),
  "bento-3d": dynamic(() => import("@/components/templates/Bento3DTemplate"), { loading }),
  "glitch-canvas": dynamic(() => import("@/components/templates/GlitchTemplate"), { loading }),
  "editorial-vogue": dynamic(() => import("@/components/templates/EditorialTemplate"), { loading }),
  "analog-memory": dynamic(() => import("@/components/templates/PolaroidTemplate"), { loading }),
  "matrix-scroll": dynamic(() => import("@/components/templates/TerminalFluxTemplate"), { loading }),
  "glitch": dynamic(() => import("@/components/templates/GlitchTemplate"), { loading }),
  "editorial": dynamic(() => import("@/components/templates/EditorialTemplate"), { loading }),
  "polaroid": dynamic(() => import("@/components/templates/PolaroidTemplate"), { loading }),
  "terminal-flux": dynamic(() => import("@/components/templates/TerminalFluxTemplate"), { loading }),
  "hexagon-hive": dynamic(() => import("@/components/templates/HexagonHiveTemplate"), { loading }),
  "hive-grid": dynamic(() => import("@/components/templates/HexagonHiveTemplate"), { loading }),
  "orbit": dynamic(() => import("@/components/templates/OrbitTemplate"), { loading }),
  "solar-system": dynamic(() => import("@/components/templates/OrbitTemplate"), { loading }),
  "skew-divide": dynamic(() => import("@/components/templates/SkewDivideTemplate"), { loading }),
  "bauhaus": dynamic(() => import("@/components/templates/BauhausTemplate"), { loading }),
  "bauhaus-shape": dynamic(() => import("@/components/templates/BauhausTemplate"), { loading }),
  "vertical-trace": dynamic(() => import("@/components/templates/VerticalTraceTemplate"), { loading }),

  // BATCH 1: STUDENT TEMPLATES
  "student-hackathon": dynamic(() => import("@/components/templates/StudentHackathonTemplate"), { loading }),
  "student-bootcamp": dynamic(() => import("@/components/templates/StudentBootcampTemplate"), { loading }),
  "student-research": dynamic(() => import("@/components/templates/StudentResearchTemplate"), { loading }),
  "student-creative": dynamic(() => import("@/components/templates/StudentCreativeTemplate"), { loading }),
  "student-developer": dynamic(() => import("@/components/templates/StudentDeveloperTemplate"), { loading }),

  // BATCH 2: ACADEMIC & CLEAN
  "scholar-base": dynamic(() => import("@/components/templates/ScholarBaseTemplate"), { loading }),
  "campus-clean": dynamic(() => import("@/components/templates/CampusCleanTemplate"), { loading }),
  "grad-flow": dynamic(() => import("@/components/templates/GradFlowTemplate"), { loading }),
  "thesis-theme": dynamic(() => import("@/components/templates/ThesisThemeTemplate"), { loading }),
  "alumni-simple": dynamic(() => import("@/components/templates/AlumniSimpleTemplate"), { loading }),

  // BATCH 3: ACADEMIC & CLEAN
  "uni-standard": dynamic(() => import("@/components/templates/UniStandardTemplate"), { loading }),
  "college-grid": dynamic(() => import("@/components/templates/CollegeGridTemplate"), { loading }),
  "freshman-base": dynamic(() => import("@/components/templates/FreshmanBaseTemplate"), { loading }),
  "senior-capstone": dynamic(() => import("@/components/templates/SeniorCapstoneTemplate"), { loading }),
  "degree-canvas": dynamic(() => import("@/components/templates/DegreeCanvasTemplate"), { loading }),

  // PHASE 2 BATCH 1: DEVELOPER / HACKER
  "terminal-student": dynamic(() => import("@/components/templates/TerminalStudentTemplate"), { loading }),
  "ide-dark-mode": dynamic(() => import("@/components/templates/IDEDarkModeTemplate"), { loading }),
  "code-block": dynamic(() => import("@/components/templates/CodeBlockTemplate"), { loading }),
  "syntax-highlighter": dynamic(() => import("@/components/templates/SyntaxHighlighterTemplate"), { loading }),
  "commit-log": dynamic(() => import("@/components/templates/CommitLogTemplate"), { loading }),
  "branch-flow": dynamic(() => import("@/components/templates/BranchFlowTemplate"), { loading }),
  "pull-request": dynamic(() => import("@/components/templates/PullRequestTemplate"), { loading }),
  "localhost-port": dynamic(() => import("@/components/templates/LocalhostPortTemplate"), { loading }),
  "bug-hunter": dynamic(() => import("@/components/templates/BugHunterTemplate"), { loading }),
  "ubuntu-desktop": dynamic(() => import("@/components/templates/UbuntuDesktopTemplate"), { loading }),

  // PHASE 2 BATCH 2: MODERN UI & SAAS
  "bento-student": dynamic(() => import("@/components/templates/BentoStudentTemplate"), { loading }),
  "glass-campus": dynamic(() => import("@/components/templates/GlassCampusTemplate"), { loading }),
  "neobrutalist-grad": dynamic(() => import("@/components/templates/NeobrutalistGradTemplate"), { loading }),
  "pastel-code": dynamic(() => import("@/components/templates/PastelCodeTemplate"), { loading }),
  "bold-resume": dynamic(() => import("@/components/templates/BoldResumeTemplate"), { loading }),
  "grid-iron": dynamic(() => import("@/components/templates/GridIronTemplate"), { loading }),
  "apple-esque": dynamic(() => import("@/components/templates/AppleEsqueTemplate"), { loading }),
  "linear-clone": dynamic(() => import("@/components/templates/LinearCloneTemplate"), { loading }),
  "notion-student": dynamic(() => import("@/components/templates/NotionStudentTemplate"), { loading }),

  // PHASE 3 BATCH 1: TECH-STACK
  "data-grid": dynamic(() => import("@/components/templates/DataGridTemplate"), { loading }),
  "backend-slate": dynamic(() => import("@/components/templates/BackendSlateTemplate"), { loading }),
  "cloud-native": dynamic(() => import("@/components/templates/CloudNativeTemplate"), { loading }),
  "game-dev": dynamic(() => import("@/components/templates/GameDevTemplate"), { loading }),
  "ai-researcher": dynamic(() => import("@/components/templates/AIResearcherTemplate"), { loading }),
  "web3-scholar": dynamic(() => import("@/components/templates/Web3ScholarTemplate"), { loading }),
  "mobile-first": dynamic(() => import("@/components/templates/MobileFirstTemplate"), { loading }),
  "devops-pipeline": dynamic(() => import("@/components/templates/DevOpsPipelineTemplate"), { loading }),
  "system-admin": dynamic(() => import("@/components/templates/SystemAdminTemplate"), { loading }),
  "frontend-play": dynamic(() => import("@/components/templates/FrontendPlayTemplate"), { loading }),

  // PHASE 3 BATCH 2: PROFESSIONAL
  "corporate-starter": dynamic(() => import("@/components/templates/CorporateStarterTemplate"), { loading }),
  "agency-starter": dynamic(() => import("@/components/templates/AgencyPrepTemplate"), { loading }),
  "freelance-junior": dynamic(() => import("@/components/templates/FreelanceJuniorTemplate"), { loading }),
  "the-intern": dynamic(() => import("@/components/templates/TheInternTemplate"), { loading }),
  "first-job": dynamic(() => import("@/components/templates/FirstJobTemplate"), { loading }),
  "resume-plus": dynamic(() => import("@/components/templates/ResumePlusTemplate"), { loading }),
  "timeline-flow": dynamic(() => import("@/components/templates/TimelineFlowTemplate"), { loading }),
  "the-portfolio": dynamic(() => import("@/components/templates/ThePortfolioTemplate"), { loading }),
  "the-pitch": dynamic(() => import("@/components/templates/ThePitchTemplate"), { loading }),
  "cv-builder": dynamic(() => import("@/components/templates/CVBuilderTemplate"), { loading }),

  // PREMIUM PRO TIER (51-60)
  "awwwards-scroll": dynamic(() => import("@/components/templates/AwwwardsScrollTemplate"), { loading }),
  "glass-void": dynamic(() => import("@/components/templates/GlassVoidTemplate"), { loading }),
  "apple-keynote": dynamic(() => import("@/components/templates/AppleKeynoteTemplate"), { loading }),
  "brutal-elegance": dynamic(() => import("@/components/templates/BrutalEleganceTemplate"), { loading }),
  "liquid-metal": dynamic(() => import("@/components/templates/LiquidMetalTemplate"), { loading }),
  "cyber-spatial": dynamic(() => import("@/components/templates/CyberSpatialTemplate"), { loading }),
  "swiss-architect": dynamic(() => import("@/components/templates/SwissArchitectTemplate"), { loading }),
  "dynamic-gradient": dynamic(() => import("@/components/templates/DynamicGradientTemplate"), { loading }),
  "magnetic-flow": dynamic(() => import("@/components/templates/MagneticFlowTemplate"), { loading }),
  "scrolly-teller": dynamic(() => import("@/components/templates/ScrollyTellerTemplate"), { loading }),
};


interface PreviewPageProps {
  params: Promise<{
    templateId: string;
  }>;
}

export default function PreviewPage({ params }: PreviewPageProps) {

  const resolvedParams = use(params);
  const templateId = resolvedParams.templateId;
  const normalizedTemplateId = normalizeTemplateId(templateId);
  const router = useRouter();

  const [isVisible, setIsVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [previewUser, setPreviewUser] = useState(mockUser);
  // Fetch user plan from the DB via server action
  const [userPlan, setUserPlan] = useState<string>("LOADING");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // ── PAYWALL CHECKS ──────────────────────────────────────────────
  // Look up whether this specific template is premium
  const templateConfig = PORTFOLIO_TEMPLATES.find((t) => t.id === normalizedTemplateId);
  const isPremiumTemplate = templateConfig?.isPremium ?? false;
  const isPro = userPlan === "PRO" || userPlan === "DEVELOPER";
  const isLocked = isPremiumTemplate && !isPro && userPlan !== "LOADING";
  // ────────────────────────────────────────────────────────────────

  // Fetch the user's plan from DB on mount
  useEffect(() => {
    getUserAccount().then((user) => {
      setUserPlan(user?.plan || "FREE");
    });
  }, []);

  const handleDeployTheme = async () => {
    if (!userPlan || userPlan === "FREE") {
      router.push("/sign-up");
      return;
    }

    setIsDeploying(true);
    const result = await updateUserTheme(normalizedTemplateId);

    if (result.success) {
      router.push("/builder");
    } else {
      router.push("/pricing?error=unauthorized");
    }

    setIsDeploying(false);
  };

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * mockUsers.length);
    setPreviewUser(getMockUserByIndex(randomIndex));
  }, [templateId]);

  useEffect(() => {
    const handleActivity = () => {
      setIsVisible(true);

      if (timerRef.current) clearTimeout(timerRef.current);

      if (!isHovering) {
        timerRef.current = setTimeout(() => {
          setIsVisible(false);
        }, 500);
      }
    };

    window.addEventListener("mousemove", handleActivity);
    window.addEventListener("scroll", handleActivity);
    window.addEventListener("keydown", handleActivity);
    window.addEventListener("click", handleActivity);

    handleActivity();

    return () => {
      window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("scroll", handleActivity);
      window.removeEventListener("keydown", handleActivity);
      window.removeEventListener("click", handleActivity);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isHovering]);

  const TemplateComponent =
    TEMPLATE_REGISTRY[normalizedTemplateId as keyof typeof TEMPLATE_REGISTRY];

  if (!TemplateComponent) {
    notFound();
  }

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#0A0A0A]">

      {/* FLOATING ISLAND — top-right */}
      <div
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setIsVisible(true);
        }}
        className={`fixed top-[12vh] right-[5vw] z-[100] flex items-center gap-3 p-2 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-gray-200/70 dark:border-zinc-700/70 rounded-full shadow-xl transition-all duration-700 ease-in-out ${isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 -translate-y-8 scale-95 pointer-events-none"
          }`}
      >
        {/* Back to Gallery */}
        <Link
          href="/templates"
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700/80 dark:text-gray-300/80 bg-white/30 dark:bg-zinc-800/30 rounded-full hover:opacity-100 hover:bg-white dark:hover:bg-zinc-800 hover:scale-105 hover:shadow-md transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Gallery
        </Link>

        {/* ── HINT BULB — reassuring tooltip for new users ── */}
        <div className="relative group/hint flex items-center">
          <button
            type="button"
            aria-label="Preview tip"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-amber-400/20 dark:bg-amber-400/10 border border-amber-400/30 text-amber-500 hover:bg-amber-400/30 hover:scale-110 hover:shadow-md hover:shadow-amber-400/20 transition-all duration-200 cursor-default"
          >
            <Lightbulb className="w-4 h-4 fill-amber-400/40" />
          </button>

          {/* Tooltip — appears below the bulb on hover */}
          <div className="pointer-events-none absolute top-[calc(100%+12px)] right-0 w-72 opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 transition-all duration-300 z-50">
            {/* Arrow */}
            <div className="absolute -top-1.5 right-3.5 w-3 h-3 bg-zinc-900 dark:bg-zinc-800 border-l border-t border-zinc-700/60 rotate-45" />
            <div className="bg-zinc-900 dark:bg-zinc-800 border border-zinc-700/60 rounded-2xl p-4 shadow-2xl">
              <p className="text-[11px] font-black text-amber-400 uppercase tracking-widest mb-1.5">💡 Don&apos;t stress the empty fields</p>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Only what you&apos;ve <span className="text-white font-semibold">saved, filled in, and shared</span> will appear in your live portfolio. Unfamiliar sections? Leave them blank — they simply won&apos;t render. Your portfolio only shows what you actually have.
              </p>
            </div>
          </div>
        </div>

        {/* Hide divider + button until plan is loaded — prevents flash */}
        {userPlan !== "LOADING" && (
          <>
            <div className="w-px h-6 bg-gray-300/70 dark:bg-zinc-600/70" />

            {/* ── DEPLOY BUTTON — locked for free users on premium templates ── */}
            {isLocked ? (
              // LOCKED: Gold "Upgrade to Unlock" → /pricing
              <Link
                href="/pricing"
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-black text-sm font-black rounded-full hover:from-amber-400 hover:to-yellow-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-200 cursor-pointer uppercase tracking-wide"
              >
                <Lock className="w-4 h-4" /> Upgrade to Unlock
              </Link>
            ) : (
              // UNLOCKED: Normal violet "Deploy this Theme" button
              <button
                type="button"
                onClick={handleDeployTheme}
                disabled={isDeploying}
                className="flex items-center gap-2 px-6 py-2.5 bg-violet-600 text-white text-sm font-bold rounded-full hover:bg-violet-500 hover:scale-105 hover:shadow-lg hover:shadow-violet-600/40 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
              >
                <CheckCircle2 className="w-4 h-4" /> {isDeploying ? "Deploying..." : "Deploy this Theme"}
              </button>
            )}
          </>
        )}
      </div>

      <div className="pt-0">
        <TemplateComponent data={previewUser} />
      </div>

    </div>
  );
}

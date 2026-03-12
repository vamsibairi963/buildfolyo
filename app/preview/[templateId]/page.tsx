"use client";

import { use, useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getMockUserByIndex, mockUser, mockUsers } from "@/lib/dummy-data";
import { updateUserTheme } from "@/lib/actions/user.actions";
import { normalizeTemplateId } from "@/lib/config/templates";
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
  "cyberpunk": dynamic(() => import("@/components/templates/Cyberpunk"), { loading }), // Added alias for easier URL access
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
  const { isLoaded, isSignedIn } = useUser();

  const [isVisible, setIsVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [previewUser, setPreviewUser] = useState(mockUser);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleDeployTheme = async () => {
    if (!isLoaded || !isSignedIn) {
      router.push("/sign-up");
      return;
    }

    setIsDeploying(true);
    const result = await updateUserTheme(normalizedTemplateId);

    if (result.success) {
      router.push("/builder");
    } else {
      router.push("/sign-up");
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

      {/* THE SMART DYNAMIC ISLAND (+X, +Y Quadrant, Larger Size) */}
      <div
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setIsVisible(true);
        }}
        // 👇 FIX: Positioned at top-[15vh] right-[10vw], increased gap and padding (p-3)
        className={`fixed top-[15vh] right-[10vw] z-[100] flex items-center gap-2 p-1.5 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md border border-gray-200/60 dark:border-zinc-800/60 rounded-full shadow-md transition-all duration-700 ease-in-out ${isVisible
          ? "opacity-100 translate-y-0 scale-100"
          // 👇 FIX: Floats UPWARDS (-translate-y-8) when hiding
          : "opacity-0 -translate-y-8 scale-95 pointer-events-none"
          }`}
      >

        <Link
          href="/templates"
          // 👇 FIX: Increased text-base, larger px-6 py-3 padding
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700/80 dark:text-gray-300/80 bg-white/20 dark:bg-zinc-900/20 rounded-full opacity-55 hover:opacity-100 hover:bg-white/85 dark:hover:bg-zinc-800/85 hover:scale-105 transition-all duration-200 cursor-pointer"
        >
          {/* 👇 FIX: Larger w-5 h-5 Icon */}
          <ArrowLeft className="w-3 h-3" /> Back to Gallery
        </Link>

        {/* 👇 FIX: Taller divider line (h-8) */}
        <div className="w-px h-4 bg-gray-300/60 dark:bg-zinc-700/60"></div>

        <button
          type="button"
          onClick={handleDeployTheme}
          disabled={isDeploying}
          // 👇 FIX: Increased text-base, larger px-8 py-3 padding
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-violet-600/50 text-white/85 text-xs font-semibold rounded-full opacity-55 hover:opacity-100 hover:bg-violet-600/90 hover:scale-105 transition-all duration-200 shadow-sm shadow-violet-600/20 cursor-pointer disabled:cursor-not-allowed"
        >
          {/* 👇 FIX: Larger w-5 h-5 Icon */}
          <CheckCircle2 className="w-3 h-3" /> {isDeploying ? "Deploying..." : "Deploy this Theme"}
        </button>
      </div>

      <div className="pt-0">
        <TemplateComponent data={previewUser} />
      </div>

    </div>
  );
}

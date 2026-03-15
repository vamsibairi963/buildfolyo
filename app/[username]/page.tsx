import { getPortfolioByUsername } from "@/lib/actions/user.actions";
import Link from "next/link";
import dynamic from "next/dynamic";
import { headers } from "next/headers";
// You already correctly imported this!
import PortfolioTracker from "@/components/PortfolioTracker";
import { normalizeTemplateId } from "@/lib/config/templates";

// LAZY LOAD YOUR TEMPLATES
const ModernTemplate = dynamic(() => import("@/components/templates/ModernTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const CyberpunkTemplate = dynamic(() => import("@/components/templates/CyberpunkTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const BentoTemplate = dynamic(() => import("@/components/templates/BentoTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const TerminalTemplate = dynamic(() => import("@/components/templates/TerminalTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const SaaSTemplate = dynamic(() => import("@/components/templates/SaaSTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const StudentTemplate = dynamic(() => import("@/components/templates/StudentPremiumTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const AeroGlassTemplate = dynamic(() => import("@/components/templates/AeroGlassTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const MonochromeSupremeTemplate = dynamic(() => import("@/components/templates/MonochromeSupremeTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const DesignerCanvasTemplate = dynamic(() => import("@/components/templates/DesignerCanvasTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const Cyberpunk = dynamic(() => import("@/components/templates/Cyberpunk"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const AvantGardeTemplate = dynamic(() => import("@/components/templates/AvantGardeTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const NeoBrutalistTemplate = dynamic(() => import("@/components/templates/NeoBrutalistTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const DesktopOSTemplate = dynamic(() => import("@/components/templates/DesktopOSTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const RetroOSTemplate = dynamic(() => import("@/components/templates/RetroOSTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const VisionOSTemplate = dynamic(() => import("@/components/templates/VisionOSTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const DocSiteTemplate = dynamic(() => import("@/components/templates/DocSiteTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const BentoOsTemplate = dynamic(() => import("@/components/templates/BentoOSTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const TilingOSTemplate = dynamic(() => import("@/components/templates/TilingOSTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const MinimalistProTemplate = dynamic(() => import("@/components/templates/MinimalistProTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const VsCodeTemplate = dynamic(() => import("@/components/templates/VSCodeTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const AIAssistantTemplate = dynamic(() => import("@/components/templates/AIAssistantTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const NotionTemplate = dynamic(() => import("@/components/templates/NotionTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const ReceiptTemplate = dynamic(() => import("@/components/templates/ReceiptTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const BlueprintTemplate = dynamic(() => import("@/components/templates/BlueprintTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const MusicPlayerTemplate = dynamic(() => import("@/components/templates/MusicPlayerTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const DevConsoleTemplate = dynamic(() => import("@/components/templates/DevConsoleTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const DailyDeveloperTemplate = dynamic(() => import("@/components/templates/DailyDeveloperTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const HeroSelectTemplate = dynamic(() => import("@/components/templates/HeroSelectTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const ExecutiveSheetTemplate = dynamic(() => import("@/components/templates/ExecutiveSheetTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const Bento3DTemplate = dynamic(() => import("@/components/templates/Bento3DTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const GlitchTemplate = dynamic(() => import("@/components/templates/GlitchTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const EditorialTemplate = dynamic(() => import("@/components/templates/EditorialTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const PolaroidTemplate = dynamic(() => import("@/components/templates/PolaroidTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const TerminalFluxTemplate = dynamic(() => import("@/components/templates/TerminalFluxTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const HexagonHiveTemplate = dynamic(() => import("@/components/templates/HexagonHiveTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const OrbitTemplate = dynamic(() => import("@/components/templates/OrbitTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const SkewDivideTemplate = dynamic(() => import("@/components/templates/SkewDivideTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const BauhausTemplate = dynamic(() => import("@/components/templates/BauhausTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const VerticalTraceTemplate = dynamic(() => import("@/components/templates/VerticalTraceTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});

// BATCH 1: STUDENT TEMPLATES
const StudentHackathonTemplate = dynamic(() => import("@/components/templates/StudentHackathonTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const StudentBootcampTemplate = dynamic(() => import("@/components/templates/StudentBootcampTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const StudentResearchTemplate = dynamic(() => import("@/components/templates/StudentResearchTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const StudentCreativeTemplate = dynamic(() => import("@/components/templates/StudentCreativeTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});
const StudentDeveloperTemplate = dynamic(() => import("@/components/templates/StudentDeveloperTemplate"), {
  loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div>
});

// BATCH 2: ACADEMIC & CLEAN
const ScholarBaseTemplate = dynamic(() => import("@/components/templates/ScholarBaseTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });
const CampusCleanTemplate = dynamic(() => import("@/components/templates/CampusCleanTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });
const GradFlowTemplate = dynamic(() => import("@/components/templates/GradFlowTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });
const ThesisThemeTemplate = dynamic(() => import("@/components/templates/ThesisThemeTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });
const AlumniSimpleTemplate = dynamic(() => import("@/components/templates/AlumniSimpleTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });

// BATCH 3: ACADEMIC & CLEAN
const UniStandardTemplate = dynamic(() => import("@/components/templates/UniStandardTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });
const CollegeGridTemplate = dynamic(() => import("@/components/templates/CollegeGridTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });
const FreshmanBaseTemplate = dynamic(() => import("@/components/templates/FreshmanBaseTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });
const SeniorCapstoneTemplate = dynamic(() => import("@/components/templates/SeniorCapstoneTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });
const DegreeCanvasTemplate = dynamic(() => import("@/components/templates/DegreeCanvasTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading Architecture...</div> });

// PHASE 2 BATCH 1: DEVELOPER / HACKER
const TerminalStudentTemplate = dynamic(() => import("@/components/templates/TerminalStudentTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-green-500 animate-pulse font-medium">Loading...</div> });
const IDEDarkModeTemplate = dynamic(() => import("@/components/templates/IDEDarkModeTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-blue-400 animate-pulse font-medium">Loading...</div> });
const CodeBlockTemplate = dynamic(() => import("@/components/templates/CodeBlockTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const SyntaxHighlighterTemplate = dynamic(() => import("@/components/templates/SyntaxHighlighterTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-blue-400 animate-pulse font-medium">Loading...</div> });
const CommitLogTemplate = dynamic(() => import("@/components/templates/CommitLogTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const BranchFlowTemplate = dynamic(() => import("@/components/templates/BranchFlowTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const PullRequestTemplate = dynamic(() => import("@/components/templates/PullRequestTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const LocalhostPortTemplate = dynamic(() => import("@/components/templates/LocalhostPortTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const BugHunterTemplate = dynamic(() => import("@/components/templates/BugHunterTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-red-500 animate-pulse font-medium">Loading...</div> });
const UbuntuDesktopTemplate = dynamic(() => import("@/components/templates/UbuntuDesktopTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-orange-500 animate-pulse font-medium">Loading...</div> });

// PHASE 2 BATCH 2: MODERN UI & SAAS
const BentoStudentTemplate = dynamic(() => import("@/components/templates/BentoStudentTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const GlassCampusTemplate = dynamic(() => import("@/components/templates/GlassCampusTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const NeobrutalistGradTemplate = dynamic(() => import("@/components/templates/NeobrutalistGradTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const PastelCodeTemplate = dynamic(() => import("@/components/templates/PastelCodeTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-purple-500 animate-pulse font-medium">Loading...</div> });
const BoldResumeTemplate = dynamic(() => import("@/components/templates/BoldResumeTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const GridIronTemplate = dynamic(() => import("@/components/templates/GridIronTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const AppleEsqueTemplate = dynamic(() => import("@/components/templates/AppleEsqueTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-blue-400 animate-pulse font-medium">Loading...</div> });
const LinearCloneTemplate = dynamic(() => import("@/components/templates/LinearCloneTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-purple-400 animate-pulse font-medium">Loading...</div> });
const NotionStudentTemplate = dynamic(() => import("@/components/templates/NotionStudentTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });

// PHASE 3 BATCH 1: TECH-STACK SPECIFIC
const DataGridTemplate = dynamic(() => import("@/components/templates/DataGridTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-orange-500 animate-pulse font-medium">Loading...</div> });
const BackendSlateTemplate = dynamic(() => import("@/components/templates/BackendSlateTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-slate-400 animate-pulse font-medium">Loading...</div> });
const CloudNativeTemplate = dynamic(() => import("@/components/templates/CloudNativeTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-yellow-500 animate-pulse font-medium">Loading...</div> });
const GameDevTemplate = dynamic(() => import("@/components/templates/GameDevTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-green-400 animate-pulse font-medium">Loading...</div> });
const AIResearcherTemplate = dynamic(() => import("@/components/templates/AIResearcherTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-blue-500 animate-pulse font-medium">Loading...</div> });
const Web3ScholarTemplate = dynamic(() => import("@/components/templates/Web3ScholarTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-cyan-400 animate-pulse font-medium">Loading...</div> });
const MobileFirstTemplate = dynamic(() => import("@/components/templates/MobileFirstTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const DevOpsPipelineTemplate = dynamic(() => import("@/components/templates/DevOpsPipelineTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-green-500 animate-pulse font-medium">Loading...</div> });
const SystemAdminTemplate = dynamic(() => import("@/components/templates/SystemAdminTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-green-400 animate-pulse font-medium">Loading...</div> });
const FrontendPlayTemplate = dynamic(() => import("@/components/templates/FrontendPlayTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });

// PHASE 3 BATCH 2: PROFESSIONAL & EXECUTIVE
const CorporateStarterTemplate = dynamic(() => import("@/components/templates/CorporateStarterTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-gray-500 animate-pulse font-medium">Loading...</div> });
const AgencyPrepTemplate = dynamic(() => import("@/components/templates/AgencyPrepTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-white animate-pulse font-medium">Loading...</div> });
const FreelanceJuniorTemplate = dynamic(() => import("@/components/templates/FreelanceJuniorTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-orange-500 animate-pulse font-medium">Loading...</div> });
const TheInternTemplate = dynamic(() => import("@/components/templates/TheInternTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-sky-500 animate-pulse font-medium">Loading...</div> });
const FirstJobTemplate = dynamic(() => import("@/components/templates/FirstJobTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-blue-500 animate-pulse font-medium">Loading...</div> });
const ResumePlusTemplate = dynamic(() => import("@/components/templates/ResumePlusTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-gray-500 animate-pulse font-medium">Loading...</div> });
const TimelineFlowTemplate = dynamic(() => import("@/components/templates/TimelineFlowTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const ThePortfolioTemplate = dynamic(() => import("@/components/templates/ThePortfolioTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-gray-500 animate-pulse font-medium">Loading...</div> });
const ThePitchTemplate = dynamic(() => import("@/components/templates/ThePitchTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-500 animate-pulse font-medium">Loading...</div> });
const CVBuilderTemplate = dynamic(() => import("@/components/templates/CVBuilderTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-gray-500 animate-pulse font-medium">Loading...</div> });

// PREMIUM PRO TIER (51-60)
const AwwwardsScrollTemplate = dynamic(() => import("@/components/templates/AwwwardsScrollTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-white animate-pulse font-medium">Loading Pro Template...</div> });
const GlassVoidTemplate = dynamic(() => import("@/components/templates/GlassVoidTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-400 animate-pulse font-medium">Loading Pro Template...</div> });
const AppleKeynoteTemplate = dynamic(() => import("@/components/templates/AppleKeynoteTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-[#0071e3] animate-pulse font-medium">Loading Pro Template...</div> });
const BrutalEleganceTemplate = dynamic(() => import("@/components/templates/BrutalEleganceTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-black animate-pulse font-medium">Loading Pro Template...</div> });
const LiquidMetalTemplate = dynamic(() => import("@/components/templates/LiquidMetalTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-gray-200 animate-pulse font-medium">Loading Pro Template...</div> });
const CyberSpatialTemplate = dynamic(() => import("@/components/templates/CyberSpatialTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-indigo-400 animate-pulse font-medium">Loading Pro Template...</div> });
const SwissArchitectTemplate = dynamic(() => import("@/components/templates/SwissArchitectTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-black animate-pulse font-medium">Loading Pro Template...</div> });
const DynamicGradientTemplate = dynamic(() => import("@/components/templates/DynamicGradientTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-purple-400 animate-pulse font-medium">Loading Pro Template...</div> });
const MagneticFlowTemplate = dynamic(() => import("@/components/templates/MagneticFlowTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-400 animate-pulse font-medium">Loading Pro Template...</div> });
const ScrollyTellerTemplate = dynamic(() => import("@/components/templates/ScrollyTellerTemplate"), { loading: () => <div className="flex h-full items-center justify-center p-8 text-violet-400 animate-pulse font-medium">Loading Pro Template...</div> });

// THE COMPONENT DICTIONARY
const TEMPLATE_REGISTRY: Record<string, any> = {
  "default": ModernTemplate,
  "dark": CyberpunkTemplate,
  "bento": BentoTemplate,
  "terminal": TerminalTemplate,
  "saas": SaaSTemplate,
  "student": StudentTemplate,
  "developer-premium": StudentTemplate,
  "aeroglass": AeroGlassTemplate,
  "monochrome": MonochromeSupremeTemplate,
  "canvas": DesignerCanvasTemplate,
  "designer": DesignerCanvasTemplate,
  "designer-canvas": DesignerCanvasTemplate,
  "cyberpunk": Cyberpunk, // Added alias for easier URL access
  "neobrutalism": NeoBrutalistTemplate,
  "avantgarde": AvantGardeTemplate,
  "neo": NeoBrutalistTemplate,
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

  // BATCH 2
  "scholar-base": ScholarBaseTemplate,
  "campus-clean": CampusCleanTemplate,
  "grad-flow": GradFlowTemplate,
  "thesis-theme": ThesisThemeTemplate,
  "alumni-simple": AlumniSimpleTemplate,

  // BATCH 3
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



export default async function LivePortfolioPage({ params }: { params: Promise<{ username: string }> }) {
  // Grab the username from the URL
  const resolvedParams = await params;
  const username = resolvedParams.username;

  // Ask MongoDB for the user's data
  const portfolioData = await getPortfolioByUsername(username);

  // If no user exists, show the 404 page
  if (!portfolioData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-zinc-950 text-center p-6">
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">404</h1>
        <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">Portfolio Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
          The developer <strong>"{username}"</strong> hasn't published their portfolio yet, or the link is incorrect.
        </p>
        <Link href="/" className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl transition-all shadow-lg shadow-violet-500/30 hover:scale-105">
          Build your own Folyo
        </Link>
      </div>
    );
  }

  // 👇 THE PAYWALL: Subdomain Lockdown 👇
  const headersList = await headers();
  const hostname = headersList.get("host") || "";
  
  const rootDomains = [
    "localhost:3000",
    "buildfolyo.com",
    "www.buildfolyo.com",
    "buildfolyo.in",
    "www.buildfolyo.in",
    "buildfolyo.com.vercel.app",
    "buildbuildfolyo.com.vercel.app"
  ];

  const isSubdomain = !rootDomains.includes(hostname);

  if (isSubdomain && !portfolioData.isPro) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-zinc-950 text-center p-6">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
          <span className="text-red-500 text-2xl font-black">!</span>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight">Domain Inactive</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md text-lg">
          This custom domain is parked. The developer <strong>"{username}"</strong> needs to upgrade to a Pro or Developer plan to activate custom subdomain hosting.
        </p>
        <Link href="/" className="px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-black font-bold rounded-xl transition-all hover:scale-105">
          Learn about BuildFolyo Plans
        </Link>
      </div>
    );
  }
  // 👆 End Paywall 👆

  // 👇 THE MAGIC: Now correctly reads the 'theme' field from your database! 👇
  const themeId = normalizeTemplateId(portfolioData.theme || "default");
  const SelectedTemplate = TEMPLATE_REGISTRY[themeId] || TEMPLATE_REGISTRY["default"];

  // Render the exact template they chose!
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      {/* 👇 HERE IS THE FIX: This invisibly pings PostHog with the permanent ID! 👇 */}
      <PortfolioTracker ownerId={portfolioData.clerkId} />

      <SelectedTemplate data={portfolioData} />
    </div>
  );
}

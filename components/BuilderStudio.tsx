"use client";

import type { PortfolioData, Experience, Education, Project } from "@/types/portfolio";
import { savePortfolio, getPortfolio } from "@/lib/actions/user.actions";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  User, Code, Code2, FolderGit2, Globe, Save, Plus, Trash2,
  Github, ExternalLink, ArrowLeft, ArrowRight, X, GripVertical,
  Wand2, LayoutTemplate, Briefcase, GraduationCap, MoreHorizontal
} from "lucide-react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import dynamic from "next/dynamic";
import RippleButton from "@/components/magicui/ripple-button";
import { normalizeTemplateId } from "@/lib/config/templates";

// --- ALL 60+ DYNAMIC IMPORTS ---
const ModernTemplate = dynamic(() => import("@/components/templates/ModernTemplate"), { loading: () => <LoadingState /> });
const CyberpunkTemplate = dynamic(() => import("@/components/templates/CyberpunkTemplate"), { loading: () => <LoadingState /> });
const BentoTemplate = dynamic(() => import("@/components/templates/BentoTemplate"), { loading: () => <LoadingState /> });
const TerminalTemplate = dynamic(() => import("@/components/templates/TerminalTemplate"), { loading: () => <LoadingState /> });
const SaaSTemplate = dynamic(() => import("@/components/templates/SaaSTemplate"), { loading: () => <LoadingState /> });
const StudentTemplate = dynamic(() => import("@/components/templates/StudentPremiumTemplate"), { loading: () => <LoadingState /> });
const AeroGlassTemplate = dynamic(() => import("@/components/templates/AeroGlassTemplate"), { loading: () => <LoadingState /> });
const MonochromeSupremeTemplate = dynamic(() => import("@/components/templates/MonochromeSupremeTemplate"), { loading: () => <LoadingState /> });
const DesignerCanvasTemplate = dynamic(() => import("@/components/templates/DesignerCanvasTemplate"), { loading: () => <LoadingState /> });
const Cyberpunk = dynamic(() => import("@/components/templates/Cyberpunk"), { loading: () => <LoadingState /> }); 
const NeoBrutalistTemplate = dynamic(() => import("@/components/templates/NeoBrutalistTemplate"), { loading: () => <LoadingState /> });
const AvantGardeTemplate = dynamic(() => import("@/components/templates/AvantGardeTemplate"), { loading: () => <LoadingState /> });
const DesktopOSTemplate = dynamic(() => import("@/components/templates/DesktopOSTemplate"), { loading: () => <LoadingState /> });
const RetroOSTemplate = dynamic(() => import("@/components/templates/RetroOSTemplate"), { loading: () => <LoadingState /> });
const VisionOSTemplate = dynamic(() => import("@/components/templates/VisionOSTemplate"), { loading: () => <LoadingState /> });
const DocSiteTemplate = dynamic(() => import("@/components/templates/DocSiteTemplate"), { loading: () => <LoadingState /> });
const BentoOsTemplate = dynamic(() => import("@/components/templates/BentoOSTemplate"), { loading: () => <LoadingState /> });
const TilingOSTemplate = dynamic(() => import("@/components/templates/TilingOSTemplate"), { loading: () => <LoadingState /> });
const MinimalistProTemplate = dynamic(() => import("@/components/templates/MinimalistProTemplate"), { loading: () => <LoadingState /> });
const VsCodeTemplate = dynamic(() => import("@/components/templates/VSCodeTemplate"), { loading: () => <LoadingState /> });
const AIAssistantTemplate = dynamic(() => import("@/components/templates/AIAssistantTemplate"), { loading: () => <LoadingState /> });
const NotionTemplate = dynamic(() => import("@/components/templates/NotionTemplate"), { loading: () => <LoadingState /> });
const ReceiptTemplate = dynamic(() => import("@/components/templates/ReceiptTemplate"), { loading: () => <LoadingState /> });
const BlueprintTemplate = dynamic(() => import("@/components/templates/BlueprintTemplate"), { loading: () => <LoadingState /> });
const MusicPlayerTemplate = dynamic(() => import("@/components/templates/MusicPlayerTemplate"), { loading: () => <LoadingState /> });
const DevConsoleTemplate = dynamic(() => import("@/components/templates/DevConsoleTemplate"), { loading: () => <LoadingState /> });
const DailyDeveloperTemplate = dynamic(() => import("@/components/templates/DailyDeveloperTemplate"), { loading: () => <LoadingState /> });
const HeroSelectTemplate = dynamic(() => import("@/components/templates/HeroSelectTemplate"), { loading: () => <LoadingState /> });
const ExecutiveSheetTemplate = dynamic(() => import("@/components/templates/ExecutiveSheetTemplate"), { loading: () => <LoadingState /> });
const Bento3DTemplate = dynamic(() => import("@/components/templates/Bento3DTemplate"), { loading: () => <LoadingState /> });
const GlitchTemplate = dynamic(() => import("@/components/templates/GlitchTemplate"), { loading: () => <LoadingState /> });
const EditorialTemplate = dynamic(() => import("@/components/templates/EditorialTemplate"), { loading: () => <LoadingState /> });
const PolaroidTemplate = dynamic(() => import("@/components/templates/PolaroidTemplate"), { loading: () => <LoadingState /> });
const TerminalFluxTemplate = dynamic(() => import("@/components/templates/TerminalFluxTemplate"), { loading: () => <LoadingState /> });
const HexagonHiveTemplate = dynamic(() => import("@/components/templates/HexagonHiveTemplate"), { loading: () => <LoadingState /> });
const OrbitTemplate = dynamic(() => import("@/components/templates/OrbitTemplate"), { loading: () => <LoadingState /> });
const SkewDivideTemplate = dynamic(() => import("@/components/templates/SkewDivideTemplate"), { loading: () => <LoadingState /> });
const BauhausTemplate = dynamic(() => import("@/components/templates/BauhausTemplate"), { loading: () => <LoadingState /> });
const VerticalTraceTemplate = dynamic(() => import("@/components/templates/VerticalTraceTemplate"), { loading: () => <LoadingState /> });

// BATCH 1: STUDENT TEMPLATES
const StudentHackathonTemplate = dynamic(() => import("@/components/templates/StudentHackathonTemplate"), { loading: () => <LoadingState /> });
const StudentBootcampTemplate = dynamic(() => import("@/components/templates/StudentBootcampTemplate"), { loading: () => <LoadingState /> });
const StudentResearchTemplate = dynamic(() => import("@/components/templates/StudentResearchTemplate"), { loading: () => <LoadingState /> });
const StudentCreativeTemplate = dynamic(() => import("@/components/templates/StudentCreativeTemplate"), { loading: () => <LoadingState /> });
const StudentDeveloperTemplate = dynamic(() => import("@/components/templates/StudentDeveloperTemplate"), { loading: () => <LoadingState /> });

// BATCH 2: ACADEMIC & CLEAN
const ScholarBaseTemplate = dynamic(() => import("@/components/templates/ScholarBaseTemplate"), { loading: () => <LoadingState /> });
const CampusCleanTemplate = dynamic(() => import("@/components/templates/CampusCleanTemplate"), { loading: () => <LoadingState /> });
const GradFlowTemplate = dynamic(() => import("@/components/templates/GradFlowTemplate"), { loading: () => <LoadingState /> });
const ThesisThemeTemplate = dynamic(() => import("@/components/templates/ThesisThemeTemplate"), { loading: () => <LoadingState /> });
const AlumniSimpleTemplate = dynamic(() => import("@/components/templates/AlumniSimpleTemplate"), { loading: () => <LoadingState /> });

// BATCH 3: ACADEMIC & CLEAN
const UniStandardTemplate = dynamic(() => import("@/components/templates/UniStandardTemplate"), { loading: () => <LoadingState /> });
const CollegeGridTemplate = dynamic(() => import("@/components/templates/CollegeGridTemplate"), { loading: () => <LoadingState /> });
const FreshmanBaseTemplate = dynamic(() => import("@/components/templates/FreshmanBaseTemplate"), { loading: () => <LoadingState /> });
const SeniorCapstoneTemplate = dynamic(() => import("@/components/templates/SeniorCapstoneTemplate"), { loading: () => <LoadingState /> });
const DegreeCanvasTemplate = dynamic(() => import("@/components/templates/DegreeCanvasTemplate"), { loading: () => <LoadingState /> });

// PHASE 2 BATCH 1: DEVELOPER / HACKER
const TerminalStudentTemplate = dynamic(() => import("@/components/templates/TerminalStudentTemplate"), { loading: () => <LoadingState /> });
const IDEDarkModeTemplate = dynamic(() => import("@/components/templates/IDEDarkModeTemplate"), { loading: () => <LoadingState /> });
const CodeBlockTemplate = dynamic(() => import("@/components/templates/CodeBlockTemplate"), { loading: () => <LoadingState /> });
const SyntaxHighlighterTemplate = dynamic(() => import("@/components/templates/SyntaxHighlighterTemplate"), { loading: () => <LoadingState /> });
const CommitLogTemplate = dynamic(() => import("@/components/templates/CommitLogTemplate"), { loading: () => <LoadingState /> });
const BranchFlowTemplate = dynamic(() => import("@/components/templates/BranchFlowTemplate"), { loading: () => <LoadingState /> });
const PullRequestTemplate = dynamic(() => import("@/components/templates/PullRequestTemplate"), { loading: () => <LoadingState /> });
const LocalhostPortTemplate = dynamic(() => import("@/components/templates/LocalhostPortTemplate"), { loading: () => <LoadingState /> });
const BugHunterTemplate = dynamic(() => import("@/components/templates/BugHunterTemplate"), { loading: () => <LoadingState /> });
const UbuntuDesktopTemplate = dynamic(() => import("@/components/templates/UbuntuDesktopTemplate"), { loading: () => <LoadingState /> });

// PHASE 2 BATCH 2: MODERN UI & SAAS
const BentoStudentTemplate = dynamic(() => import("@/components/templates/BentoStudentTemplate"), { loading: () => <LoadingState /> });
const GlassCampusTemplate = dynamic(() => import("@/components/templates/GlassCampusTemplate"), { loading: () => <LoadingState /> });
const NeobrutalistGradTemplate = dynamic(() => import("@/components/templates/NeobrutalistGradTemplate"), { loading: () => <LoadingState /> });
const PastelCodeTemplate = dynamic(() => import("@/components/templates/PastelCodeTemplate"), { loading: () => <LoadingState /> });
const BoldResumeTemplate = dynamic(() => import("@/components/templates/BoldResumeTemplate"), { loading: () => <LoadingState /> });
const GridIronTemplate = dynamic(() => import("@/components/templates/GridIronTemplate"), { loading: () => <LoadingState /> });
const AppleEsqueTemplate = dynamic(() => import("@/components/templates/AppleEsqueTemplate"), { loading: () => <LoadingState /> });
const LinearCloneTemplate = dynamic(() => import("@/components/templates/LinearCloneTemplate"), { loading: () => <LoadingState /> });
const NotionStudentTemplate = dynamic(() => import("@/components/templates/NotionStudentTemplate"), { loading: () => <LoadingState /> });

// PHASE 3 BATCH 1: TECH-STACK
const DataGridTemplate = dynamic(() => import("@/components/templates/DataGridTemplate"), { loading: () => <LoadingState /> });
const BackendSlateTemplate = dynamic(() => import("@/components/templates/BackendSlateTemplate"), { loading: () => <LoadingState /> });
const CloudNativeTemplate = dynamic(() => import("@/components/templates/CloudNativeTemplate"), { loading: () => <LoadingState /> });
const GameDevTemplate = dynamic(() => import("@/components/templates/GameDevTemplate"), { loading: () => <LoadingState /> });
const AIResearcherTemplate = dynamic(() => import("@/components/templates/AIResearcherTemplate"), { loading: () => <LoadingState /> });
const Web3ScholarTemplate = dynamic(() => import("@/components/templates/Web3ScholarTemplate"), { loading: () => <LoadingState /> });
const MobileFirstTemplate = dynamic(() => import("@/components/templates/MobileFirstTemplate"), { loading: () => <LoadingState /> });
const DevOpsPipelineTemplate = dynamic(() => import("@/components/templates/DevOpsPipelineTemplate"), { loading: () => <LoadingState /> });
const SystemAdminTemplate = dynamic(() => import("@/components/templates/SystemAdminTemplate"), { loading: () => <LoadingState /> });
const FrontendPlayTemplate = dynamic(() => import("@/components/templates/FrontendPlayTemplate"), { loading: () => <LoadingState /> });

// PHASE 3 BATCH 2: PROFESSIONAL
const CorporateStarterTemplate = dynamic(() => import("@/components/templates/CorporateStarterTemplate"), { loading: () => <LoadingState /> });
const AgencyPrepTemplate = dynamic(() => import("@/components/templates/AgencyPrepTemplate"), { loading: () => <LoadingState /> });
const FreelanceJuniorTemplate = dynamic(() => import("@/components/templates/FreelanceJuniorTemplate"), { loading: () => <LoadingState /> });
const TheInternTemplate = dynamic(() => import("@/components/templates/TheInternTemplate"), { loading: () => <LoadingState /> });
const FirstJobTemplate = dynamic(() => import("@/components/templates/FirstJobTemplate"), { loading: () => <LoadingState /> });
const ResumePlusTemplate = dynamic(() => import("@/components/templates/ResumePlusTemplate"), { loading: () => <LoadingState /> });
const TimelineFlowTemplate = dynamic(() => import("@/components/templates/TimelineFlowTemplate"), { loading: () => <LoadingState /> });
const ThePortfolioTemplate = dynamic(() => import("@/components/templates/ThePortfolioTemplate"), { loading: () => <LoadingState /> });
const ThePitchTemplate = dynamic(() => import("@/components/templates/ThePitchTemplate"), { loading: () => <LoadingState /> });
const CVBuilderTemplate = dynamic(() => import("@/components/templates/CVBuilderTemplate"), { loading: () => <LoadingState /> });

// PREMIUM PRO TIER (51-60)
const AwwwardsScrollTemplate = dynamic(() => import("@/components/templates/AwwwardsScrollTemplate"), { loading: () => <LoadingState /> });
const GlassVoidTemplate = dynamic(() => import("@/components/templates/GlassVoidTemplate"), { loading: () => <LoadingState /> });
const AppleKeynoteTemplate = dynamic(() => import("@/components/templates/AppleKeynoteTemplate"), { loading: () => <LoadingState /> });
const BrutalEleganceTemplate = dynamic(() => import("@/components/templates/BrutalEleganceTemplate"), { loading: () => <LoadingState /> });
const LiquidMetalTemplate = dynamic(() => import("@/components/templates/LiquidMetalTemplate"), { loading: () => <LoadingState /> });
const CyberSpatialTemplate = dynamic(() => import("@/components/templates/CyberSpatialTemplate"), { loading: () => <LoadingState /> });
const SwissArchitectTemplate = dynamic(() => import("@/components/templates/SwissArchitectTemplate"), { loading: () => <LoadingState /> });
const DynamicGradientTemplate = dynamic(() => import("@/components/templates/DynamicGradientTemplate"), { loading: () => <LoadingState /> });
const MagneticFlowTemplate = dynamic(() => import("@/components/templates/MagneticFlowTemplate"), { loading: () => <LoadingState /> });
const ScrollyTellerTemplate = dynamic(() => import("@/components/templates/ScrollyTellerTemplate"), { loading: () => <LoadingState /> });

const LoadingState = () => (
  <div className="flex h-full items-center justify-center p-8 text-violet-400 animate-pulse font-bold text-lg">
    <Wand2 className="w-6 h-6 mr-3 animate-spin" /> Rendering Architecture...
  </div>
);

const TEMPLATE_REGISTRY: Record<string, React.ComponentType<{ data: PortfolioData }>> = {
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
  "cyberpunk": Cyberpunk, 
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
  "bento-student": BentoStudentTemplate,
  "glass-campus": GlassCampusTemplate,
  "neobrutalist-grad": NeobrutalistGradTemplate,
  "pastel-code": PastelCodeTemplate,
  "bold-resume": BoldResumeTemplate,
  "grid-iron": GridIronTemplate,
  "apple-esque": AppleEsqueTemplate,
  "linear-clone": LinearCloneTemplate,
  "notion-student": NotionStudentTemplate,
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

// ─── Wizard Tab Order ────────────────────────────────────────────────────────
const TAB_ORDER = ["personal", "skills", "projects", "socials", "more"];
const TAB_LABELS: Record<string, string> = {
  personal: "Profile",
  skills:   "Stack",
  projects: "Work",
  socials:  "Links",
  more:     "More",
};

const hasValue = (value: unknown) => typeof value === "string" && value.trim().length > 0;

const normalizeExperience = (experience: Experience[] = []) =>
  (experience || [])
    .map((item) => ({
      company: item?.company || "",
      role: item?.role || "",
      duration: item?.duration || "",
      location: item?.location || "",
      description: item?.description || "",
    }))
    .filter(
      (item) =>
        hasValue(item.company) ||
        hasValue(item.role) ||
        hasValue(item.duration) ||
        hasValue(item.location) ||
        hasValue(item.description)
    );

const normalizeEducation = (education: Education[] = []) =>
  (education || [])
    .map((item) => ({
      school: item?.school || "",
      degree: item?.degree || "",
      duration: item?.duration || "",
      location: item?.location || "",
    }))
    .filter(
      (item) =>
        hasValue(item.school) ||
        hasValue(item.degree) ||
        hasValue(item.duration) ||
        hasValue(item.location)
    );

const normalizePortfolioPayload = (data: PortfolioData) => ({
  ...data,
  experience: normalizeExperience(data?.experience),
  education: normalizeEducation(data?.education),
});

type EditorData = Omit<PortfolioData, "projects"> & { projects: (Project & { id: string })[] };

const INITIAL_DATA: EditorData = {
  name: "Mukesh lala",
  role: "Software Engineer",
  location: "",
  bio: "I build things for the web.",
  email: "alexfyp@example.com",
  theme: "default",
  socials: { github: "", linkedin: "", twitter: "", leetcode: "", resume: "" },
  skills: ["React", "Next.js", "TypeScript"],
  projects: [],
  experience: [],
  education: [],
};

export default function BuilderStudio() {
  const sidebarScrollRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("personal");
  const [activeMoreTab, setActiveMoreTab] = useState("education"); 
  
  const [userData, setUserData] = useState(INITIAL_DATA);
  const [skillInput, setSkillInput] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [savedSnapshot, setSavedSnapshot] = useState(
    JSON.stringify(normalizePortfolioPayload(INITIAL_DATA))
  );

  useEffect(() => {
    const loadData = async () => {
      try {
        const dbPortfolio = await getPortfolio();
        if (dbPortfolio) {
          const projectsWithIds = dbPortfolio.projects?.map((p: Project, i: number) => ({
            ...p, id: p.id || `proj-${Date.now()}-${i}`
          })) || [];
          const normalizedSocials = {
            github: dbPortfolio.socials?.github || "",
            linkedin: dbPortfolio.socials?.linkedin || "",
            twitter: dbPortfolio.socials?.twitter || "",
            leetcode: dbPortfolio.socials?.leetcode || "",
            resume: dbPortfolio.socials?.resume || dbPortfolio.resumeUrl || "",
          };
          const nextData = {
            ...INITIAL_DATA,
            ...dbPortfolio,
            socials: normalizedSocials,
            projects: projectsWithIds,
            experience: dbPortfolio.experience || [],
            education: dbPortfolio.education || [],
          };
          setUserData(nextData);
          setSavedSnapshot(JSON.stringify(normalizePortfolioPayload(nextData)));
        } else {
          setSavedSnapshot(JSON.stringify(normalizePortfolioPayload(INITIAL_DATA)));
        }
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const addSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && skillInput.trim() !== "") {
      e.preventDefault();
      setUserData((prev) => {
        if (prev.skills.includes(skillInput.trim())) return prev;
        return { ...prev, skills: [...prev.skills, skillInput.trim()] };
      });
      setSkillInput("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setUserData((prev) => ({ ...prev, skills: prev.skills.filter((skill) => skill !== skillToRemove) }));
  };

  // ✅ Instant Preview: Uses functional setState to always read LATEST state
  const addProject = () => {
    setUserData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: `proj-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, title: "New Project", desc: "Project description...", tech: ["React", "Next.js"], link: "", github: "" }
      ]
    }));
  };

  const updateProject = (index: number, field: string, value: string) => {
    setUserData((prev) => {
      const newProjects = prev.projects.map((p, i) => {
        if (i !== index) return p;
        if (field === "tech") return { ...p, [field]: value.split(",").map((t: string) => t.trim()) };
        return { ...p, [field]: value };
      });
      return { ...prev, projects: newProjects };
    });
  };

  const removeProject = (index: number) => {
    setUserData((prev) => ({ ...prev, projects: prev.projects.filter((_, i) => i !== index) }));
  };

  // ✅ Instant Preview: Functional setState prevents stale closures
  const addExperience = () => {
    setUserData((prev) => ({
      ...prev,
      experience: [
        ...(prev.experience || []),
        { id: `exp-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, company: "New Company", role: "Your Role", duration: "2024 - Present", location: "City, Country", description: "Describe your responsibilities and achievements..." },
      ],
    }));
  };

  const updateExperience = (index: number, field: string, value: string) => {
    setUserData((prev) => {
      const newExperience = (prev.experience || []).map((item, i: number) =>
        i === index ? { ...item, [field]: value } : item
      );
      return { ...prev, experience: newExperience };
    });
  };

  const removeExperience = (index: number) => {
    setUserData((prev) => ({
      ...prev,
      experience: (prev.experience || []).filter((_, i: number) => i !== index),
    }));
  };

  // ✅ Instant Preview: Functional setState prevents stale closures
  const addEducation = () => {
    setUserData((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        { id: `edu-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, school: "University Name", degree: "Field of Study", duration: "2020 - 2024", location: "City, Country" },
      ],
    }));
  };

  const updateEducation = (index: number, field: string, value: string) => {
    setUserData((prev) => {
      const newEducation = (prev.education || []).map((item, i: number) =>
        i === index ? { ...item, [field]: value } : item
      );
      return { ...prev, education: newEducation };
    });
  };

  const removeEducation = (index: number) => {
    setUserData((prev) => ({
      ...prev,
      education: (prev.education || []).filter((_, i: number) => i !== index),
    }));
  };

  // ─── Wizard Navigation ──────────────────────────────────────────────────
  const handleNext = () => {
    const idx = TAB_ORDER.indexOf(activeTab);
    if (idx < TAB_ORDER.length - 1) {
      setActiveTab(TAB_ORDER[idx + 1]);
      sidebarScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    const idx = TAB_ORDER.indexOf(activeTab);
    if (idx > 0) {
      setActiveTab(TAB_ORDER[idx - 1]);
      sidebarScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleDragEnd = (result: import("@hello-pangea/dnd").DropResult) => {
    const { destination } = result;
    if (!destination) return;
    setUserData((prev) => {
      const items = Array.from(prev.projects);
      const [reorderedItem] = items.splice(result.source.index, 1);
      items.splice(destination.index, 0, reorderedItem);
      return { ...prev, projects: items };
    });
  };

  const handleSave = async () => {
    const normalizedPayload = normalizePortfolioPayload(userData);
    setIsSaving(true);
    try {
      const result = await savePortfolio(normalizedPayload);
      if (result.success) {
        setSavedSnapshot(JSON.stringify(normalizedPayload));
        toast.custom(
          (t) => (
            <div
              className={`${
                t.visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-8 scale-95"
              } transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-2xl overflow-hidden w-[360px] pointer-events-auto mt-4 ring-1 ring-white/5`}
            >
              <div className="flex items-start gap-4 p-5 pb-4">
                <div className="bg-green-500/10 text-green-400 rounded-full p-2 flex-shrink-0 mt-0.5 border border-green-500/20">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="font-semibold text-white tracking-tight text-[15px]">Saved Successfully</h3>
                  <p className="text-[#888888] text-sm leading-relaxed">Your architecture is now live and updated.</p>
                </div>
              </div>
              
              <div className="flex border-t border-white/5 bg-[#050505]">
                <button 
                  onClick={() => toast.dismiss(t.id)}
                  className="flex-1 py-3 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  OK
                </button>
                <div className="w-[1px] bg-white/5" />
                <Link 
                  href="/dashboard"
                  onClick={() => toast.dismiss(t.id)}
                  className="flex-1 py-3 text-sm font-semibold text-violet-400 hover:text-violet-300 hover:bg-white/5 transition-colors text-center cursor-pointer"
                >
                  Dashboard
                </Link>
              </div>
            </div>
          ),
          { duration: Infinity, position: "top-center" }
        );
      } else toast.error("Deployment Failed: " + result.error, { position: "top-center" });
    } catch {
      toast.error("System Error!", { position: "top-center" });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#050505] text-violet-400 font-black animate-pulse text-2xl tracking-widest">
        INITIALIZING STUDIO...
      </div>
    );
  }

  // 👇 This ensures that the preview pane directly reflects whatever is typed in the state!
  const previewData = userData;
  const currentSnapshot = JSON.stringify(normalizePortfolioPayload(userData));
  const hasUnsavedChanges = currentSnapshot !== savedSnapshot;
  const usernameSlug = (userData?.username || "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  const livePreviewHref = usernameSlug ? `/${usernameSlug}` : "";

  return (
    <div className="flex h-screen bg-[#050505] overflow-hidden font-sans selection:bg-violet-500/30">

      {/* ============================================== */}
      {/* LEFT SIDE: DESIGN STUDIO PANEL                 */}
      {/* ============================================== */}
      <div className="w-full md:w-[35%] min-w-[400px] flex flex-col border-r border-white/5 bg-[#0A0A0A] z-10 shadow-2xl flex-shrink-0 relative">

        <div className="p-6 border-b border-white/5 flex flex-col gap-6 bg-[#0A0A0A]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wand2 className="w-6 h-6 text-violet-400" />
              <h1 className="font-black text-2xl text-white tracking-tight">Editor</h1>
            </div>

            <RippleButton
              onClick={handleSave}
              disabled={isSaving}
              rippleColor="rgba(255, 255, 255, 0.4)"
              className={`px-8 py-2.5 text-sm text-white rounded-full font-black transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-105 active:scale-95 cursor-pointer ${isSaving ? 'bg-violet-500/50 cursor-not-allowed' : 'bg-violet-600'}`}
            >
              <Save className={`w-5 h-5 ${isSaving ? 'animate-pulse' : ''}`} />
              {isSaving ? "Deploying..." : "Save & Deploy"}
            </RippleButton>
          </div>

          <div className="flex gap-4">
            <Link href="/dashboard" className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white rounded-xl text-sm font-bold transition-all border border-white/5 cursor-pointer hover:scale-[1.02] active:scale-95">
              <ArrowLeft className="w-4 h-4" /> Dashboard
            </Link>
            <Link href="/templates" className="flex-1 flex items-center justify-center gap-2 py-3 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 hover:text-white rounded-xl text-sm font-bold transition-all border border-violet-500/20 cursor-pointer hover:scale-[1.02] active:scale-95">
              <LayoutTemplate className="w-4 h-4" /> Change Template
            </Link>
          </div>
        </div>

        {/* --- MAIN TABS --- */}
        {/* 👇 FIX 2: Added overflow-x-auto hide-scrollbar here to handle smaller screens cleanly without breaking layout */}
        <div className="px-6 py-4 border-b border-white/5 flex flex-col gap-3">
          <div className="flex p-1.5 bg-white/5 rounded-2xl relative overflow-x-auto hide-scrollbar">
            <TabButton active={activeTab} id="personal" icon={<User size={16} />} label="Profile" onClick={setActiveTab} />
            <TabButton active={activeTab} id="skills" icon={<Code size={16} />} label="Stack" onClick={setActiveTab} />
            <TabButton active={activeTab} id="projects" icon={<FolderGit2 size={16} />} label="Work" onClick={setActiveTab} />
            <TabButton active={activeTab} id="socials" icon={<Globe size={16} />} label="Links" onClick={setActiveTab} />
            <TabButton active={activeTab} id="more" icon={<MoreHorizontal size={16} />} label="More" onClick={setActiveTab} />
          </div>

          {/* --- THE SUB-MENU --- */}
          <AnimatePresence>
            {activeTab === "more" && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: "auto" }} 
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-wrap gap-2 px-1 overflow-hidden"
              >
                <button 
                  onClick={() => setActiveMoreTab("education")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${activeMoreTab === "education" ? "bg-white/15 border border-white/20 text-white shadow-sm" : "bg-transparent border border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5"}`}
                >
                  <GraduationCap size={14} className={activeMoreTab === "education" ? "text-violet-400" : ""} /> Education
                </button>
                <button 
                  onClick={() => setActiveMoreTab("experience")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${activeMoreTab === "experience" ? "bg-white/15 border border-white/20 text-white shadow-sm" : "bg-transparent border border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5"}`}
                >
                  <Briefcase size={14} className={activeMoreTab === "experience" ? "text-violet-400" : ""} /> Experience
                </button>
                {/* <button disabled className="px-4 py-2 bg-black/30 border border-white/5 text-gray-600 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-not-allowed">
                  <Plus size={14} /> Custom Module
                </button> */}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* --- MAIN SCROLLABLE CONTENT AREA --- */}
        <div ref={sidebarScrollRef} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar relative">

          {activeTab === "personal" && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <InputField label="Full Name" name="name" value={userData.name} onChange={handleInputChange} placeholder="e.g. John Doe" />
              <InputField label="Job Title" name="role" value={userData.role} onChange={handleInputChange} placeholder="e.g. Senior Architect" />
              <InputField label="Location" name="location" value={userData.location || ""} onChange={handleInputChange} placeholder="e.g. San Francisco, CA" />
              <TextAreaField label="Biography" name="bio" value={userData.bio} onChange={handleInputChange} placeholder="Tell your story..." />
              <InputField label="Contact Email" name="email" value={userData.email} onChange={handleInputChange} placeholder="hello@example.com" />
            </motion.div>
          )}

          {activeTab === "skills" && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Code className="w-5 h-5 text-violet-400" />
                <h2 className="text-sm font-black text-white uppercase tracking-widest">Technologies</h2>
              </div>
              
              <div className="relative group">
                <label className="text-[11px] font-black text-gray-300 uppercase tracking-widest mb-2 block pl-1">Add Technology</label>
                <input type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={addSkill} placeholder="Type skill & press Enter (e.g. Next.js)" className="w-full px-5 py-4 rounded-xl border border-white/10 bg-[#050505] text-white text-base focus:border-violet-400 focus:ring-1 focus:ring-violet-400/50 outline-none transition-all placeholder-gray-600 font-medium cursor-text" />
                <div className="absolute right-4 top-[42px] text-[11px] font-bold text-gray-400 bg-white/10 px-2.5 py-1.5 rounded-md">↵ Enter</div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {userData.skills.map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-white/10 border border-white/20 text-white rounded-xl text-sm font-bold flex items-center gap-3 cursor-default hover:bg-white/20 transition-colors shadow-sm">
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="text-gray-400 hover:text-red-400 transition-colors cursor-pointer"><X size={16} strokeWidth={3} /></button>
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "projects" && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <button onClick={addProject} className="w-full py-5 border-2 border-dashed border-white/20 hover:border-violet-400 rounded-2xl text-gray-300 hover:text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all group bg-white/5 hover:bg-violet-500/20 cursor-pointer hover:scale-[1.02] active:scale-[0.98]">
                <Plus size={20} className="group-hover:scale-125 transition-transform" /> Add Project
              </button>
              
              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="projects">
                  {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-6">
                      {userData.projects.map((project, index) => (
                        <Draggable key={project.id} draggableId={project.id} index={index}>
                          {(provided) => (
                            <div ref={provided.innerRef} {...provided.draggableProps} className="p-6 rounded-2xl border border-white/10 bg-[#111111] space-y-5 relative group">
                              <div {...provided.dragHandleProps} className="absolute top-4 left-4 text-gray-500 hover:text-white cursor-grab active:cursor-grabbing p-1">
                                <GripVertical size={20} />
                              </div>
                              <button onClick={() => removeProject(index)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 p-2 bg-white/5 hover:bg-red-500/10 rounded-full transition-colors z-10 cursor-pointer" title="Delete Project">
                                <Trash2 size={16} />
                              </button>
                              
                              <div className="pt-6">
                                <InputField label="Project Title" value={project.title} onChange={(e) => updateProject(index, "title", e.target.value)} placeholder="e.g. E-Commerce Platform" />
                              </div>
                              <TextAreaField label="Description" value={project.desc} onChange={(e) => updateProject(index, "desc", e.target.value)} placeholder="What does this project do?" />
                              <InputField label="Tech Stack (Comma separated)" value={(project.tech || []).join(", ")} onChange={(e) => updateProject(index, "tech", e.target.value)} placeholder="React, Node.js, MongoDB" />
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InputField label="Live URL" value={project.link || ""} onChange={(e) => updateProject(index, "link", e.target.value)} placeholder="https://..." />
                                <InputField label="GitHub Repo" value={project.github || ""} onChange={(e) => updateProject(index, "github", e.target.value)} placeholder="https://github.com/..." />
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </motion.div>
          )}

          {activeTab === "socials" && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <IconInputField icon={<Github size={16} />} label="GitHub Profile" value={userData.socials.github || ""} onChange={(e) => setUserData({ ...userData, socials: { ...userData.socials, github: e.target.value } })} placeholder="https://github.com/username" />
              <IconInputField icon={<Globe size={16} />} label="LinkedIn Profile" value={userData.socials.linkedin || ""} onChange={(e) => setUserData({ ...userData, socials: { ...userData.socials, linkedin: e.target.value } })} placeholder="https://linkedin.com/in/username" />
              <IconInputField icon={<User size={16} />} label="Twitter / X Profile" value={userData.socials.twitter || ""} onChange={(e) => setUserData({ ...userData, socials: { ...userData.socials, twitter: e.target.value } })} placeholder="https://twitter.com/username" />
              <IconInputField icon={<Code2 size={16} />} label="LeetCode Profile" value={userData.socials.leetcode || ""} onChange={(e) => setUserData({ ...userData, socials: { ...userData.socials, leetcode: e.target.value } })} placeholder="https://leetcode.com/u/username" />
              <IconInputField icon={<ExternalLink size={16} />} label="Resume Link (PDF)" value={userData.socials.resume || ""} onChange={(e) => setUserData({ ...userData, socials: { ...userData.socials, resume: e.target.value } })} placeholder="https://drive.google.com/..." />
            </motion.div>
          )}

          {/* 👇 EDITORS FOR THE "MORE" TAB */}
          {activeTab === "more" && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              
              {/* Education Editor */}
              {activeMoreTab === "education" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap className="w-5 h-5 text-violet-400" />
                    <h2 className="text-sm font-black text-white uppercase tracking-widest">Education History</h2>
                  </div>

                  <button onClick={addEducation} className="w-full py-5 border-2 border-dashed border-white/20 hover:border-violet-400 rounded-2xl text-gray-300 hover:text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all group bg-white/5 hover:bg-violet-500/20 cursor-pointer hover:scale-[1.02] active:scale-[0.98]">
                    <Plus size={20} className="group-hover:scale-125 transition-transform" /> Add Education
                  </button>

                  <p className="text-xs text-gray-400">
                    New entries appear instantly in the preview. Empty fields are hidden automatically upon deployment.
                  </p>

                  {(userData.education || []).map((edu, index: number) => (
                    <div key={`edu-${index}`} className="p-6 rounded-2xl border border-white/10 bg-[#111111] space-y-5 relative">
                      <button onClick={() => removeEducation(index)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 p-2 bg-white/5 hover:bg-red-500/10 rounded-full transition-colors z-10 cursor-pointer" title="Delete Education">
                        <Trash2 size={16} />
                      </button>
                      <InputField label="School / University" value={edu.school || ""} onChange={(e) => updateEducation(index, "school", e.target.value)} placeholder="e.g. Stanford University" />
                      <InputField label="Degree" value={edu.degree || ""} onChange={(e) => updateEducation(index, "degree", e.target.value)} placeholder="e.g. B.S. in Computer Science" />
                      <InputField label="Duration" value={edu.duration || ""} onChange={(e) => updateEducation(index, "duration", e.target.value)} placeholder="e.g. 2018 - 2022" />
                      <InputField label="Location" value={edu.location || ""} onChange={(e) => updateEducation(index, "location", e.target.value)} placeholder="e.g. Boston, MA" />
                    </div>
                  ))}
                </div>
              )}

              {/* Experience Editor */}
              {activeMoreTab === "experience" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase className="w-5 h-5 text-violet-400" />
                    <h2 className="text-sm font-black text-white uppercase tracking-widest">Experience History</h2>
                  </div>

                  <button onClick={addExperience} className="w-full py-5 border-2 border-dashed border-white/20 hover:border-violet-400 rounded-2xl text-gray-300 hover:text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all group bg-white/5 hover:bg-violet-500/20 cursor-pointer hover:scale-[1.02] active:scale-[0.98]">
                    <Plus size={20} className="group-hover:scale-125 transition-transform" /> Add Experience
                  </button>

                  <p className="text-xs text-gray-400">
                    New entries appear instantly in the preview. Empty fields are hidden automatically upon deployment.
                  </p>

                  {(userData.experience || []).map((job, index: number) => (
                    <div key={`exp-${index}`} className="p-6 rounded-2xl border border-white/10 bg-[#111111] space-y-5 relative">
                      <button onClick={() => removeExperience(index)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 p-2 bg-white/5 hover:bg-red-500/10 rounded-full transition-colors z-10 cursor-pointer" title="Delete Experience">
                        <Trash2 size={16} />
                      </button>
                      <InputField label="Company" value={job.company || ""} onChange={(e) => updateExperience(index, "company", e.target.value)} placeholder="e.g. Acme Inc." />
                      <InputField label="Role" value={job.role || ""} onChange={(e) => updateExperience(index, "role", e.target.value)} placeholder="e.g. Senior Software Engineer" />
                      <InputField label="Duration" value={job.duration || ""} onChange={(e) => updateExperience(index, "duration", e.target.value)} placeholder="e.g. 2022 - Present" />
                      <InputField label="Location" value={job.location || ""} onChange={(e) => updateExperience(index, "location", e.target.value)} placeholder="e.g. Remote, US" />
                      <TextAreaField label="Description (Optional)" value={job.description || ""} onChange={(e) => updateExperience(index, "description", e.target.value)} placeholder="What did you work on?" />
                    </div>
                  ))}
                </div>
              )}

            </motion.div>
          )}

        </div>

        {/* ─── Wizard Navigation Footer ─────────────────────────────────── */}
        {(() => {
          const idx = TAB_ORDER.indexOf(activeTab);
          const isFirst = idx === 0;
          const isLast  = idx === TAB_ORDER.length - 1;
          const prevLabel = !isFirst ? TAB_LABELS[TAB_ORDER[idx - 1]] : "";
          return (
            <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between gap-3 bg-[#0A0A0A] shrink-0">
              {/* Back */}
              {!isFirst ? (
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {prevLabel}
                </button>
              ) : (
                <div /> /* spacer keeps Next right-aligned on step 1 */
              )}

              {/* Next */}
              {!isLast && (
                <button
                  onClick={handleNext}
                  className="relative flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold transition-all duration-300 z-10 cursor-pointer rounded-xl overflow-hidden text-white bg-white/10 border border-white/10 shadow-md hover:bg-white/15"
                >
                  <span className="shrink-0">Next</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}

              {/* On the last step, show a subtle "You're all set" hint */}
              {isLast && (
                <span className="text-xs text-zinc-600 font-medium select-none">
                  All sections filled ✦
                </span>
              )}
            </div>
          );
        })()}
      </div>

      {/* ============================================== */}
      {/* RIGHT SIDE: LIVE PREVIEW                       */}
      {/* ============================================== */}
      <div className="flex-1 bg-[#050505] p-4 lg:p-10 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "36px 36px" }}></div>

        <div className="w-full h-full max-w-[1400px] bg-[#0A0A0A] rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.9)] border border-white/10 overflow-hidden relative flex flex-col z-10 transform scale-[0.98] xl:scale-100">
          <div className="h-12 bg-[#111111] border-b border-white/5 flex items-center px-5 gap-4 flex-shrink-0">
            <div className="flex gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-red-500/80 border border-red-500" />
              <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 border border-yellow-500" />
              <div className="w-3.5 h-3.5 rounded-full bg-green-500/80 border border-green-500" />
            </div>
            <div className="ml-4 flex-1 max-w-sm px-4 py-2 bg-black/60 border border-white/10 rounded-lg text-xs font-mono text-gray-400 flex items-center justify-center gap-2">
              <Lock size={12} className="text-green-400" /> buildfolyo.com/{usernameSlug || "your-username"}
            </div>
            <a
              href={livePreviewHref || "#"}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => {
                if (!livePreviewHref) e.preventDefault();
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-bold tracking-wide transition-all ${
                livePreviewHref
                  ? `text-violet-200 bg-violet-500/10 hover:bg-violet-500/20 hover:text-white ${
                      hasUnsavedChanges
                        ? "border-violet-300/60 shadow-[0_0_18px_rgba(139,92,246,0.25)]"
                        : "border-violet-400/40"
                    }`
                  : "border-white/10 text-gray-500 bg-white/5 cursor-not-allowed"
              }`}
              title={livePreviewHref ? "Open public live portfolio" : "Set a username in Dashboard to enable live link"}
            >
              <ExternalLink size={13} />
              Live Preview
            </a>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar relative bg-[#0A0A0A]">
            {(() => {
              const activeTheme = normalizeTemplateId(userData.theme || "default");
              const SelectedTemplate = TEMPLATE_REGISTRY[activeTheme as keyof typeof TEMPLATE_REGISTRY] || TEMPLATE_REGISTRY["default"];
              return <SelectedTemplate data={previewData} />;
            })()}
          </div>
        </div>
      </div>

    </div>
  );
}

// --- HELPER COMPONENTS ---

// 👇 FIX 2: Added truncate to text and flex shrinking so the "More" tab doesn't overflow!
const TabButton = ({ active, id, icon, label, onClick }: { active: string; id: string; icon: React.ReactNode; label: string; onClick: (id: string) => void }) => {
  const isActive = active === id;
  return (
    <button
      onClick={() => onClick(id)}
      className={`relative flex-1 min-w-[3rem] lg:min-w-fit flex items-center justify-center gap-2 px-2 py-3 text-sm font-bold transition-all duration-300 z-10 cursor-pointer hover:bg-white/5 rounded-xl overflow-hidden ${isActive ? "text-white" : "text-gray-400 hover:text-white"}`}
      title={label}
    >
      {isActive && (
        <motion.div layoutId="activeEditorTab" className="absolute inset-0 bg-white/10 border border-white/10 rounded-xl -z-10 shadow-md" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
      )}
      <span className="shrink-0">{icon}</span>
      <span className="hidden lg:block truncate">{label}</span>
    </button>
  );
};

const InputField = ({ label, ...props }: React.ComponentProps<"input"> & { label: string; }) => (
  <div className="group">
    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block pl-1 group-focus-within:text-violet-400 transition-colors cursor-pointer">{label}</label>
    <input {...props} className="w-full px-5 py-3.5 rounded-xl border border-white/10 bg-[#050505] text-white text-base font-semibold focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 outline-none transition-all placeholder-gray-700 cursor-text shadow-inner" />
  </div>
);

const TextAreaField = ({ label, ...props }: React.ComponentProps<"textarea"> & { label: string; }) => (
  <div className="group">
    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block pl-1 group-focus-within:text-violet-400 transition-colors cursor-pointer">{label}</label>
    <textarea {...props} rows={4} className="w-full px-5 py-3.5 rounded-xl border border-white/10 bg-[#050505] text-white text-base font-semibold focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 outline-none transition-all placeholder-gray-700 resize-none cursor-text shadow-inner" />
  </div>
);

const IconInputField = ({ label, icon, ...props }: React.ComponentProps<"input"> & { label: string; icon: React.ReactNode; }) => (
  <div className="group">
    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block pl-1 group-focus-within:text-violet-400 transition-colors cursor-pointer">{label}</label>
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-violet-400 transition-colors pointer-events-none">{icon}</div>
      <input {...props} className="w-full pl-12 pr-5 py-3.5 rounded-xl border border-white/10 bg-[#050505] text-white text-base font-semibold focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 outline-none transition-all placeholder-gray-700 cursor-text shadow-inner" />
    </div>
  </div>
);

const Lock = ({ size, className }: { size: number, className: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);

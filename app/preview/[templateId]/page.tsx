"use client";

import { use, useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getMockUserByIndex, mockUser, mockUsers } from "@/lib/dummy-data";
import { updateUserTheme } from "@/lib/actions/user.actions";

// ==========================================
// 1. THE LAZY LOAD REGISTRY
// ==========================================
const TEMPLATE_REGISTRY = {
  "default": dynamic(() => import("@/components/templates/ModernTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "dark": dynamic(() => import("@/components/templates/CyberpunkTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "bento": dynamic(() => import("@/components/templates/BentoTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "terminal": dynamic(() => import("@/components/templates/TerminalTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "saas": dynamic(() => import("@/components/templates/SaaSTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "student": dynamic(() => import("@/components/templates/StudentPremiumTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "DeveloperPremium": dynamic(() => import("@/components/templates/StudentPremiumTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "aeroglass": dynamic(() => import("@/components/templates/AeroGlassTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "monochrome": dynamic(() => import("@/components/templates/MonochromeSupremeTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "studio-supreme": dynamic(() => import("@/components/templates/MonochromeSupremeTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "canvas": dynamic(() => import("@/components/templates/DesignerCanvasTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "designer": dynamic(() => import("@/components/templates/DesignerCanvasTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "designer-canvas": dynamic(() => import("@/components/templates/DesignerCanvasTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "cyberpunk": dynamic(() => import("@/components/templates/Cyberpunk"), { 
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }), // Added alias for easier URL access
  "avantgarde": dynamic(() => import("@/components/templates/AvantGardeTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "neobrutalism": dynamic(() => import("@/components/templates/NeoBrutalistTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "neo": dynamic(() => import("@/components/templates/NeoBrutalistTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "desktop": dynamic(() => import("@/components/templates/DesktopOSTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "retro": dynamic(() => import("@/components/templates/RetroOSTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "retro-os": dynamic(() => import("@/components/templates/RetroOSTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "vision": dynamic(() => import("@/components/templates/VisionOSTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "vision-os": dynamic(() => import("@/components/templates/VisionOSTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "docsite": dynamic(() => import("@/components/templates/DocSiteTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "bento-os": dynamic(() => import("@/components/templates/BentoOSTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "tiling-os": dynamic(() => import("@/components/templates/TilingOSTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),
  "minimalist-pro": dynamic(() => import("@/components/templates/MinimalistProTemplate"), {
    loading: () => <div className="min-h-screen flex items-center justify-center text-violet-600 animate-pulse font-bold">Initializing Architecture...</div>
  }),

};

  
interface PreviewPageProps {
  params: Promise<{
    templateId: string;
  }>;
}

export default function PreviewPage({ params }: PreviewPageProps) {
  
  const resolvedParams = use(params);
  const templateId = resolvedParams.templateId;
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
    const result = await updateUserTheme(templateId);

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

  const TemplateComponent = TEMPLATE_REGISTRY[templateId as keyof typeof TEMPLATE_REGISTRY];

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
        className={`fixed top-[15vh] right-[10vw] z-[100] flex items-center gap-2 p-1.5 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md border border-gray-200/60 dark:border-zinc-800/60 rounded-full shadow-md transition-all duration-700 ease-in-out ${
          isVisible 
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

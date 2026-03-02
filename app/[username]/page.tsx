import { getPortfolioByUsername } from "@/lib/actions/user.actions";
import Link from "next/link";
import dynamic from "next/dynamic";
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



// THE COMPONENT DICTIONARY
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
  "bauhaus": BauhausTemplate,
  "bauhaus-shape": BauhausTemplate,
  "vertical-trace": VerticalTraceTemplate,


};

export default async function LivePortfolioPage({ params }: { params: Promise<{ username: string }> }) {
  // Grab the username from the URL
  const resolvedParams = await params;
  const username = resolvedParams.username;

  // Ask MongoDB for the user's data
  const portfolioData = await getPortfolioByUsername(username);
  // console.log("🕵️‍♂️ MONGODB DATA:", portfolioData);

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
          Build your own DevDeck
        </Link>
      </div>
    );
  }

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

export interface TemplateConfig {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  themeColor: string;
  tags: string[];
  isPremium: boolean;
  thumbnail: string; // 👈 Added this new property!
}

export const PORTFOLIO_TEMPLATES: TemplateConfig[] = [
  {
    id: "default",
    name: "Minimalist Developer",
    category: "Minimalastic",
    shortDescription: "A clean, text-focused layout. Let your code speak.",
    detailedDescription: "The Minimalist is designed to remove all distractions. It features a stunning, crisp typography scale and a massive amount of whitespace. It is strictly optimized for performance and readability, making it the absolute best choice for MERN stack and Next.js engineers who want a lightning-fast, highly professional online presence.",
    themeColor: "bg-gray-100 dark:bg-zinc-800 text-gray-900",
    tags: ["Fast", "Next.js Optimized", "Clean", "Professional"],
    isPremium: false,
    thumbnail: "/templates/default-preview.webp", // Placeholder for when you screenshot this one
  },
  {
    id: "dark",
    name: "Cyberpunk Hacker",
    category: "Cyber Pookie",
    shortDescription: "Neon accents, glassmorphism, and terminal vibes.",
    detailedDescription: "Step into the grid. This template uses a dark, high-contrast aesthetic with cyan and purple neon glows. It features a sticky glassmorphic navbar and monospace typography. It is an absolute favorite for developers building robust systems or aspiring DevOps engineers who want to showcase their infrastructure skills with a hacker aesthetic.",
    themeColor: "bg-zinc-950 border-zinc-800 text-cyan-400",
    tags: ["Dark Mode", "Neon", "Monospace", "Glassmorphism"],
    isPremium: false,
    thumbnail: "/templates/cyberpunk.webp", // Placeholder
  },
  {
    id: "bento",
    name: "Bento Grid",
    category: "Professional",
    shortDescription: "Trendy, glassmorphic grid layout inspired by Apple.",
    detailedDescription: "The Bento Box layout organizes your professional life into neat, beautifully rounded glassmorphic containers. It is highly visual, fully responsive, and immediately establishes you as a developer who understands modern UI/UX trends.",
    themeColor: "bg-gray-100 dark:bg-zinc-900 border-gray-200 text-violet-600",
    tags: ["Grid", "Glassmorphism", "Trendy", "UI/UX"],
    isPremium: false,
    thumbnail: "/templates/bento-grid.webp", // Placeholder
  },
  {
    id: "terminal",
    name: "True Terminal",
    category: "Cyber Pookie",
    shortDescription: "Pure command-line aesthetic for hardcore backend devs.",
    detailedDescription: "No visual noise. Just pure, unadulterated code. The True Terminal mimics a secure Linux environment with glowing green monospace text on a pitch-black background. Perfect for DevOps, Python, and Java engineers who live in the CLI.",
    themeColor: "bg-black border-green-900 text-green-500",
    tags: ["CLI", "Hacker", "Monospace", "Minimal"],
    isPremium: true,
    thumbnail: "/templates/terminal-preview.webp", // Placeholder
  },

  {
    id: "saas",
    name: "SaaS Founder",
    category: "UI/UX",
    shortDescription: "Premium startup landing page aesthetic.",
    detailedDescription: "Look like a million-dollar company. This template features massive glowing gradient text, sleek dark mode aesthetics, and polished product cards. Ideal for developers launching their own products or doing high-end freelance work.",
    themeColor: "bg-[#0A0A0A] border-white/10 text-fuchsia-400",
    tags: ["Premium", "Dark Mode", "Gradients", "Business"],
    isPremium: true,
    thumbnail: "/templates/modern-3d.webp", // Placeholder
  },
  {
    id: "DeveloperPremium",
    name: "Developer Premium",
    category: "Developer",
    shortDescription: "A vibrant, modern theme for developers.",
    detailedDescription:
      "A vibrant and modern theme designed to help developers showcase their projects and skills in a compelling way.",
    themeColor: "bg-blue-100 dark:bg-blue-900 border-blue-200 text-blue-800",
    tags: ["Developer", "Modern", "Vibrant", "Projects"],
    isPremium: true,
    thumbnail: "/templates/developer-preview.webp", // 👈 Here is your developer template image!
  },

  {
    id: "aeroglass",
    name: "Aero Glass Pro",
    category: "UI/UX", // Matches a category I see in your screenshot
    shortDescription: "High-end glassmorphism and ambient glows.",
    detailedDescription: "A premium architecture inspired by top-tier tech startups like Vercel and Stripe. Features deep space backgrounds, floating ambient orbs, and ultra-heavy frosted glass effects.",
    themeColor: "bg-[#020202] border-indigo-500/30 text-indigo-400",
    tags: ["Premium", "Dark Mode", "Glassmorphism", "Startup"],
    isPremium: true,
    thumbnail: "/templates/aeroglass.webp", // Add a placeholder image here later
  },
  {
    id: "studio-supreme",
    name: "Studio Supreme",
    category: "Creative", // Matches a category I see in your screenshot
    shortDescription: "Pure brutalism and massive typography.",
    detailedDescription: "Heavily inspired by high-end design agencies and editorial magazines. No blur, no gradients. Just massive typography, sharp 1px borders, and pure high contrast.",
    themeColor: "bg-black border-white/20 text-white",
    tags: ["Premium", "Brutalism", "Monochrome", "Agency"],
    isPremium: true,
    thumbnail: "/templates/studio-supreme.webp", // Add a placeholder image here later
  },
  {
    id: "canvas",
    name: "Designer Canvas",
    category: "Creative", // Matches a category I see in your screenshot
    shortDescription: "Pure brutalism and massive typography.",
    detailedDescription: "Heavily inspired by high-end design agencies and editorial magazines. No blur, no gradients. Just massive typography, sharp 1px borders, and pure high contrast.",
    themeColor: "bg-black border-white/20 text-white",
    tags: ["Premium", "Brutalism", "Monochrome", "Agency"],
    isPremium: true,
    thumbnail: "/templates/designer-canvas.webp", // Add a placeholder image here later
  },
  {
    id: "cyberpunk",
    name: "Terminal Cyberpunk",
    category: "Developer",
    shortDescription: "A hardcore terminal aesthetic for engineers.",
    detailedDescription: "Designed for Web3 developers and system admins. Features a 3D perspective grid, strict monospace typography, and neon command-line interfaces.",
    themeColor: "bg-[#020202] border-lime-500 text-lime-400",
    tags: ["Terminal", "Hacker", "Web3", "Monospace"],
    isPremium: true,
    thumbnail: "/templates/cyberpunk-preview.webp",
  },
  // In lib/config/templates.ts
  {
  id: "avantgarde",
  name: "Avant-Garde Portfolio",
  category: "Creative",
  shortDescription: "A physical, gallery-style architecture.",
  detailedDescription: "Features scroll-linked kinetic typography, sticky stacking project cards, and a warm editorial color palette. Perfect for designers and creative developers.",
  themeColor: "bg-[#EBE9E0] border-[#FF4500] text-[#111111]",
  tags: ["Premium", "Typography", "Sticky Scroll", "Agency"],
  isPremium: true,
  thumbnail: "/templates/avantgarde-preview.webp",
  },
  {
  id: "neobrutalism",
  name: "Neo-Brutalist",
  category: "Creative",
  shortDescription: "Loud, chunky, and mechanically satisfying.",
  detailedDescription: "The absolute trendiest design style right now. Inspired by Gumroad and Figma, featuring harsh colors, thick black borders, and mechanical press hover states. Perfect for Indie Hackers.",
  themeColor: "bg-[#FFE800] border-black text-black",
  tags: ["Trendy", "Gumroad", "Playful", "High Contrast"],
  isPremium: true,
  thumbnail: "/templates/neobrutal-preview.webp",
   },
  {
  id: "desktop",
  name: "OS Workspace",
  category: "UI/UX",
  shortDescription: "A fully simulated desktop operating system.",
  detailedDescription: "Turn your portfolio into a computer desktop. Complete with a top menu bar, bouncy application dock, dynamic wallpaper, and Finder-style project windows. Insanely popular for front-end engineers.",
  themeColor: "bg-indigo-500 border-white/20 text-white",
  tags: ["macOS", "Interactive", "Terminal", "Desktop"],
  isPremium: true,
  thumbnail: "/templates/desktop-preview.webp", // Placeholder
  },
  {
    id: "retro-os",
    name: "Win95 Emulator",
    category: "Developer",
    shortDescription: "Nostalgic Web3 hacker desktop.",
    detailedDescription: "Combines a modern dock with classic Windows 95 beveled windows, teal backgrounds, and MS-DOS terminal styling. Perfect for indie hackers.",
    themeColor: "bg-[#008080] border-[#c0c0c0] text-black",
    tags: ["Retro", "Web3", "Windows", "Interactive"],
    isPremium: true,
    thumbnail: "/templates/retro-preview.webp",
  },
  {
    id: "vision-os",
    name: "Spatial Glass",
    category: "UI/UX",
    shortDescription: "Ultra-minimalist Apple Vision Pro aesthetic.",
    detailedDescription: "Immersive spatial computing design featuring massive frosted glass panels floating on a dark, glowing void.",
    themeColor: "bg-black border-white/10 text-white",
    tags: ["Spatial", "Glassmorphism", "Minimal", "Future"],
    isPremium: true,
    thumbnail: "/templates/vision-preview.webp",
  },
  {
  id: "docsite",
  name: "GitBook Docs",
  category: "Developer",
  shortDescription: "Your portfolio, structured like official documentation.",
  detailedDescription: "The ultimate flex for serious engineers. Mimics the clean, readable aesthetic of official developer documentation (like Next.js or Stripe). Features a file-tree sidebar, code blocks, and markdown styling.",
  themeColor: "bg-white dark:bg-[#0A0A0A] border-gray-200 text-gray-900",
  tags: ["Documentation", "Minimal", "Markdown", "Clean"],
  isPremium: true,
  thumbnail: "/templates/docs-preview.webp", // Placeholder
  },
  {
    id: "tiling-os",
    name: "Tiling WM (Linux)",
    category: "Developer",
    shortDescription: "A hardcore tiling window manager aesthetic.",
    detailedDescription: "Designed for systems engineers and Arch Linux enthusiasts. No dragging, just a mathematically perfect CSS grid with neon 2px borders, Neofetch styling, and Vim-inspired project trees.",
    themeColor: "bg-[#282a36] border-[#bd93f9] text-[#f8f8f2]",
    tags: ["Linux", "Hacker", "Monospace", "Grid"],
    isPremium: true,
    thumbnail: "/templates/tiling-preview.webp",
  },
  {
    id: "bento-os",
    name: "Bento Widget OS",
    category: "UI/UX",
    shortDescription: "Tablet-style glassmorphic widgets.",
    detailedDescription: "A massive departure from traditional windows. This template displays your portfolio as a grid of beautiful, soft, glassmorphic widgets (like an iPad home screen). Features a live weather block, 'Now Playing' UI, and heavily rounded corners.",
    themeColor: "bg-[#F2F2F7] border-white text-black",
    tags: ["Widgets", "iOS", "Glassmorphism", "Bento"],
    isPremium: true,
    thumbnail: "/templates/bento-preview.webp",
  },
  {
    id: "minimalist-pro",
    name: "Minimalist Pro",
    category: "Minimalastic",
    shortDescription: "A clean, text-focused layout for professionals.",
    detailedDescription: "A professional and clean template that puts your content first. It is designed for readability and a great user experience. It is perfect for developers, writers, and other professionals who want to showcase their work in a simple and elegant way.",
    themeColor: "bg-white dark:bg-[#09090B] text-gray-900",
    tags: ["Minimal", "Clean", "Professional", "Text-focused"],
    isPremium: true,
    thumbnail: "/templates/minimalist-pro-preview.webp",
  }
  


];

export const CATEGORIES = ["All", "Minimalastic", "Developer", "Creative", "Professional", "UI/UX", "Cyber Pookie" ];

export function getTemplateById(id: string): TemplateConfig | undefined {
  return PORTFOLIO_TEMPLATES.find((template) => template.id === id);
}
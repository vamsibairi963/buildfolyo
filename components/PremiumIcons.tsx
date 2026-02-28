import React from "react";

// ==========================================
// 🔮 PREMIUM GLOWING SVG ICON SET
// ==========================================

// 1. All (Glowing Grid)
export const GlowingGridIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="grid-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f8fafc" />
        <stop offset="1" stopColor="#94a3b8" />
      </linearGradient>
      <filter id="grid-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <rect x="3" y="3" width="7" height="7" rx="2" fill="url(#grid-grad)" fillOpacity="0.8" filter="url(#grid-glow)" />
    <rect x="14" y="3" width="7" height="7" rx="2" fill="url(#grid-grad)" fillOpacity="0.3" stroke="url(#grid-grad)" strokeWidth="1" />
    <rect x="3" y="14" width="7" height="7" rx="2" fill="url(#grid-grad)" fillOpacity="0.3" stroke="url(#grid-grad)" strokeWidth="1" />
    <rect x="14" y="14" width="7" height="7" rx="2" fill="url(#grid-grad)" fillOpacity="0.8" filter="url(#grid-glow)" />
  </svg>
);

// 2. Minimalistic (Glass Layers)
export const GlassLayersIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="layer-grad" x1="2" y1="6" x2="22" y2="18" gradientUnits="userSpaceOnUse">
        <stop stopColor="#e2e8f0" />
        <stop offset="1" stopColor="#64748b" />
      </linearGradient>
    </defs>
    <path d="M12 2L22 7L12 12L2 7L12 2Z" fill="url(#layer-grad)" fillOpacity="0.9" />
    <path d="M2 12L12 17L22 12" stroke="url(#layer-grad)" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 17L12 22L22 17" stroke="url(#layer-grad)" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 3. Developer (Neon Code)
export const NeonCodeIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="code-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38bdf8" />
        <stop offset="1" stopColor="#3b82f6" />
      </linearGradient>
      <filter id="code-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M7 8L3 12L7 16" stroke="url(#code-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#code-glow)" />
    <path d="M17 8L21 12L17 16" stroke="url(#code-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#code-glow)" />
    <path d="M14 4L10 20" stroke="white" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

// 4. Terminal Vibe (Cyber Prompt)
export const CyberTerminalIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="term-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4ade80" />
        <stop offset="1" stopColor="#16a34a" />
      </linearGradient>
    </defs>
    <rect x="2" y="4" width="20" height="16" rx="3" fill="#050505" stroke="url(#term-grad)" strokeWidth="1.5" />
    <path d="M6 9L9 12L6 15" stroke="url(#term-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="11" y="14" width="5" height="2" fill="url(#term-grad)" className="animate-pulse" />
  </svg>
);

// 5. Backend Nerd (Glass Server)
export const GlassServerIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="server-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3b82f6" />
        <stop offset="1" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
    <rect x="3" y="4" width="18" height="4" rx="1" fill="url(#server-grad)" fillOpacity="0.9" />
    <circle cx="6" cy="6" r="1" fill="#60a5fa" className="animate-pulse" />
    <rect x="8" y="5.5" width="4" height="1" rx="0.5" fill="white" fillOpacity="0.5" />
    <rect x="3" y="10" width="18" height="4" rx="1" fill="url(#server-grad)" fillOpacity="0.6" stroke="url(#server-grad)" strokeWidth="1" />
    <circle cx="6" cy="12" r="1" fill="#34d399" /> 
    <rect x="8" y="11.5" width="4" height="1" rx="0.5" fill="white" fillOpacity="0.5" />
    <rect x="3" y="16" width="18" height="4" rx="1" fill="url(#server-grad)" fillOpacity="0.3" stroke="url(#server-grad)" strokeWidth="1" />
    <circle cx="6" cy="18" r="1" fill="#f43f5e" />
    <rect x="8" y="17.5" width="4" height="1" rx="0.5" fill="white" fillOpacity="0.5" />
    <path d="M12 8V10 M12 14V16" stroke="white" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// 6. UI/UX Baddie (Holographic Pen Tool)
export const HolographicPenIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="pen-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fb7185" />
        <stop offset="1" stopColor="#f43f5e" />
      </linearGradient>
      <filter id="pen-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M12 19C15.866 19 19 15.866 19 12C19 8.13401 15.866 5 12 5" stroke="url(#pen-grad)" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
    <path d="M14.5 3.5L20.5 9.5L11 19L5 20L6 14L14.5 3.5Z" fill="url(#pen-grad)" fillOpacity="0.4" stroke="url(#pen-grad)" strokeWidth="1.5" filter="url(#pen-glow)" />
    <circle cx="5.5" cy="19.5" r="1.5" fill="white" />
  </svg>
);

// 7. Framer 3D (Wireframe Cube)
export const WireframeCubeIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="cube-grad" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#c084fc" />
        <stop offset="1" stopColor="#9333ea" />
      </linearGradient>
      <filter id="cube-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M12 2L22 7.5L12 13L2 7.5L12 2Z" fill="url(#cube-grad)" fillOpacity="0.5" stroke="url(#cube-grad)" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M2 7.5V16.5L12 22V13L2 7.5Z" fill="url(#cube-grad)" fillOpacity="0.2" stroke="url(#cube-grad)" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M22 7.5V16.5L12 22V13L22 7.5Z" fill="url(#cube-grad)" fillOpacity="0.8" filter="url(#cube-glow)" stroke="url(#cube-grad)" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

// 8. Cyber Pookie (Glowing CPU)
export const CyberCpuIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="cpu-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a855f7" />
        <stop offset="1" stopColor="#ec4899" />
      </linearGradient>
      <filter id="cpu-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <rect x="3" y="3" width="18" height="18" rx="4" fill="url(#cpu-grad)" fillOpacity="0.2" filter="url(#cpu-glow)" />
    <rect x="5" y="5" width="14" height="14" rx="3" fill="url(#cpu-grad)" fillOpacity="0.8" stroke="white" strokeWidth="0.5" />
    <path d="M9 9H11V11H9V9Z" fill="white" />
    <path d="M13 13H15V15H13V13Z" fill="white" />
    <path d="M9 13H11V15H9V13Z" fill="white" />
    <path d="M13 9H15V11H13V9Z" fill="white" />
    <path d="M2 7H5M2 12H5M2 17H5 M19 7H22M19 12H22M19 17H22 M7 2V5M12 2V5M17 2V5 M7 19V22M12 19V22M17 19V22" stroke="url(#cpu-grad)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// ==========================================
// ✨ NEW HIGH-DISTINCTION CATEGORY ICONS
// ==========================================

// 1. All (The Multiverse - Overlapping distinct shapes)
export const GlowingAllIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="all-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366f1" /> {/* Indigo */}
        <stop offset="1" stopColor="#a855f7" /> {/* Purple */}
      </linearGradient>
      <filter id="all-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Glowing Circle */}
    <circle cx="9" cy="9" r="5" fill="url(#all-grad)" fillOpacity="0.9" filter="url(#all-glow)"/>
    {/* Glass Square */}
    <rect x="11" y="11" width="9" height="9" rx="2" fill="url(#all-grad)" fillOpacity="0.3" stroke="white" strokeWidth="0.5"/>
    {/* Floating Triangle */}
    <path d="M16 4L20 10H12L16 4Z" fill="white" fillOpacity="0.7" stroke="url(#all-grad)" strokeWidth="1"/>
  </svg>
);

// 2. Minimalistic (The Zen Diamond - Ultra clean, thin, elegant)
export const GlassMinimalIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="min-grad" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f8fafc" />
        <stop offset="1" stopColor="#94a3b8" />
      </linearGradient>
      <filter id="min-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Delicate outer orbit ring */}
    <circle cx="12" cy="12" r="9" stroke="url(#min-grad)" strokeWidth="1" strokeOpacity="0.4"/>
    {/* Center glowing diamond */}
    <path d="M12 4L18 12L12 20L6 12L12 4Z" fill="url(#min-grad)" fillOpacity="0.8" filter="url(#min-glow)" stroke="white" strokeWidth="0.5"/>
  </svg>
);

// 3. Creative (The Holographic Star - Vibrant, energetic, out-of-the-box)
export const CreativeSparkIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="create-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f59e0b" /> {/* Amber */}
        <stop offset="0.5" stopColor="#f43f5e" /> {/* Rose */}
        <stop offset="1" stopColor="#8b5cf6" /> {/* Violet */}
      </linearGradient>
      <filter id="create-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Main bursting star */}
    <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" fill="url(#create-grad)" fillOpacity="0.9" filter="url(#create-glow)"/>
    {/* Inner glass reflection */}
    <path d="M12 5C12 8.5 15.5 12 19 12C15.5 12 12 15.5 12 19C12 15.5 8.5 12 5 12C8.5 12 12 8.5 12 5Z" fill="white" fillOpacity="0.3"/>
    {/* Magic particle sparks */}
    <circle cx="19" cy="5" r="1.5" fill="url(#create-grad)" />
    <circle cx="5" cy="19" r="1" fill="white" />
  </svg>
);

// 4. Professional (The Executive Ascend - Structured, corporate growth)
export const ProfessionalEliteIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="prof-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0ea5e9" /> {/* Ocean Blue */}
        <stop offset="1" stopColor="#1e3a8a" /> {/* Deep Corporate Blue */}
      </linearGradient>
      <linearGradient id="prof-accent" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38bdf8" />
        <stop offset="1" stopColor="#0284c7" />
      </linearGradient>
      <filter id="prof-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Ascending glass pillars */}
    <rect x="3" y="14" width="5" height="6" rx="1" fill="url(#prof-grad)" fillOpacity="0.4" stroke="url(#prof-accent)" strokeWidth="0.5"/>
    <rect x="9" y="9" width="5" height="11" rx="1" fill="url(#prof-grad)" fillOpacity="0.7" stroke="url(#prof-accent)" strokeWidth="0.5"/>
    <rect x="15" y="4" width="5" height="16" rx="1" fill="url(#prof-accent)" fillOpacity="1" filter="url(#prof-glow)"/>
    {/* Glowing success trendline */}
    <path d="M5.5 14L11.5 9L17.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.9"/>
    <circle cx="17.5" cy="4" r="2" fill="white"/>
  </svg>
);
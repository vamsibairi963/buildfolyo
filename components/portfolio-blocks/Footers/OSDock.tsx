"use client";
import type { PortfolioData } from "@/types/portfolio";

import { Briefcase, Folder, GraduationCap, Mail, Terminal, User, Github, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function OSDock({ data }: { data: PortfolioData }) {
  if (!data) return null;

  // 1. STRICT EXISTENCE CHECKS
  // These check if the data exists AND if it actually has content
  const hasSkills = data.skills && data.skills.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] px-4">
      <div className="flex items-center gap-2 p-2 bg-white/10 dark:bg-[#1C1C1E]/60 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl">
        
        {/* --- CORE SYSTEM APPS --- */}
        {/* The About window is always visible as long as the user exists */}
        <DockIcon href="#about" icon={<User className="w-6 h-6 text-blue-400" />} label="About" />
        
        {/* 2. CONDITIONAL RENDERING */}
        {/* If hasSkills is false, this Terminal icon simply ceases to exist */}
        {hasSkills && (
          <DockIcon href="#skills" icon={<Terminal className="w-6 h-6 text-gray-300" />} label="Terminal" />
        )}
        
        {hasProjects && (
          <DockIcon href="#projects" icon={<Folder className="w-6 h-6 text-blue-400 fill-blue-400/20" />} label="Projects" />
        )}
        
        {hasExperience && (
          <DockIcon href="#experience" icon={<Briefcase className="w-6 h-6 text-orange-400" />} label="Experience" />
        )}
        
        {hasEducation && (
          <DockIcon href="#education" icon={<GraduationCap className="w-6 h-6 text-emerald-400" />} label="Education" />
        )}

        {/* --- DIVIDER --- */}
        <div className="w-px h-10 bg-white/20 mx-2 rounded-full"></div>

        {/* --- EXTERNAL LINKS & SOCIALS (Also strictly checked) --- */}
        {data.email && (
          <DockIcon href={`mailto:${data.email}`} icon={<Mail className="w-6 h-6 text-white" />} label="Mail" external />
        )}
        {data.socials?.github && (
          <DockIcon href={data.socials.github} icon={<Github className="w-6 h-6 text-white" />} label="GitHub" external />
        )}
        {data.socials?.linkedin && (
          <DockIcon href={data.socials.linkedin} icon={<Linkedin className="w-6 h-6 text-blue-500" />} label="LinkedIn" external />
        )}
        {data.socials?.twitter && (
          <DockIcon href={data.socials.twitter} icon={<Twitter className="w-6 h-6 text-sky-400" />} label="Twitter" external />
        )}
        {data.socials?.leetcode && (
          <DockIcon href={data.socials.leetcode} icon={<LeetCodeIcon className="w-6 h-6 text-yellow-500" />} label="LeetCode" external />
        )}
        
      </div>
    </div>
  );
}

// Helper Component for the smooth macOS-style magnification and tooltips
function DockIcon({ 
  href, 
  icon, 
  label, 
  external = false 
}: { 
  href: string, 
  icon: React.ReactNode, 
  label: string, 
  external?: boolean 
}) {
  return (
    <a 
      href={href} 
      target={external ? "_blank" : "_self"}
      rel={external ? "noreferrer" : ""}
      className="relative group p-3 bg-black/20 hover:bg-white/20 rounded-xl transition-all hover:-translate-y-3 hover:scale-110 duration-300 will-change-transform"
    >
      {icon}
      
      {/* Tooltip Label */}
      <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/80 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg border border-white/10">
        {label}
      </span>
      
      {!external && (
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-white/50 rounded-full shadow-[0_0_5px_rgba(255,255,255,0.5)]"></div>
      )}
    </a>
  );
}
"use client";
import type { PortfolioData } from "@/types/portfolio";

import { Book, Code, Terminal, User, Briefcase, FileText } from "lucide-react";

export default function DocSidebar({ data }: { data?: PortfolioData }) {
  return (
    <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 border-r border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0A0A0A] pt-4 overflow-y-auto z-40">
      
      {/* Brand */}
      <div className="px-6 mb-8 flex items-center gap-2">
         <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
           {data?.name ? data.name.charAt(0).toUpperCase() : "D"}
         </div>
         <span className="font-bold text-sm tracking-tight dark:text-white">
           {data?.name?.split(" ")[0] || "Dev"} / docs
         </span>
         <span className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-white/10 text-[10px] font-mono dark:text-gray-400">v2.0</span>
      </div>

      {/* Navigation Tree */}
      <nav className="flex-1 px-4 space-y-8">
         
         <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Getting Started</h4>
            <div className="flex flex-col gap-1">
               <NavLink href="#introduction" icon={<Book className="w-4 h-4" />} text="Introduction" active />
               <NavLink href="#architecture" icon={<Code className="w-4 h-4" />} text="Architecture (Skills)" />
            </div>
         </div>

         <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Deployments</h4>
            <div className="flex flex-col gap-1">
               <NavLink href="#projects" icon={<Briefcase className="w-4 h-4" />} text="Production Apps" />
               <NavLink href="#repositories" icon={<Terminal className="w-4 h-4" />} text="Repositories" />
            </div>
         </div>

         <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Resources</h4>
            <div className="flex flex-col gap-1">
               {data?.socials?.resume && <NavLink href={data.socials.resume} icon={<FileText className="w-4 h-4" />} text="Download Resume" external />}
               <NavLink href={`mailto:${data?.email}`} icon={<User className="w-4 h-4" />} text="Contact Author" />
            </div>
         </div>

      </nav>
    </aside>
  );
}

const NavLink = ({ href, icon, text, active, external }: { href: string; icon: React.ReactNode; text: string; active?: boolean; external?: boolean }) => (
  <a 
    href={href} 
    target={external ? "_blank" : "_self"}
    className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-sm font-medium transition-colors ${
      active 
        ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400" 
        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
    }`}
  >
    {icon} {text}
  </a>
);
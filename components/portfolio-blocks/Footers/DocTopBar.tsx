"use client";
import type { PortfolioData } from "@/types/portfolio";

import { Search, Github, Twitter, Linkedin, ChevronRight } from "lucide-react";

export default function DocTopBar({ data }: { data?: PortfolioData }) {
  return (
    <header className="fixed top-0 left-0 md:left-64 right-0 h-14 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-md border-b border-gray-200 dark:border-white/10 z-30 flex items-center justify-between px-6">
      
      {/* Breadcrumbs */}
      <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
         <span className="hover:text-gray-900 dark:hover:text-white cursor-pointer">Docs</span>
         <ChevronRight className="w-3 h-3" />
         <span className="hover:text-gray-900 dark:hover:text-white cursor-pointer">Getting Started</span>
         <ChevronRight className="w-3 h-3" />
         <span className="font-medium text-gray-900 dark:text-white">Introduction</span>
      </div>

      {/* Right Side: Search & Socials */}
      <div className="flex items-center gap-4 ml-auto">
         
         {/* Fake Search Bar */}
         <div className="hidden md:flex items-center gap-2 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full px-3 py-1.5 text-sm text-gray-500 cursor-text hover:border-blue-500 transition-colors">
            <Search className="w-3.5 h-3.5" />
            <span className="mr-8">Search documentation...</span>
            <div className="flex gap-1">
               <span className="px-1.5 py-0.5 rounded border border-gray-200 dark:border-white/20 text-[10px] font-mono">⌘</span>
               <span className="px-1.5 py-0.5 rounded border border-gray-200 dark:border-white/20 text-[10px] font-mono">K</span>
            </div>
         </div>

         {/* Social Links */}
         <div className="flex items-center gap-3 border-l border-gray-200 dark:border-white/10 pl-4">
            {data?.socials?.github && (
              <a href={data.socials.github} target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
            )}
            {data?.socials?.twitter && (
              <a href={data.socials.twitter} target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
            )}
            {data?.socials?.linkedin && (
              <a href={data.socials.linkedin} target="_blank" className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
            )}
         </div>
      </div>
    </header>
  );
}
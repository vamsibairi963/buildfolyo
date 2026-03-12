"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Files, Search, GitBranch, Monitor, Settings, X, Play, Bell, CheckCheck, ChevronRight, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function VSCodeTemplate({ data }: { data: any }) {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>("bio.ts");
  const tabsContainerRef = useRef<HTMLDivElement>(null);

  // 1. STRICT EXISTENCE CHECKS & DYNAMIC FILE GENERATION
  const availableFiles = useMemo(() => {
    if (!data) return [];
    const files = [{ name: "bio.ts", icon: "TS" }]; // Base file
    
    if (data.skills && data.skills.length > 0) {
      files.push({ name: "skills.json", icon: "{ }" });
    }
    if (data.experience && data.experience.length > 0) {
      files.push({ name: "experience.md", icon: "M↓" });
    }
    if (data.education && data.education.length > 0) {
      files.push({ name: "education.md", icon: "M↓" });
    }
    if (data.projects && data.projects.length > 0) {
      files.push({ name: "projects.tsx", icon: "⚛" });
    }
    return files;
  }, [data]);

  // 2. STATE FOR MANAGING OPEN/CLOSED TABS
  const [openTabs, setOpenTabs] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
    if (availableFiles.length > 0 && openTabs.length === 0) {
      // Auto-open all available files on initial load
      setOpenTabs(availableFiles.map(f => f.name));
    }
  }, [availableFiles]);

  if (!mounted || !data) return null;

  // 3. TAB CONTROLS
  const handleOpenFile = (fileName: string) => {
    if (!openTabs.includes(fileName)) {
      setOpenTabs(prev => [...prev, fileName]);
    }
    setActiveTab(fileName);
  };

  const handleCloseTab = (e: React.MouseEvent, fileName: string) => {
    e.stopPropagation(); // Prevent triggering the tab click event
    const newTabs = openTabs.filter(t => t !== fileName);
    setOpenTabs(newTabs);
    
    // If we closed the currently active tab, switch to the last open one
    if (activeTab === fileName) {
      setActiveTab(newTabs.length > 0 ? newTabs[newTabs.length - 1] : null);
    }
  };

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabsContainerRef.current) {
      const scrollAmount = 200; // How far to slide
      tabsContainerRef.current.scrollBy({ 
        left: direction === 'right' ? scrollAmount : -scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  // Helper for Status Bar
  const activeFileExt = activeTab ? activeTab.split('.').pop() : '';
  const fileLanguage = activeFileExt === 'ts' || activeFileExt === 'tsx' ? 'TypeScript React' : activeFileExt === 'json' ? 'JSON' : activeFileExt === 'md' ? 'Markdown' : '';

  return (
    <div className="h-screen w-full flex flex-col bg-[#1E1E1E] text-[#CCCCCC] font-mono overflow-hidden selection:bg-[#264F78]">

      {/* --- TOP TITLE BAR --- */}
      <div className="h-8 bg-[#323233] flex items-center justify-between px-4 select-none shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]"></div>
        </div>
        <div className="text-[11px] text-[#858585] font-sans text-center flex-1">
          {data?.name ? `${data.name.toLowerCase().replace(/\s+/g, '-')}-portfolio` : "portfolio"} - Visual Studio Code
        </div>
        <div className="w-12"></div> {/* Spacer for centering */}
      </div>

      {/* --- MAIN WORKSPACE --- */}
      <div className="flex flex-1 overflow-hidden">

        {/* Activity Bar (Leftmost thin bar) */}
        <div className="w-12 bg-[#333333] flex flex-col items-center py-4 gap-6 shrink-0 z-10 border-r border-[#252526]">
          <Files className="w-6 h-6 text-white cursor-pointer" strokeWidth={1.5} />
          <Search className="w-6 h-6 text-[#858585] hover:text-white cursor-pointer transition-colors" strokeWidth={1.5} />
          <GitBranch className="w-6 h-6 text-[#858585] hover:text-white cursor-pointer transition-colors" strokeWidth={1.5} />
          
          {data?.socials?.leetcode && (
            <a href={data.socials.leetcode} target="_blank" rel="noreferrer" title="LeetCode Profile">
              <LeetCodeIcon className="w-5 h-5 text-[#858585] hover:text-[#FFA116] transition-colors" />
            </a>
          )}
          
          <Monitor className="w-6 h-6 text-[#858585] hover:text-white cursor-pointer transition-colors" strokeWidth={1.5} />
          <div className="mt-auto flex flex-col gap-6">
            <Bell className="w-6 h-6 text-[#858585] hover:text-white cursor-pointer transition-colors" strokeWidth={1.5} />
            <Settings className="w-6 h-6 text-[#858585] hover:text-white cursor-pointer transition-colors" strokeWidth={1.5} />
          </div>
        </div>

        {/* Explorer Sidebar */}
        <div className="hidden md:flex w-64 bg-[#252526] flex-col shrink-0 border-r border-[#1E1E1E]">
          <div className="h-9 flex items-center px-4 text-[11px] uppercase tracking-wider text-[#CCCCCC]">
            Explorer
          </div>
          <div className="flex items-center px-4 py-1 text-xs font-bold text-white bg-[#37373D]">
            <span className="mr-1">∨</span> PORTFOLIO
          </div>
          <div className="flex flex-col py-1">
            {availableFiles.map((file) => (
              <div
                key={file.name}
                onClick={() => handleOpenFile(file.name)}
                className={`flex items-center gap-2 px-6 py-1 text-sm cursor-pointer hover:bg-[#2A2D2E] transition-colors ${activeTab === file.name ? "bg-[#37373D] text-white" : "text-[#CCCCCC]"}`}
              >
                <span className={`text-[10px] font-bold ${file.name.endsWith('.ts') || file.name.endsWith('.tsx') ? 'text-[#519ABA]' : file.name.endsWith('.json') ? 'text-[#CBCB41]' : 'text-[#69B4DE]'}`}>
                  {file.icon}
                </span>
                {file.name}
              </div>
            ))}
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#1E1E1E]">

          {/* 🌟 UPGRADED TABS BAR (Scrollable, No Scrollbar, Closable) 🌟 */}
          <div className="h-10 bg-[#252526] flex items-center shrink-0 border-b border-[#1E1E1E] select-none">
            
            {/* Scroll Left Button */}
            <button onClick={() => scrollTabs('left')} className="h-full px-2 text-[#858585] hover:text-white transition-colors flex items-center justify-center bg-[#252526] z-10 shadow-[2px_0_5px_rgba(0,0,0,0.2)]">
               <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Hidden Scrollbar Container */}
            <div ref={tabsContainerRef} className="flex-1 flex overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] h-full">
              {openTabs.map((tabName) => {
                const fileDef = availableFiles.find(f => f.name === tabName);
                if (!fileDef) return null;
                const isActive = activeTab === tabName;
                
                return (
                  <div
                    key={tabName}
                    onClick={() => setActiveTab(tabName)}
                    className={`group flex items-center gap-2 pl-4 pr-3 min-w-max text-[15px] cursor-pointer border-t-2 h-full transition-colors ${isActive ? "bg-[#1E1E1E] text-white border-[#007ACC]" : "bg-[#2D2D2D] text-[#858585] border-transparent hover:bg-[#1E1E1E]"}`}
                  >
                    <span className={`text-[12px] font-bold ${fileDef.name.endsWith('.ts') || fileDef.name.endsWith('.tsx') ? 'text-[#519ABA]' : fileDef.name.endsWith('.json') ? 'text-[#CBCB41]' : 'text-[#69B4DE]'}`}>
                      {fileDef.icon}
                    </span>
                    {fileDef.name}
                    
                    {/* Functional Close Button */}
                    <div 
                      onClick={(e) => handleCloseTab(e, tabName)} 
                      className={`w-5 h-5 ml-2 flex items-center justify-center rounded-md hover:bg-[#333333] ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`}
                    >
                       <X className="w-3.5 h-3.5" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Scroll Right Button */}
            <button onClick={() => scrollTabs('right')} className="h-full px-2 text-[#858585] hover:text-white transition-colors flex items-center justify-center bg-[#252526] z-10 shadow-[-2px_0_5px_rgba(0,0,0,0.2)] border-r border-[#333333]">
               <ChevronRight className="w-4 h-4" />
            </button>

            {/* Run Button space */}
            <div className="flex items-center px-4 gap-4 hidden sm:flex text-[#858585] shrink-0">
              <Play className="w-4 h-4 hover:text-white cursor-pointer" />
              <span className="text-xs border border-[#333333] px-2 py-0.5 rounded flex items-center gap-1 hover:text-white cursor-pointer">
                <CheckCheck className="w-3 h-3" /> Prettier
              </span>
            </div>
          </div>

          {/* Code Content Area with Line Numbers */}
          {activeTab ? (
            <div className="flex-1 flex overflow-hidden relative">
              <div className="w-12 pt-4 flex flex-col items-end pr-4 text-[#858585] text-sm select-none font-mono shrink-0 bg-[#1E1E1E]">
                {Array.from({ length: 40 }).map((_, i) => <div key={i}>{i + 1}</div>)}
              </div>

              <div className="flex-1 pt-4 px-2 pb-20 overflow-y-auto font-mono text-sm sm:text-base leading-relaxed">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="will-change-transform will-change-opacity"
                  >
                    {activeTab === "bio.ts" && (
                      <div>
                        <span className="text-[#C586C0]">import</span> <span className="text-[#9CDCFE]">{"{"}</span> <span className="text-[#4EC9B0]">Developer</span> <span className="text-[#9CDCFE]">{"}"}</span> <span className="text-[#C586C0]">from</span> <span className="text-[#CE9178]">'@world/engineers'</span>;<br /><br />
                        <span className="text-[#C586C0]">export const</span> <span className="text-[#4FC1FF]">profile</span>: <span className="text-[#4EC9B0]">Developer</span> <span className="text-[#D4D4D4]">=</span> <span className="text-[#D4D4D4]">{"{"}</span><br />
                        &nbsp;&nbsp;<span className="text-[#9CDCFE]">name</span>: <span className="text-[#CE9178]">"{data?.name || "Developer"}"</span>,<br />
                        &nbsp;&nbsp;<span className="text-[#9CDCFE]">role</span>: <span className="text-[#CE9178]">"{data?.role || "Software Engineer"}"</span>,<br />
                        &nbsp;&nbsp;<span className="text-[#9CDCFE]">status</span>: <span className="text-[#CE9178]">"Available for new opportunities"</span>,<br />
                        &nbsp;&nbsp;<span className="text-[#9CDCFE]">bio</span>: <span className="text-[#CE9178]">"{data?.bio || "Building robust systems and immersive web experiences."}"</span>,<br />
                        &nbsp;&nbsp;<span className="text-[#9CDCFE]">contact</span>: <span className="text-[#DCDCAA]">()</span> <span className="text-[#569CD6]">=&gt;</span> <span className="text-[#CE9178]">"mailto:{data?.email || "hello@example.com"}"</span><br />
                        {data?.socials?.leetcode && (<>
                          &nbsp;&nbsp;<span className="text-[#9CDCFE]">leetcode</span>: <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-[#CE9178] hover:underline">"{data.socials.leetcode}"</a><br />
                        </>)}
                        <span className="text-[#D4D4D4]">{"}"}</span>;
                      </div>
                    )}

                    {activeTab === "skills.json" && (
                      <div>
                        <span className="text-[#D4D4D4]">{"{"}</span><br />
                        &nbsp;&nbsp;<span className="text-[#9CDCFE]">"dependencies"</span>: <span className="text-[#D4D4D4]">{"{"}</span><br />
                        {data?.skills?.map((skill: string, i: number) => (
                          <div key={i}>
                            &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#CE9178]">"{skill}"</span>: <span className="text-[#CE9178]">"^latest"</span>{i < data.skills.length - 1 ? "," : ""}
                          </div>
                        ))}
                        &nbsp;&nbsp;<span className="text-[#D4D4D4]">{"}"}</span><br />
                        <span className="text-[#D4D4D4]">{"}"}</span>
                      </div>
                    )}

                    {activeTab === "experience.md" && (
                      <div className="font-sans text-[#CCCCCC] max-w-3xl pr-4">
                        <h1 className="text-3xl font-bold mb-6 border-b border-[#333333] pb-2 text-white"># Experience History</h1>
                        {data?.experience?.map((job: any, i: number) => (
                          <div key={i} className="mb-8">
                            <h2 className="text-xl font-bold text-[#569CD6]">## {job.role}</h2>
                            <p className="text-sm text-[#4EC9B0] mb-4 font-mono">**{job.company}** | {job.duration}</p>
                            <p className="text-base leading-relaxed text-[#D4D4D4] bg-[#2D2D2D] p-4 rounded-md border-l-4 border-[#569CD6]">
                              {job.description || job.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === "education.md" && (
                      <div className="font-sans text-[#CCCCCC] max-w-3xl pr-4">
                        <h1 className="text-3xl font-bold mb-6 border-b border-[#333333] pb-2 text-white"># Academic Background</h1>
                        {data?.education?.map((edu: any, i: number) => (
                          <div key={i} className="mb-8">
                            <h2 className="text-xl font-bold text-[#569CD6]">## {edu.school || edu.institution}</h2>
                            <p className="text-sm text-[#4EC9B0] mb-4 font-mono">**{edu.degree}** | {edu.duration || edu.year}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === "projects.tsx" && (
                      <div>
                        <span className="text-[#C586C0]">export default function</span> <span className="text-[#DCDCAA]">Projects</span>() <span className="text-[#D4D4D4]">{"{"}</span><br />
                        &nbsp;&nbsp;<span className="text-[#C586C0]">return</span> (<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#808080]">{"<div className=\"grid\">"}</span><br />
                        {data?.projects?.map((project: any, i: number) => (
                          <div key={i}>
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#808080]">{"<ProjectCard"}</span><br />
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#9CDCFE]">title</span>=<span className="text-[#CE9178]">"{project.title}"</span><br />
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#9CDCFE]">description</span>=<span className="text-[#CE9178]">"{project.desc}"</span><br />
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#9CDCFE]">stack</span>=<span className="text-[#569CD6]">{"{"}</span>[<span className="text-[#CE9178]">"{project.tech?.join('", "')}"</span>]<span className="text-[#569CD6]">{"}"}</span><br />
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#808080]">{"/>"}</span>
                          </div>
                        ))}
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#808080]">{"</div>"}</span><br />
                        &nbsp;&nbsp;);<br />
                        <span className="text-[#D4D4D4]">{"}"}</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          ) : (
            // Empty State if all tabs are closed
            <div className="flex-1 flex items-center justify-center text-[#333333]">
               <Monitor className="w-32 h-32 opacity-20" />
            </div>
          )}
        </div>

      </div>

      {/* --- BOTTOM STATUS BAR --- */}
      <div className="h-6 bg-[#007ACC] flex items-center justify-between px-4 text-white text-[11px] font-sans select-none shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 hover:bg-white/20 px-1 rounded cursor-pointer transition-colors"><GitBranch className="w-3 h-3" /> main</div>
          <div className="flex items-center gap-1 hover:bg-white/20 px-1 rounded cursor-pointer transition-colors">⨂ 0 ⚠ 0</div>
        </div>
        <div className="flex items-center gap-4">
          {activeTab && <div className="hover:bg-white/20 px-1 rounded cursor-pointer transition-colors hidden sm:block">Ln 14, Col 23</div>}
          <div className="hover:bg-white/20 px-1 rounded cursor-pointer transition-colors hidden sm:block">Spaces: 2</div>
          <div className="hover:bg-white/20 px-1 rounded cursor-pointer transition-colors">UTF-8</div>
          {activeTab && (
            <div className="hover:bg-white/20 px-1 rounded cursor-pointer transition-colors font-bold">
              {fileLanguage}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
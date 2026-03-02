"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Home, Search, Library, PlusSquare, Heart, Volume2, Maximize2, ExternalLink, Github } from "lucide-react";

export default function MusicPlayerTemplate({ data }: { data: any }) {
  const [activeView, setActiveView] = useState("home");

  return (
    // Pure Spotify Black Background. Very efficient for OLED mobile screens.
    <div className="h-screen w-full flex flex-col bg-black text-zinc-400 font-sans selection:bg-[#1DB954]/30 overflow-hidden">
      
      <div className="flex flex-1 overflow-hidden">
        
        {/* --- SIDEBAR (Hidden on mobile) --- */}
        <nav className="hidden md:flex w-64 bg-black flex-col p-6 gap-6 shrink-0 border-r border-zinc-900">
           <div className="space-y-4">
              <NavItem icon={<Home size={24} />} label="Home" active={activeView === "home"} onClick={() => setActiveView("home")} />
              <NavItem icon={<Search size={24} />} label="Search" active={activeView === "skills"} onClick={() => setActiveView("skills")} />
              <NavItem icon={<Library size={24} />} label="Portfolio" active={activeView === "projects"} onClick={() => setActiveView("projects")} />
           </div>
           
           <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 hover:text-white transition-colors cursor-pointer group">
                 <div className="p-1 bg-zinc-400 group-hover:bg-white transition-colors rounded-sm text-black"><PlusSquare size={18} /></div>
                 <span className="text-sm font-bold">Connect With Me</span>
              </div>
              <div className="flex items-center gap-4 hover:text-white transition-colors cursor-pointer group">
                 <div className="p-1 bg-gradient-to-br from-indigo-700 to-blue-300 rounded-sm text-white opacity-70 group-hover:opacity-100 transition-opacity"><Heart size={18} fill="currentColor" /></div>
                 <span className="text-sm font-bold">Liked Experience</span>
              </div>
           </div>
           
           <div className="mt-auto border-t border-zinc-900 pt-6">
              <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-4">Your Playlists</p>
              <div className="space-y-2 text-sm font-medium">
                 <p className="hover:text-white cursor-pointer transition-colors truncate">Senior Software Engineer</p>
                 <p className="hover:text-white cursor-pointer transition-colors truncate">Fullstack Mastery</p>
                 <p className="hover:text-white cursor-pointer transition-colors truncate">MERN Stack Vibes</p>
              </div>
           </div>
        </nav>

        {/* --- MAIN CONTENT WINDOW --- */}
        <main className="flex-1 flex flex-col min-w-0 bg-gradient-to-b from-zinc-900 to-black overflow-y-auto">
          
          <div className="p-6 md:p-10 pb-32">
             
             {/* Dynamic View Logic */}
             <AnimatePresence mode="wait">
                {activeView === "home" && (
                  <motion.div 
                    key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="will-change-transform will-change-opacity"
                  >
                     <header className="flex flex-col md:flex-row items-end gap-6 mb-10">
                        <div className="w-48 h-48 md:w-60 md:h-60 bg-zinc-800 shadow-2xl flex items-center justify-center text-8xl font-black text-white shrink-0">
                           {data?.name ? data.name[0] : "D"}
                        </div>
                        <div className="flex-1">
                           <p className="text-xs font-bold text-white uppercase tracking-widest mb-2">Verified Artist Portfolio</p>
                           <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-4">{data?.name || "Developer"}</h1>
                           <p className="text-zinc-400 font-bold">{data?.role || "Software Engineer"} • 3,245 Monthly Recruiters</p>
                        </div>
                     </header>

                     <div className="flex items-center gap-8 mb-12">
                        <button className="w-14 h-14 rounded-full bg-[#1DB954] flex items-center justify-center text-black hover:scale-105 transition-transform will-change-transform shadow-xl">
                           <Play size={28} fill="currentColor" />
                        </button>
                        <button className="px-6 py-2 border border-zinc-600 rounded-full text-white text-sm font-bold hover:border-white transition-colors">Follow</button>
                     </div>

                     <section>
                        <h2 className="text-2xl font-bold text-white mb-6">Popular Projects</h2>
                        <div className="flex flex-col border-t border-zinc-900">
                           {data?.projects?.slice(0, 5).map((project: any, i: number) => (
                              <div key={i} className="group flex items-center gap-4 py-3 px-4 hover:bg-white/10 transition-colors rounded-md cursor-pointer">
                                 <span className="w-4 text-sm text-zinc-500 group-hover:text-white transition-colors">{i + 1}</span>
                                 <div className="w-10 h-10 bg-zinc-800 rounded shrink-0 flex items-center justify-center text-white text-xs font-bold">
                                    PRJ
                                 </div>
                                 <div className="flex-1 min-w-0">
                                    <p className="text-white font-bold truncate">{project.title}</p>
                                    <p className="text-xs text-zinc-400 truncate">{project.tech?.join(', ')}</p>
                                 </div>
                                 <span className="hidden md:block text-xs text-zinc-500">2:45</span>
                                 <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {project.link && <a href={project.link} target="_blank" rel="noreferrer"><ExternalLink size={18} /></a>}
                                    {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={18} /></a>}
                                 </div>
                              </div>
                           ))}
                        </div>
                     </section>
                  </motion.div>
                )}
             </AnimatePresence>
          </div>

        </main>
      </div>

      {/* --- PLAYER BAR (Fixed at bottom) --- */}
      {/* OPTIMIZED: Pure solid color, no blur for mobile performance */}
      <footer className="h-24 bg-[#121212] border-t border-[#282828] px-4 md:px-6 flex items-center justify-between shrink-0 z-50">
         
         {/* Currently Playing (Bio) */}
         <div className="flex items-center gap-4 w-[30%] min-w-0">
            <div className="w-14 h-14 bg-zinc-800 rounded shrink-0 flex items-center justify-center text-white font-black">
               {data?.name ? data.name[0] : "D"}
            </div>
            <div className="min-w-0">
               <p className="text-sm font-bold text-white truncate hover:underline cursor-pointer">{data?.name || "Developer"}</p>
               <p className="text-[11px] text-zinc-400 truncate hover:underline cursor-pointer">{data?.role || "Software Engineer"}</p>
            </div>
            <Heart size={18} className="text-[#1DB954] hover:scale-110 transition-transform cursor-pointer shrink-0" fill="currentColor" />
         </div>

         {/* Controls */}
         <div className="flex flex-col items-center gap-2 flex-1 max-w-md">
            <div className="flex items-center gap-6">
               <Shuffle size={18} className="hidden sm:block text-zinc-500 hover:text-white transition-colors cursor-pointer" />
               <SkipBack size={20} fill="currentColor" className="text-zinc-400 hover:text-white transition-colors cursor-pointer" />
               <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition-transform cursor-pointer">
                  <Play size={18} fill="currentColor" />
               </div>
               <SkipForward size={20} fill="currentColor" className="text-zinc-400 hover:text-white transition-colors cursor-pointer" />
               <Repeat size={18} className="hidden sm:block text-zinc-500 hover:text-white transition-colors cursor-pointer" />
            </div>
            {/* Progress Bar (Experience Timeline) */}
            <div className="w-full flex items-center gap-2 group">
               <span className="text-[10px]">0:00</span>
               <div className="flex-1 h-1 bg-zinc-600 rounded-full overflow-hidden cursor-pointer">
                  <div className="h-full w-1/3 bg-white group-hover:bg-[#1DB954] transition-colors"></div>
               </div>
               <span className="text-[10px]">3:45</span>
            </div>
         </div>

         {/* Utility Controls */}
         <div className="flex items-center justify-end gap-4 w-[30%] hidden md:flex">
            <Volume2 size={18} className="text-zinc-400 hover:text-white transition-colors cursor-pointer" />
            <div className="w-24 h-1 bg-zinc-600 rounded-full overflow-hidden cursor-pointer group">
               <div className="h-full w-3/4 bg-white group-hover:bg-[#1DB954] transition-colors"></div>
            </div>
            <Maximize2 size={16} className="text-zinc-400 hover:text-white transition-colors cursor-pointer" />
         </div>

      </footer>
    </div>
  );
}

const NavItem = ({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-4 cursor-pointer transition-all duration-200 ${active ? "text-white" : "text-zinc-400 hover:text-white"}`}
  >
    {icon}
    <span className="text-sm font-bold tracking-wide">{label}</span>
  </div>
);
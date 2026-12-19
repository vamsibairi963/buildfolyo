"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Home, Search, Library, PlusSquare, Heart, Volume2, Maximize2, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function MusicPlayerTemplate({ data }: { data: PortfolioData }) {
  const [activeView, setActiveView] = useState("home");
  const mounted = useMounted();
  
  // New Interactive States
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(75);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Prevent Hydration Errors

  // Handle Scroll to update progress bar
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const totalScroll = scrollHeight - clientHeight;
    if (totalScroll > 0) {
      const progress = (scrollTop / totalScroll) * 100;
      setScrollProgress(progress);
    }
  };

  // Handle Volume Click
  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const percent = ((e.clientX - bounds.left) / bounds.width) * 100;
    setVolume(Math.max(0, Math.min(100, percent)));
  };

  // Time formatting for progress bar (Assume 3:45 total track length = 225 seconds)
  const totalSeconds = 225;
  const currentSeconds = Math.floor((scrollProgress / 100) * totalSeconds) || 0;
  
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!mounted) return null;

  return (
    <div className="h-screen w-full flex flex-col bg-black text-zinc-400 font-sans selection:bg-[#1DB954]/30 overflow-hidden">
      
      <div className="flex flex-1 overflow-hidden">
        
        {/* --- SIDEBAR --- */}
        <nav className="hidden md:flex w-64 bg-black flex-col p-6 gap-6 shrink-0 border-r border-zinc-900">
           <div className="space-y-4">
              <NavItem icon={<Home size={24} />} label="Home" active={activeView === "home"} onClick={() => setActiveView("home")} />
              <NavItem icon={<Search size={24} />} label="Search" active={activeView === "search"} onClick={() => setActiveView("search")} />
              <NavItem icon={<Library size={24} />} label="Your Library" active={activeView === "library"} onClick={() => setActiveView("library")} />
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
        <main 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 flex flex-col min-w-0 bg-gradient-to-b from-zinc-900 to-black overflow-y-auto scroll-smooth pb-10"
        >
          <div className="p-6 md:p-10 pb-32">
             <AnimatePresence mode="wait">
                {activeView === "home" && (
                  <motion.div 
                    key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="will-change-transform will-change-opacity"
                  >
                     {/* Header Area */}
                     <header className="flex flex-col md:flex-row items-end gap-6 mb-8">
                        {/* Profile Picture with gentle pulse when playing */}
                        <motion.div 
                          animate={{ scale: isPlaying ? [1, 1.02, 1] : 1 }}
                          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                          className="w-48 h-48 md:w-60 md:h-60 bg-zinc-800 shadow-2xl flex items-center justify-center text-8xl font-black text-white shrink-0"
                        >
                           {data?.name ? data.name[0] : "D"}
                        </motion.div>
                        <div className="flex-1">
                           <p className="text-xs font-bold text-white uppercase tracking-widest mb-2">Verified Developer Portfolio</p>
                           <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-4">{data?.name || "Developer"}</h1>
                           <p className="text-zinc-400 font-bold mb-2">{data?.bio || "Software Engineer building digital experiences."}</p>
                           <p className="text-sm text-zinc-500">{data?.role || "Software Engineer"} • Active Listener</p>
                        </div>
                     </header>

                     {/* Action Bar & Socials */}
                     <div className="flex items-center gap-6 mb-12">
                        <button 
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="w-14 h-14 rounded-full bg-[#1DB954] flex items-center justify-center text-black hover:scale-105 transition-transform will-change-transform shadow-xl"
                        >
                           {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
                        </button>
                        <button className="px-6 py-2 border border-zinc-600 rounded-full text-white text-sm font-bold hover:border-white transition-colors mr-2">Follow</button>
                        
                        {/* Social Links */}
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors"><Github size={24} /></a>}
                        {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors"><Linkedin size={24} /></a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors"><LeetCodeIcon className="w-6 h-6" /></a>}
                        {data?.email && <a href={`mailto:${data.email}`} className="text-zinc-400 hover:text-white transition-colors"><Mail size={24} /></a>}
                     </div>

                     {/* 1. PROJECTS (Styled as Popular Tracks) */}
                     {data?.projects?.length > 0 && (
                       <section className="mb-12">
                          <h2 className="text-2xl font-bold text-white mb-6 hover:underline cursor-pointer">Popular Projects</h2>
                          <div className="flex flex-col">
                             {data.projects.map((project, i: number) => (
                                <div key={i} className="group flex items-center gap-4 py-3 px-4 hover:bg-white/10 transition-colors rounded-md cursor-pointer">
                                   <span className="w-4 text-sm text-zinc-500 group-hover:text-white transition-colors">{i + 1}</span>
                                   <div className="w-10 h-10 bg-zinc-800 rounded shrink-0 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                                      PRJ
                                   </div>
                                   <div className="flex-1 min-w-0">
                                      <p className="text-white font-bold truncate">{project.title}</p>
                                      {project.tech && <p className="text-xs text-zinc-400 truncate">{project.tech.join(', ')}</p>}
                                   </div>
                                   <span className="hidden md:block text-xs text-zinc-500">{project.desc?.length ? `0:${Math.min(59, project.desc.length)}` : "1:00"}</span>
                                   <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                      {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="hover:text-[#1DB954]"><ExternalLink size={18} /></a>}
                                      {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-white"><Github size={18} /></a>}
                                   </div>
                                </div>
                             ))}
                          </div>
                       </section>
                     )}

                     {/* 2. EXPERIENCE */}
                     {data?.experience?.length > 0 && (
                       <section className="mb-12">
                          <h2 className="text-2xl font-bold text-white mb-6 hover:underline cursor-pointer">Experience History</h2>
                          <div className="flex flex-col gap-2">
                             {data.experience.map((exp, i: number) => (
                                <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-zinc-900/40 hover:bg-zinc-800 transition-colors rounded-md group border border-transparent hover:border-zinc-700">
                                   <div className="flex-1">
                                      <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-1">{exp.duration}</p>
                                      <h3 className="text-lg text-white font-bold">{exp.role}</h3>
                                      <p className="text-sm text-zinc-400">{exp.company}</p>
                                   </div>
                                   {exp.description && (
                                      <div className="mt-3 md:mt-0 md:w-1/2">
                                         <p className="text-xs text-zinc-500 line-clamp-2 md:text-right group-hover:text-zinc-400 transition-colors">{exp.description}</p>
                                      </div>
                                   )}
                                </div>
                             ))}
                          </div>
                       </section>
                     )}

                     {/* 3. EDUCATION */}
                     {data?.education?.length > 0 && (
                       <section className="mb-12">
                          <h2 className="text-2xl font-bold text-white mb-6 hover:underline cursor-pointer">Academic Background</h2>
                          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                             {data.education.map((edu, i: number) => (
                                <div key={i} className="bg-zinc-900 hover:bg-zinc-800 transition-colors p-4 rounded-xl flex flex-col items-center text-center group cursor-pointer">
                                   <div className="w-24 h-24 md:w-32 md:h-32 bg-zinc-800 rounded-full mb-4 flex items-center justify-center text-3xl font-bold text-white shadow-lg group-hover:shadow-2xl transition-shadow">
                                      🎓
                                   </div>
                                   <h3 className="text-white font-bold text-sm line-clamp-2 mb-1">{edu.degree}</h3>
                                   <p className="text-xs text-zinc-400 line-clamp-1">{edu.school}</p>
                                   {(edu.duration || edu.year) && <p className="text-[10px] text-zinc-500 mt-2">{(edu.duration || edu.year)}</p>}
                                </div>
                             ))}
                          </div>
                       </section>
                     )}

                     {/* 4. SKILLS */}
                     {data?.skills?.length > 0 && (
                       <section className="mb-4">
                          <h2 className="text-2xl font-bold text-white mb-6 hover:underline cursor-pointer">Discovered On</h2>
                          <div className="flex flex-wrap gap-3">
                             {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="px-5 py-2.5 bg-[#121212] border border-[#282828] rounded-full text-sm font-bold text-white hover:bg-zinc-800 hover:scale-105 transition-all cursor-default">
                                   {skill}
                                </span>
                             ))}
                          </div>
                       </section>
                     )}

                  </motion.div>
                )}
             </AnimatePresence>
          </div>
        </main>
      </div>

      {/* --- PLAYER BAR --- */}
      <footer className="h-24 bg-[#121212] border-t border-[#282828] px-4 md:px-6 flex items-center justify-between shrink-0 z-50">
         
         <div className="flex items-center gap-4 w-[30%] min-w-0">
            <div className="w-14 h-14 bg-zinc-800 rounded shrink-0 flex items-center justify-center text-white font-black shadow-md relative overflow-hidden">
               {data?.name ? data.name[0] : "D"}
            </div>
            <div className="min-w-0 flex flex-col justify-center">
               <div className="flex items-center gap-2">
                 <p className="text-sm font-bold text-white truncate hover:underline cursor-pointer">{data?.name || "Developer"}</p>
                 {/* Animated Equalizer indicating 'Playing' state */}
                 {isPlaying && (
                   <div className="flex gap-[2px] items-end h-3 ml-2">
                     {[1, 2, 3].map((i) => (
                       <motion.div
                         key={i}
                         className="w-1 bg-[#1DB954] rounded-t-sm"
                         animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
                         transition={{ repeat: Infinity, duration: 0.8 + (i * 0.2), ease: "easeInOut" }}
                       />
                     ))}
                   </div>
                 )}
               </div>
               <p className="text-[11px] text-zinc-400 truncate hover:underline cursor-pointer">{data?.role || "Software Engineer"}</p>
            </div>
            <Heart size={18} className="text-[#1DB954] hover:scale-110 transition-transform cursor-pointer shrink-0 ml-2" fill="currentColor" />
         </div>

         {/* Center Player Controls */}
         <div className="flex flex-col items-center gap-2 flex-1 max-w-md">
            <div className="flex items-center gap-6">
               <Shuffle size={18} className="hidden sm:block text-zinc-500 hover:text-white transition-colors cursor-pointer" />
               <SkipBack size={20} fill="currentColor" className="text-zinc-400 hover:text-white transition-colors cursor-pointer" />
               
               <div 
                 onClick={() => setIsPlaying(!isPlaying)}
                 className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition-transform cursor-pointer shadow-md"
               >
                  {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-1" />}
               </div>
               
               <SkipForward size={20} fill="currentColor" className="text-zinc-400 hover:text-white transition-colors cursor-pointer" />
               <Repeat size={18} className="hidden sm:block text-zinc-500 hover:text-white transition-colors cursor-pointer" />
            </div>
            
            {/* Scroll-Linked Progress Bar */}
            <div className="w-full flex items-center gap-2 group">
               <span className="text-[10px] w-8 text-right font-mono">{formatTime(currentSeconds)}</span>
               <div className="flex-1 h-1 bg-zinc-600 rounded-full overflow-hidden relative">
                  <div 
                    className="h-full bg-white group-hover:bg-[#1DB954] transition-colors" 
                    style={{ width: `${scrollProgress}%` }}
                  ></div>
               </div>
               <span className="text-[10px] w-8 font-mono">{formatTime(totalSeconds)}</span>
            </div>
         </div>

         {/* Right Side / Volume */}
         <div className="flex items-center justify-end gap-3 w-[30%] hidden md:flex">
            <Volume2 size={18} className="text-zinc-400 hover:text-white transition-colors cursor-pointer" />
            {/* Interactive Volume Bar */}
            <div 
              onClick={handleVolumeClick}
              className="w-24 h-1 bg-zinc-600 rounded-full overflow-hidden cursor-pointer group py-2 -my-2 flex items-center"
            >
               <div className="w-full h-1 bg-zinc-600 rounded-full overflow-hidden pointer-events-none">
                 <div 
                   className="h-full bg-white group-hover:bg-[#1DB954] transition-colors pointer-events-none"
                   style={{ width: `${volume}%` }}
                 ></div>
               </div>
            </div>
            <Maximize2 size={16} className="text-zinc-400 hover:text-white transition-colors cursor-pointer ml-2" />
         </div>

      </footer>
    </div>
  );
}

const NavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-4 cursor-pointer transition-all duration-200 ${active ? "text-white" : "text-zinc-400 hover:text-white"}`}
  >
    {icon}
    <span className="text-sm font-bold tracking-wide">{label}</span>
  </div>
);
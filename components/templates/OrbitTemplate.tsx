"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Briefcase, ChevronDown, GraduationCap, Activity, Terminal } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function OrbitTemplate({ data }: { data: PortfolioData }) {
  const projects = data?.projects || [];
  const skills = data?.skills || [];

  // Orbital Radii setup
  const INNER_RADIUS = 240; // 480px diameter
  const OUTER_RADIUS = 400; // 800px diameter

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* --- HERO: MILLION DOLLAR ORBITAL ENGINE --- */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-white/5 bg-[#020202]">
        
        {/* Deep Space Background Effects */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f15_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Scaler Wrapper (Keeps perfect proportions on all screens) */}
        <div className="relative w-[800px] h-[800px] scale-[0.35] sm:scale-50 md:scale-75 lg:scale-100 flex items-center justify-center">
          
          {/* Static Orbital Tracks */}
          {skills.length > 0 && <div className="absolute w-[480px] h-[480px] border border-cyan-900/40 rounded-full border-dashed pointer-events-none" />}
          {projects.length > 0 && <div className="absolute w-[800px] h-[800px] border border-blue-900/30 rounded-full border-dashed pointer-events-none" />}

          {/* CENTER: THE IDENTITY REACTOR CORE */}
          <div className="relative z-50 flex items-center justify-center">
             <div className="absolute w-[240px] h-[240px] border border-cyan-500/20 rounded-full animate-ping [animation-duration:4s]" />
             <div className="absolute w-[200px] h-[200px] bg-cyan-500/5 rounded-full blur-xl" />
             
             <motion.div 
               initial={{ scale: 0.5, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="relative z-50 w-56 h-56 rounded-full bg-gradient-to-tr from-cyan-900 to-blue-900 p-[1px] shadow-[0_0_80px_rgba(6,182,212,0.25)]"
             >
               <div className="w-full h-full bg-black/80 backdrop-blur-xl rounded-full flex flex-col items-center justify-center text-center p-6 border border-white/5">
                  <Activity className="text-cyan-400 mb-4 animate-pulse" size={32} />
                  <h1 className="text-3xl font-black uppercase tracking-tighter leading-none mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400">
                    {data?.name?.split(' ')[0] || "SYS"}
                  </h1>
                  <div className="h-px w-16 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mb-2" />
                  <p className="text-[10px] font-bold text-cyan-500 uppercase tracking-[0.3em]">
                    {data?.role || "ENGINEER"}
                  </p>
               </div>
             </motion.div>
          </div>

          {/* INNER RING: SKILLS (Counter-Rotated Glass Pills) */}
          {skills.length > 0 && (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 pointer-events-none z-40"
            >
              {skills.slice(0, 8).map((skill: string, i: number) => {
                const angle = (i / Math.min(skills.length, 8)) * 360;
                return (
                  <div 
                    key={i}
                    className="absolute top-1/2 left-1/2"
                    style={{ transform: `rotate(${angle}deg) translateY(-${INNER_RADIUS}px)` }}
                  >
                    {/* Counter-rotation to keep text upright */}
                    <motion.div 
                      initial={{ rotate: -angle }}
                      animate={{ rotate: -(angle + 360) }}
                      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                      className="flex items-center justify-center pointer-events-auto"
                    >
                       <div className="px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-cyan-500/30 text-cyan-50 text-xs font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.15)] whitespace-nowrap hover:bg-cyan-900/40 hover:border-cyan-400 transition-colors cursor-default">
                         {skill}
                       </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* OUTER RING: PROJECTS (Interactive Tech Orbs) */}
          {projects.length > 0 && (
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 pointer-events-none z-30"
            >
              {projects.slice(0, 6).map((project, i: number) => {
                const angle = (i / Math.min(projects.length, 6)) * 360;
                return (
                  <div 
                    key={i}
                    className="absolute top-1/2 left-1/2"
                    style={{ transform: `rotate(${angle}deg) translateY(-${OUTER_RADIUS}px)` }}
                  >
                    {/* Counter-rotation (Reverse math for reverse orbit) */}
                    <motion.div 
                      initial={{ rotate: -angle }}
                      animate={{ rotate: -(angle - 360) }}
                      transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                      className="relative group pointer-events-auto"
                    >
                      {/* Glowing Planet Node */}
                      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-[2px] shadow-[0_0_30px_rgba(6,182,212,0.3)] group-hover:shadow-[0_0_60px_rgba(6,182,212,0.8)] transition-all duration-500 cursor-pointer">
                         <div className="w-full h-full bg-[#050505] rounded-full flex items-center justify-center">
                            <Terminal className="text-cyan-400 w-6 h-6 group-hover:scale-110 transition-transform" />
                         </div>
                      </div>

                      {/* Hover Glass Panel */}
                      <div className="absolute top-[120%] left-1/2 -translate-x-1/2 w-72 p-6 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto shadow-2xl z-[100]">
                         <div className="flex items-center gap-2 mb-3">
                            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Project_Node</span>
                         </div>
                         <h4 className="text-xl font-bold text-white mb-2 leading-tight">{project.title}</h4>
                         <p className="text-xs text-zinc-400 line-clamp-3 mb-6 leading-relaxed">{project.desc}</p>
                         <div className="flex gap-4">
                            {project.link && (
                              <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-white transition-colors">
                                Launch <ExternalLink size={14} />
                              </a>
                            )}
                            {project.github && (
                              <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-white transition-colors">
                                Source <Github size={14} />
                              </a>
                            )}
                         </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 animate-bounce z-50">
           <span className="text-[10px] font-black uppercase tracking-widest">Access Dossier</span>
           <ChevronDown size={16} />
        </div>
      </section>

      {/* --- CONTENT DOSSIER (Bio, Skills, Experience, Education) --- */}
      <main className="max-w-5xl mx-auto px-6 py-32 space-y-40 relative z-20">
        
        {/* BIO SECTION */}
        {data?.bio && (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
             <div className="md:col-span-4">
                <h2 className="text-xs font-black uppercase tracking-[0.4em] text-cyan-500 mb-2">01 // Brief</h2>
                <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Identity Summary</p>
             </div>
             <div className="md:col-span-8">
                <p className="text-3xl md:text-5xl font-light leading-tight tracking-tighter text-zinc-200">
                  {data.bio}
                </p>
             </div>
          </section>
        )}

        {/* EXPERIENCE SECTION */}
        {data?.experience && data.experience.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
               <h2 className="text-xs font-black uppercase tracking-[0.4em] text-cyan-500 mb-2">02 // History</h2>
               <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Career Trajectory</p>
            </div>
            <div className="md:col-span-8 space-y-16">
               {data.experience.map((job, i: number) => (
                 <div key={i} className="group border-l border-white/10 pl-8 relative hover:border-cyan-500 transition-colors duration-500">
                    <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] opacity-50 group-hover:opacity-100 transition-opacity" />
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                       <div>
                          <h3 className="text-xl font-bold uppercase tracking-tight text-zinc-100">{job.role}</h3>
                          <p className="text-cyan-500 text-sm font-medium tracking-wide mt-1 flex items-center gap-2">
                            <Briefcase size={14} /> {job.company}
                          </p>
                       </div>
                       <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest border border-white/5 px-3 py-1 rounded-full bg-white/5">
                         {job.duration}
                       </span>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">{job.description}</p>
                 </div>
               ))}
            </div>
          </section>
        )}

        {/* EDUCATION SECTION */}
        {data?.education && data.education.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
               <h2 className="text-xs font-black uppercase tracking-[0.4em] text-cyan-500 mb-2">03 // Academia</h2>
               <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Knowledge Base</p>
            </div>
            <div className="md:col-span-8 space-y-12">
               {data.education.map((edu, i: number) => (
                 <div key={i} className="flex gap-6 group">
                    <div className="mt-1">
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-500 transition-colors">
                        <GraduationCap className="text-zinc-500 group-hover:text-cyan-400 transition-colors" size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold uppercase tracking-tight text-zinc-100">{edu.degree}</h3>
                      <div className="flex flex-wrap gap-3 items-center mt-2 mb-3">
                        <span className="text-cyan-500 text-sm font-medium tracking-wide">{(edu.school || edu.institution)}</span>
                        <span className="w-1 h-1 bg-zinc-700 rounded-full hidden md:block" />
                        <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{edu.duration}</span>
                     </div>
                      <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">{edu.description}</p>
                    </div>
                 </div>
               ))}
            </div>
          </section>
        )}

        {/* FULL SKILLS RECAP */}
        {skills.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
             <div className="md:col-span-4">
                <h2 className="text-xs font-black uppercase tracking-[0.4em] text-cyan-500 mb-2">04 // Tech</h2>
                <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Full Capabilities</p>
             </div>
             <div className="md:col-span-8 flex flex-wrap gap-3">
                {skills.map((skill: string, i: number) => (
                  <span key={i} className="px-5 py-2 bg-zinc-900/40 border border-white/5 text-xs font-bold uppercase tracking-widest hover:border-cyan-500 hover:text-cyan-50 hover:bg-cyan-900/20 transition-all cursor-default rounded-md">
                    {skill}
                  </span>
                ))}
             </div>
          </section>
        )}

      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/5 py-20 px-6 bg-[#030303] relative overflow-hidden">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
         <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
            <div className="text-center md:text-left">
               <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 mb-4">Transmission End</p>
               {data?.email && (
                 <a href={`mailto:${data.email}`} className="text-4xl md:text-6xl font-black uppercase tracking-tighter hover:text-cyan-400 transition-colors text-zinc-200">
                    Contact.
                 </a>
               )}
            </div>
            <div className="flex flex-col items-center md:items-end gap-8">
               <div className="flex gap-6">
                 {data?.socials?.github && (
                   <a href={data.socials.github} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-zinc-500 hover:text-cyan-400 hover:border-cyan-400 transition-all">
                     <Github size={20} />
                   </a>
                 )}
                 {data?.socials?.leetcode && (
                   <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-zinc-500 hover:text-cyan-400 hover:border-cyan-400 transition-all">
                     <LeetCodeIcon className="w-5 h-5 fill-current" />
                   </a>
                 )}
               </div>
               <p suppressHydrationWarning className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-700">
                 © {new Date().getFullYear()} ORBIT_NODE_V3
               </p>
            </div>
         </div>
      </footer>
    </div>
  );
}
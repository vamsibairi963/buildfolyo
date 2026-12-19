"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { motion } from "framer-motion";
import { Github, ExternalLink, Terminal, Shield, AlertTriangle, Cpu, Mail, Database, Activity } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function GlitchTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();

  // Prevent Hydration Errors

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-black text-pink-500 font-mono selection:bg-pink-500 selection:text-black overflow-x-hidden pb-24">
      
      {/* --- BACKGROUND SCANLINES --- */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />

      <main className="max-w-6xl mx-auto px-6 py-12 md:py-24 relative z-10">
        
        {/* --- HERO: SYSTEM BREACH --- */}
        {(data?.name || data?.role || data?.bio) && (
          <section className="mb-24 relative">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 border border-pink-500/30 bg-pink-500/10 text-[10px] font-black uppercase tracking-[0.3em] mb-8 animate-pulse"
            >
              <AlertTriangle size={12} /> System Breach Detected
            </motion.div>

            <div className="relative group">
              <h1 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-4 relative break-words">
                <span className="relative z-10">{data?.name || "UNNAMED_NODE"}</span>
                <span className="absolute top-0 left-0 -z-10 text-cyan-400 opacity-0 group-hover:opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform animate-pulse">
                  {data?.name || "UNNAMED_NODE"}
                </span>
                <span className="absolute top-0 left-0 -z-10 text-yellow-400 opacity-0 group-hover:opacity-70 group-hover:-translate-x-1 group-hover:translate-y-1 transition-transform animate-pulse">
                  {data?.name || "UNNAMED_NODE"}
                </span>
              </h1>
            </div>

            <h2 className="text-xl md:text-3xl font-bold text-white bg-pink-500 inline-block px-4 py-1 skew-x-[-10deg] mb-8 uppercase">
              {data?.role || "SYSTEM_ARCHITECT"}
            </h2>

            {data?.bio && (
              <p className="text-base md:text-xl text-pink-500/80 max-w-2xl leading-relaxed uppercase font-black">
                {data.bio}
              </p>
            )}
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* --- LEFT COLUMN --- */}
          <section className="lg:col-span-4 space-y-12">
             
             {/* SKILLS */}
             {data?.skills?.length > 0 && (
               <div>
                  <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.4em] mb-8 border-b border-pink-500/30 pb-2">
                     <Cpu size={16} /> Loaded_Modules
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                     {data.skills.map((skill: string, i: number) => (
                       <motion.div 
                         key={i} whileHover={{ x: 10 }}
                         className="group flex items-center justify-between border border-pink-500/20 p-3 hover:bg-pink-500 hover:text-black transition-all cursor-crosshair will-change-transform"
                       >
                          <span className="text-xs font-black uppercase">{skill}</span>
                          <span className="text-[10px] opacity-50 group-hover:opacity-100">0{i+1}</span>
                       </motion.div>
                     ))}
                  </div>
               </div>
             )}

             {/* EDUCATION */}
             {data?.education?.length > 0 && (
               <div>
                  <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.4em] mb-8 border-b border-pink-500/30 pb-2">
                     <Database size={16} /> Memory_Banks
                  </h3>
                  <div className="space-y-4">
                     {data.education.map((edu, i: number) => (
                       <div key={i} className="border-l-2 border-pink-500/50 pl-4 py-1">
                          <h4 className="text-sm font-black text-white uppercase">{edu.degree}</h4>
                          <p className="text-xs text-pink-500/70 uppercase mt-1">{edu.school}</p>
                          {(edu.duration || edu.year) && <p className="text-[10px] mt-2 opacity-50">[{(edu.duration || edu.year)}]</p>}
                       </div>
                     ))}
                  </div>
               </div>
             )}

             {/* CONTACT / SOCIALS */}
             {(data?.email || data?.socials) && (
               <div className="p-6 border-2 border-pink-500 bg-pink-500/5 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-pink-500 animate-[glitch_2s_infinite]" />
                  <h3 className="text-xs font-black uppercase mb-6 tracking-widest">Access_Points</h3>
                  <div className="flex flex-col gap-4">
                     {data?.email && <a href={`mailto:${data.email}`} className="text-xs md:text-sm font-bold hover:text-white transition-colors flex items-center gap-3"><Mail size={16}/> {data.email}</a>}
                     {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-xs md:text-sm font-bold hover:text-white transition-colors flex items-center gap-3"><Github size={16}/> GITHUB_ENV</a>}
                     {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-xs md:text-sm font-bold hover:text-white transition-colors flex items-center gap-3"><LeetCodeIcon className="w-4 h-4"/> LEETCODE_ALGO</a>}
                  </div>
               </div>
             )}
          </section>

          {/* --- RIGHT COLUMN --- */}
          <section className="lg:col-span-8 space-y-16">
             
             {/* PROJECTS */}
             {data?.projects?.length > 0 && (
               <div>
                 <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.4em] mb-8 border-b border-pink-500/30 pb-2">
                    <Terminal size={16} /> Active_Executables
                 </h3>

                 <div className="space-y-6">
                    {data.projects.map((project, i: number) => (
                      <motion.div 
                        key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        className="group border border-pink-500/20 bg-zinc-950 p-6 md:p-8 relative overflow-hidden will-change-transform"
                      >
                         <div className="absolute top-0 right-0 p-2 text-[10px] font-black bg-pink-500 text-black uppercase">
                            v.0{i+1}
                         </div>
                         
                         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pr-10">
                            <h4 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white group-hover:text-pink-500 transition-colors">
                               {project.title}
                            </h4>
                            <div className="flex gap-3 shrink-0">
                               {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="p-2 border border-pink-500/50 hover:bg-pink-500 hover:text-black transition-all"><ExternalLink size={16} /></a>}
                               {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="p-2 border border-pink-500/50 hover:bg-pink-500 hover:text-black transition-all"><Github size={16} /></a>}
                            </div>
                         </div>

                         {project.desc && (
                           <p className="text-pink-500/60 text-xs md:text-sm leading-relaxed mb-6 border-l-2 border-pink-500/30 pl-4 uppercase font-bold">
                              {project.desc}
                           </p>
                         )}

                         {project.tech && project.tech.length > 0 && (
                           <div className="flex flex-wrap gap-2">
                              {project.tech.map((t: string, j: number) => (
                                <span key={j} className="text-[9px] md:text-[10px] font-black bg-pink-500/10 px-2 py-1 border border-pink-500/20">
                                   #{t.toUpperCase()}
                                </span>
                              ))}
                           </div>
                         )}
                      </motion.div>
                    ))}
                 </div>
               </div>
             )}

             {/* EXPERIENCE */}
             {data?.experience?.length > 0 && (
               <div>
                 <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.4em] mb-8 border-b border-pink-500/30 pb-2">
                    <Activity size={16} /> Runtime_Logs
                 </h3>

                 <div className="space-y-6">
                    {data.experience.map((exp, i: number) => (
                      <div key={i} className="border border-pink-500/20 bg-zinc-950 p-6 hover:border-pink-500/60 transition-colors relative">
                         <div className="absolute left-0 top-0 bottom-0 w-1 bg-pink-500/50"></div>
                         <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                            <div>
                               <h4 className="text-lg md:text-xl font-black text-white uppercase">{exp.role}</h4>
                               <p className="text-xs font-bold uppercase tracking-widest text-cyan-400 mt-1">SYS_ORG: {exp.company}</p>
                            </div>
                            <span className="text-[10px] font-black uppercase bg-pink-500/20 px-2 py-1 border border-pink-500/30 w-fit">
                               {exp.duration}
                            </span>
                         </div>
                         {exp.description && (
                           <p className="text-xs md:text-sm text-pink-500/70 leading-relaxed uppercase">
                              &gt; {exp.description}
                           </p>
                         )}
                      </div>
                    ))}
                 </div>
               </div>
             )}

          </section>
        </div>
      </main>

      <footer className="border-t border-pink-500/30 py-8 px-6 bg-zinc-950 mt-12">
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.5em]">
               <Shield size={16} /> Connection Secure
            </div>
            <div className="text-[10px] text-pink-500/40 uppercase font-black">
               © {new Date().getFullYear()} NODE_{data?.name?.substring(0,3).toUpperCase() || "USR"} {"//"} ALL RIGHTS RESERVED
            </div>
         </div>
      </footer>

      <style jsx global>{`
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
      `}</style>
    </div>
  );
}
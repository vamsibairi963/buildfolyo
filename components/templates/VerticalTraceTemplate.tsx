"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion, useScroll, useSpring } from "framer-motion";
import { Github, ExternalLink, Linkedin, FileText, Briefcase, GraduationCap } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import { useRef } from "react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function VerticalTraceTemplate({ data }: { data: PortfolioData }) {
   const traceContainerRef = useRef(null);

   // Fluid scroll tracking
   const { scrollYProgress } = useScroll({
      target: traceContainerRef,
      // Starts when the top of the container hits the middle of the viewport
      // Ends when the bottom of the container hits the bottom of the viewport
      offset: ["start center", "end end"]
   });

   // Smooth spring physics applied to the raw scroll value
   const scaleY = useSpring(scrollYProgress, {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001
   });

   const hasProjects = data?.projects && data.projects.length > 0;
   const hasSkills = data?.skills && data.skills.length > 0;
   const hasExperience = data?.experience && data.experience.length > 0;
   const hasEducation = data?.education && data.education.length > 0;

   // Helper component to render nodes perfectly aligned with the central track
   const TraceNode = ({ children, title, isLeftAligned = false }: { children: React.ReactNode; title: string; isLeftAligned?: boolean }) => (
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-32 w-full group">
         {/* THE NODE DOT */}
         <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-2 w-4 h-4 rounded-full bg-white dark:bg-[#050505] border-[3px] border-zinc-900 dark:border-zinc-100 z-20 shadow-[0_0_0_4px_rgba(255,255,255,1)] dark:shadow-[0_0_0_4px_rgba(5,5,5,1)]" />
         
         {isLeftAligned ? (
            <>
               <div className="pl-20 md:pl-0 md:pr-20 md:text-right flex flex-col md:items-end">
                  {title && <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">{title}</h3>}
                  {children}
               </div>
               <div className="hidden md:block" />
            </>
         ) : (
            <>
               <div className="hidden md:block" />
               <div className="pl-20 md:pl-20 flex flex-col items-start">
                  {title && <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">{title}</h3>}
                  {children}
               </div>
            </>
         )}
      </div>
   );

   return (
      <div className="min-h-screen bg-white dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-zinc-900 selection:text-white">

         {/* --- HEADER HERO --- */}
         <header className="max-w-7xl mx-auto px-6 pt-32 pb-40 text-center relative z-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
               <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter uppercase mb-6 leading-[0.8] break-words">
                  {data?.name || "IDENTITY"}
               </h1>
               <p className="text-xl md:text-3xl font-medium text-zinc-400 uppercase tracking-[0.2em] mb-10">
                  {data?.role || "SYSTEM_ENGINEER"}
               </p>
               {(data?.socials?.resume || data?.resumeUrl) && (
                  <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-200 dark:border-zinc-800 rounded-full hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors w-max mx-auto text-sm font-bold uppercase tracking-widest">
                     <FileText size={16} />
                     Access_Resume
                  </a>
               )}
            </motion.div>
         </header>

         {/* --- THE TRACEABLE CONTENT AREA --- */}
         <div ref={traceContainerRef} className="relative max-w-7xl mx-auto px-6 pb-20 overflow-hidden">

            {/* 1. STATIC BACKGROUND LINE (Faint Track) */}
            <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-zinc-200 dark:bg-zinc-800 z-0" />

            {/* 2. ANIMATED FOREGROUND LINE (Bold Active Trace) */}
            <motion.div
               style={{ scaleY }}
               className="absolute left-8 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-zinc-900 dark:bg-zinc-100 origin-top z-10"
            />

            {/* // NARRATIVE */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-0 mb-40 group">
               <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-0 w-4 h-4 rounded-full bg-white dark:bg-[#050505] border-[3px] border-zinc-900 dark:border-zinc-100 z-20 shadow-[0_0_0_4px_rgba(255,255,255,1)] dark:shadow-[0_0_0_4px_rgba(5,5,5,1)]" />
               <div className="pl-20 md:pl-0 md:pr-20 md:text-right">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-6">{"//"} NARRATIVE</h2>
                  <p className="text-2xl md:text-4xl font-light italic leading-tight text-zinc-600 dark:text-zinc-300">&quot;{data?.bio}&quot;</p>
               </div>
               <div className="hidden md:block" />
            </div>

            {/* // CAPABILITIES */}
            {hasSkills && (
               <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-0 mb-40">
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-0 w-4 h-4 rounded-full bg-white dark:bg-[#050505] border-[3px] border-zinc-900 dark:border-zinc-100 z-20 shadow-[0_0_0_4px_rgba(255,255,255,1)] dark:shadow-[0_0_0_4px_rgba(5,5,5,1)]" />
                  <div className="hidden md:block" />
                  <div className="pl-20 md:pl-20">
                     <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-8">{"//"} CAPABILITIES</h2>
                     <div className="flex flex-wrap gap-3">
                        {data.skills.map((skill: string, i: number) => (
                           <span key={i} className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 text-xs font-bold bg-white dark:bg-[#050505] hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors">
                              {skill}
                           </span>
                        ))}
                     </div>
                  </div>
               </div>
            )}

            {/* // EXPERIENCE */}
            {hasExperience && (
               <div className="relative z-10 mb-20">
                  <div className="md:text-center mb-24 pl-20 md:pl-0">
                     <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 inline-flex items-center gap-2"><Briefcase size={12}/> {"//"} EXPERIENCE</h2>
                  </div>
                  <div className="flex flex-col w-full">
                     {data.experience.map((exp, i: number) => (
                        <TraceNode key={i} title={exp.company} isLeftAligned={i % 2 === 0}>
                           <p className="text-zinc-900 dark:text-zinc-100 font-bold uppercase tracking-widest text-sm mb-2">{exp.role}</p>
                           <p className="text-xs text-zinc-500 font-mono mb-6 bg-zinc-100 dark:bg-zinc-900 px-2 py-1 inline-block">{exp.duration}</p>
                           <p className="text-zinc-500 text-sm max-w-md">{exp.description}</p>
                        </TraceNode>
                     ))}
                  </div>
               </div>
            )}

            {/* // EDUCATION */}
            {hasEducation && (
               <div className="relative z-10 mb-20">
                  <div className="md:text-center mb-24 pl-20 md:pl-0">
                     <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 inline-flex items-center gap-2"><GraduationCap size={12}/> {"//"} EDUCATION</h2>
                  </div>
                  <div className="flex flex-col w-full">
                     {data.education.map((edu, i: number) => (
                        <TraceNode key={i} title={edu.degree} isLeftAligned={i % 2 !== 0}>
                           <p className="text-zinc-900 dark:text-zinc-100 font-bold uppercase tracking-widest text-sm mb-2">{(edu.school || edu.institution)}</p>
                           <p className="text-xs text-zinc-500 font-mono mb-4 bg-zinc-100 dark:bg-zinc-900 px-2 py-1 inline-block">{edu.duration}</p>
                           {edu.description && <p className="text-zinc-500 text-sm max-w-md border-l-2 border-zinc-200 dark:border-zinc-800 pl-4">{edu.description}</p>}
                        </TraceNode>
                     ))}
                  </div>
               </div>
            )}

            {/* // MILESTONES (PROJECTS) */}
            {hasProjects && (
               <div className="relative z-10">
                  <div className="md:text-center mb-24 pl-20 md:pl-0">
                     <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400">{"//"} MILESTONES</h2>
                  </div>
                  <div className="flex flex-col w-full">
                     {data.projects.map((project, i: number) => (
                        <TraceNode key={i} title={project.title} isLeftAligned={i % 2 === 0}>
                           <p className="text-zinc-500 mb-8 max-w-md">{project.desc}</p>
                           <div className="flex gap-4">
                              {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-full hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"><ExternalLink size={16} /></a>}
                              {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-full hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"><Github size={16} /></a>}
                           </div>
                        </TraceNode>
                     ))}
                  </div>
               </div>
            )}
         </div>

         {/* --- CLEAN FOOTER --- */}
         <footer className="max-w-7xl mx-auto px-6 pb-40 pt-32 border-t border-zinc-100 dark:border-zinc-900 text-center relative z-20 bg-white dark:bg-[#050505]">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-12">{"//"} CONCLUSION</h2>
            <a href={`mailto:${data.email}`} className="text-3xl md:text-8xl font-black uppercase tracking-tighter hover:italic transition-all inline-block break-all leading-none">
               {data?.email || "CONNECT@CORE.COM"}
            </a>
            <div className="mt-24 flex flex-col items-center gap-8">
               <div className="flex gap-10 grayscale opacity-60 hover:grayscale-0 transition-all items-center">
                  {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors"><Linkedin size={24} /></a>}
                  {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors"><Github size={24} /></a>}
                  {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="hover:text-yellow-500 transition-colors"><LeetCodeIcon className="w-6 h-6" /></a>}
               </div>
               <p suppressHydrationWarning className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400">© {new Date().getFullYear()} NARRATIVE_V2</p>
            </div>
         </footer>
      </div>
   );
}
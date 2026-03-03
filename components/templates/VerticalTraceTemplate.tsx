"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Github, ExternalLink, Mail, MapPin, Calendar, Linkedin, FileText } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import { useRef } from "react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function VerticalTraceTemplate({ data }: { data: any }) {
   const traceContainerRef = useRef(null);

   const { scrollYProgress } = useScroll({
      target: traceContainerRef,
      offset: ["start center", "end center"]
   });

   const scaleY = useSpring(scrollYProgress, {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001
   });

   return (
      <div className="min-h-screen bg-white dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-zinc-900 selection:text-white">

         {/* --- SECTION 1: CLEAN HERO --- */}
         <header className="max-w-7xl mx-auto px-6 pt-32 pb-40 text-center relative z-20">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
               <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter uppercase mb-6 leading-[0.8]">
                  {data?.name || "IDENTITY"}
               </h1>
               <p className="text-xl md:text-3xl font-medium text-zinc-400 uppercase tracking-[0.2em] mb-10">
                  {data?.role || "SYSTEM_ENGINEER"}
               </p>
               {(data?.socials?.resume || data?.resumeUrl) && (
                  <a href={formatUrl(data.socials?.resume || data.resumeUrl)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-200 dark:border-zinc-800 rounded-full hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors w-max mx-auto text-sm font-bold uppercase tracking-widest">
                     <FileText size={16} />
                     Resume
                  </a>
               )}
            </motion.div>
         </header>

         {/* --- THE TRACEABLE CONTENT AREA --- */}
         <div ref={traceContainerRef} className="relative max-w-7xl mx-auto px-6 pb-20 overflow-hidden">

            {/* THE LINE: Fixed precisely at the center for Desktop */}
            <motion.div
               style={{ scaleY }}
               className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-zinc-900 dark:bg-zinc-100 origin-top z-0"
            />

            {/* --- 01 // NARRATIVE --- */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-0 mb-60 group">
               {/* Node Point */}
               <div className="absolute left-0 md:left-1/2 -translate-x-1/2 top-0 w-4 h-4 rounded-full bg-zinc-900 dark:bg-zinc-100 border-4 border-white dark:border-[#050505] z-20" />

               <div className="pl-16 md:pl-0 md:pr-20 md:text-right">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-6">01 // NARRATIVE</h2>
                  <p className="text-2xl md:text-4xl font-light italic leading-tight">"{data?.bio}"</p>
               </div>
               <div className="hidden md:block" />
            </div>

            {/* --- 02 // CAPABILITIES --- */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-0 mb-60">
               <div className="absolute left-0 md:left-1/2 -translate-x-1/2 top-0 w-4 h-4 rounded-full bg-zinc-900 dark:bg-zinc-100 border-4 border-white dark:border-[#050505] z-20" />

               <div className="hidden md:block" />
               <div className="pl-16 md:pl-20">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-8">02 // CAPABILITIES</h2>
                  <div className="flex flex-wrap gap-3">
                     {data?.skills?.map((skill: string, i: number) => (
                        <span key={i} className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 text-xs font-bold bg-white dark:bg-zinc-900">
                           {skill}
                        </span>
                     ))}
                  </div>
               </div>
            </div>

            {/* --- 03 // MILESTONES (THE PERFECT ZIG-ZAG) --- */}
            <div className="relative z-10">
               <div className="md:text-center mb-32 pl-16 md:pl-0">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400">03 // MILESTONES</h2>
               </div>

               <div className="space-y-40">
                  {data?.projects?.map((project: any, i: number) => (
                     <div key={i} className="relative grid grid-cols-1 md:grid-cols-2 gap-0 items-start">
                        {/* Node on the line for every project */}
                        <div className="absolute left-0 md:left-1/2 -translate-x-1/2 top-2 w-4 h-4 rounded-full bg-zinc-900 dark:bg-zinc-100 border-4 border-white dark:border-[#050505] z-20" />

                        {/* Left Side Project */}
                        <div className={`pl-16 md:pl-0 md:pr-20 md:text-right ${i % 2 === 0 ? 'block' : 'md:invisible md:h-0 overflow-hidden'}`}>
                           <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">{project.title}</h3>
                           <p className="text-zinc-500 mb-8 max-w-md md:ml-auto">{project.desc}</p>
                           <div className="flex gap-6 md:justify-end">
                              {project.link && <a href={project.link} target="_blank" className="p-3 border border-zinc-200 rounded-full hover:bg-zinc-900 hover:text-white transition-all"><ExternalLink size={18} /></a>}
                           </div>
                        </div>

                        {/* Right Side Project */}
                        <div className={`pl-16 md:pl-20 ${i % 2 !== 0 ? 'block' : 'md:invisible md:h-0 overflow-hidden'}`}>
                           <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">{project.title}</h3>
                           <p className="text-zinc-500 mb-8 max-w-md">{project.desc}</p>
                           <div className="flex gap-6">
                              {project.link && <a href={project.link} target="_blank" className="p-3 border border-zinc-200 rounded-full hover:bg-zinc-900 hover:text-white transition-all"><ExternalLink size={18} /></a>}
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         {/* --- CLEAN FOOTER --- */}
         <footer className="max-w-7xl mx-auto px-6 pb-40 pt-32 border-t border-zinc-100 dark:border-zinc-900 text-center relative z-20 bg-white dark:bg-[#050505]">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-12">04 // CONCLUSION</h2>
            <a href={`mailto:${data.email}`} className="text-4xl md:text-8xl font-black uppercase tracking-tighter hover:italic transition-all inline-block break-all leading-none">
               {data?.email || "CONNECT@CORE.COM"}
            </a>
            <div className="mt-24 flex flex-col items-center gap-8">
               <div className="flex gap-10 grayscale opacity-50 hover:grayscale-0 transition-all">
                  {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white"><Linkedin size={24} /></a>}
                  {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white"><Github size={24} /></a>}
                  {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="hover:text-yellow-500"><LeetCodeIcon className="w-6 h-6" /></a>}
               </div>
               <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-300">© {new Date().getFullYear()} NARRATIVE_V2</p>
            </div>
         </footer>
      </div>
   );
}
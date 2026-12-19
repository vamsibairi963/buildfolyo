"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Hexagon, Briefcase, Mail, GraduationCap } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function HexagonHiveTemplate({ data }: { data: PortfolioData }) {
  // Common hexagon clip path for GPU acceleration
  const hexPath = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#080808] text-zinc-900 dark:text-zinc-100 font-sans p-4 md:p-12 overflow-x-hidden selection:bg-amber-500/20">
      
      <main className="max-w-6xl mx-auto pt-20">
        
        {/* --- HERO SECTION --- */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-32">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="w-48 h-56 bg-amber-500 flex items-center justify-center shadow-2xl will-change-transform"
            style={{ clipPath: hexPath }}
          >
             <div className="w-[95%] h-[95%] bg-white dark:bg-zinc-900 flex items-center justify-center" style={{ clipPath: hexPath }}>
                <span className="text-6xl font-black text-amber-500">{data?.name?.[0] || "U"}</span>
             </div>
          </motion.div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-4">
               {data?.name || "The Developer"}
            </h1>
            <p className="text-xl md:text-3xl font-bold text-amber-600 dark:text-amber-400 mb-6 italic">
               {data?.role || "Software Architect"}
            </p>
            <p className="max-w-2xl text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed mx-auto md:mx-0">
               {data?.bio || "Building complex digital ecosystems with precision and geometric harmony."}
            </p>
          </div>
        </div>

        {/* --- THE HIVE GRID (Projects) --- */}
        {data?.projects && data.projects.length > 0 && (
          <section className="mb-40">
             <h2 className="text-sm font-black uppercase tracking-[0.5em] text-zinc-400 mb-16 text-center md:text-left">Selected Cells (Work)</h2>
             
             <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-x-2 md:gap-y-8">
                {data.projects.map((project, i: number) => (
                  <motion.div 
                    key={i} whileHover={{ y: -10, scale: 1.05 }}
                    className={`w-72 h-80 bg-zinc-200 dark:bg-zinc-900 p-8 flex flex-col justify-center items-center text-center group cursor-pointer will-change-transform ${i % 2 !== 0 ? 'md:mt-12' : ''}`}
                    style={{ clipPath: hexPath }}
                  >
                     <div className="absolute inset-0 bg-amber-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
                     <h3 className="text-2xl font-bold mb-3 group-hover:text-amber-500 transition-colors">{project.title}</h3>
                     <p className="text-xs text-zinc-500 line-clamp-3 mb-6 px-4">{project.desc}</p>
                     <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                        {project.link && <a href={project.link} className="p-2 bg-amber-500 text-white rounded-full"><ExternalLink size={16}/></a>}
                        {project.github && <a href={project.github} className="p-2 border border-amber-500 text-amber-500 rounded-full"><Github size={16}/></a>}
                     </div>
                  </motion.div>
                ))}
             </div>
          </section>
        )}

        {/* --- EXPERIENCE SECTION --- */}
        {data?.experience && data.experience.length > 0 && (
          <section className="mb-40">
            <h2 className="text-sm font-black uppercase tracking-[0.5em] text-zinc-400 mb-16 text-center md:text-left">Experience (Colony History)</h2>
            <div className="space-y-12 max-w-4xl mx-auto md:mx-0">
              {data.experience.map((exp, i: number) => (
                <div key={i} className="flex flex-col md:flex-row gap-6 group">
                  <div className="flex-none hidden md:block">
                    <div className="w-16 h-16 bg-zinc-200 dark:bg-zinc-900 flex items-center justify-center text-amber-500 transition-colors group-hover:bg-amber-500 group-hover:text-white" style={{ clipPath: hexPath }}>
                      <Briefcase size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold group-hover:text-amber-500 transition-colors">{exp.role}</h3>
                    <p className="text-zinc-500 font-medium mb-4">{exp.company} • {exp.duration}</p>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* --- EDUCATION SECTION --- */}
        {data?.education && data.education.length > 0 && (
          <section className="mb-40">
            <h2 className="text-sm font-black uppercase tracking-[0.5em] text-zinc-400 mb-16 text-center md:text-left">Education (Incubation)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.education.map((edu, i: number) => (
                <div key={i} className="bg-white dark:bg-[#111] border border-zinc-200 dark:border-zinc-900 p-8 rounded-2xl hover:border-amber-500 transition-colors flex flex-col">
                  <GraduationCap className="text-amber-500 mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-2">{edu.degree}</h3>
                  <p className="text-amber-600 dark:text-amber-500 font-medium mb-4">{(edu.school || edu.institution)} • {edu.duration}</p>
                  <p className="text-sm text-zinc-500">{edu.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* --- BOTTOM MODULES (Skills & Contact) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
           
           {/* SKILLS */}
           {data?.skills && data.skills.length > 0 && (
             <div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-10">Stack.json</h3>
                <div className="flex flex-wrap gap-4">
                   {data.skills.map((skill: string, i: number) => (
                     <div key={i} className="px-6 py-2 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-colors rounded-lg text-sm font-bold tracking-tight">
                        {skill}
                     </div>
                   ))}
                </div>
             </div>
           )}

           {/* CONTACT */}
           {(data?.email || (data?.socials && Object.keys(data.socials).length > 0)) && (
             <div className={`bg-amber-500 text-white p-12 rounded-[3rem] relative overflow-hidden ${!(data?.skills && data.skills.length > 0) ? 'md:col-span-2' : ''}`}>
                <div className="absolute top-[-10%] right-[-10%] opacity-20 rotate-12"><Hexagon size={200} fill="currentColor" /></div>
                <h3 className="text-4xl font-black mb-6 leading-none">Ready to start the next project?</h3>
                <p className="text-amber-100 mb-10 font-medium">Let&apos;s connect and build something extraordinary together.</p>
                <div className="flex flex-col gap-4">
                   {data?.email && (
                     <a href={`mailto:${data.email}`} className="text-2xl font-bold hover:underline flex items-center gap-4">
                       <Mail /> {data.email}
                     </a>
                   )}
                   {data?.socials?.linkedin && (
                     <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-2xl font-bold hover:underline flex items-center gap-4">
                       <Briefcase /> LinkedIn
                     </a>
                   )}
                   {/* LeetCode Icon seamlessly added here as a social link */}
                   {data?.socials?.leetcode && (
                     <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-2xl font-bold hover:underline flex items-center gap-4">
                       <span className="w-6 h-6 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span> LeetCode
                     </a>
                   )}
                </div>
             </div>
           )}

        </div>
      </main>

      {/* suppressHydrationWarning prevents errors when server year differs from client year */}
      <footer suppressHydrationWarning className="mt-40 text-center text-zinc-400 text-xs font-bold uppercase tracking-widest py-12 border-t border-zinc-200 dark:border-zinc-900">
         © {new Date().getFullYear()} {data?.name || "Developer"} — Coded in the Hive
      </footer>
    </div>
  );
}
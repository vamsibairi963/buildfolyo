"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, Mail, ArrowRight, Zap, Code, Command, Briefcase, GraduationCap } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function SkewDivideTemplate({ data }: { data: PortfolioData }) {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white font-sans overflow-x-hidden selection:bg-yellow-400 selection:text-black">
      
      {/* --- SECTION 1: THE SKEWED HERO --- */}
      <section className="relative min-h-[80vh] flex items-center bg-zinc-900 text-white overflow-hidden">
        {/* The Skewed Background Element */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-white dark:bg-black origin-left -skew-y-6 translate-y-16 z-10" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
          <motion.div 
            initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400 text-black text-[10px] font-black uppercase tracking-[0.3em] mb-8"
          >
            <Zap size={12} fill="currentColor" /> Active Instance
          </motion.div>
          
          <h1 className="text-6xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] mb-8">
            {data?.name?.split(' ')[0] || "LEAD"}<br/>
            <span className="text-transparent" style={{ WebkitTextStroke: "2px white" }}>
               {data?.name?.split(' ')?.slice(1)?.join(' ') || "DEV"}
            </span>
          </h1>
          
          {data?.bio && (
            <p className="text-xl md:text-3xl font-light max-w-2xl opacity-70 italic">
              {data.bio}
            </p>
          )}
        </div>
      </section>

      {/* --- SECTION 2: THE DIAGONAL CONTENT --- */}
      <section className="relative z-20 pt-32 pb-40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT: SKILLS (The Skewed List) */}
          {data?.skills && data.skills.length > 0 && (
            <div className="lg:col-span-4">
               <div className="sticky top-24">
                  <h2 className="text-sm font-black uppercase tracking-[0.5em] mb-12 flex items-center gap-4">
                     <Code className="text-yellow-500" /> Technology
                  </h2>
                  <div className="flex flex-wrap gap-3">
                     {data.skills.map((skill: string, i: number) => (
                       <motion.div 
                         key={i} whileHover={{ x: 10 }}
                         className="px-6 py-3 border-2 border-black dark:border-white font-black uppercase text-sm -skew-x-12 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all cursor-default will-change-transform"
                       >
                          {skill}
                       </motion.div>
                     ))}
                  </div>
               </div>
            </div>
          )}

          {/* RIGHT: CONTENT STACK (Projects, Experience, Education) */}
          <div className={data?.skills && data.skills.length > 0 ? "lg:col-span-8 space-y-40" : "lg:col-span-12 space-y-40"}>
             
             {/* PROJECTS */}
             {data?.projects && data.projects.length > 0 && (
               <div className="space-y-24">
                 <div className="border-b-8 border-yellow-400 pb-4 mb-16 inline-block">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">System.Projects</h2>
                 </div>
                 {data.projects.map((project, i: number) => (
                   <motion.div 
                     key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                     className="group relative"
                   >
                      <div className="flex items-center gap-4 mb-4 text-xs font-bold text-zinc-400">
                         <span>PROJECT_0{i+1}</span>
                         <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                      </div>
                      <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 group-hover:text-yellow-500 transition-colors">
                         {project.title}
                      </h3>
                      <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 mb-8 max-w-2xl">
                         {project.desc}
                      </p>
                      <div className="flex gap-6">
                         {project.link && (
                           <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-black uppercase text-sm border-b-4 border-yellow-400 pb-1 hover:text-yellow-500 transition-colors">
                              Execute app <ArrowRight size={16} />
                           </a>
                         )}
                         {project.github && (
                           <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-black uppercase text-sm opacity-50 hover:opacity-100 transition-opacity">
                              View source
                           </a>
                         )}
                      </div>
                   </motion.div>
                 ))}
               </div>
             )}

             {/* EXPERIENCE */}
             {data?.experience && data.experience.length > 0 && (
               <div className="space-y-16">
                 <div className="border-b-8 border-yellow-400 pb-4 mb-16 inline-block">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter flex items-center gap-4">
                      <Briefcase className="text-yellow-500" size={36} /> System.Experience
                    </h2>
                 </div>
                 {data.experience.map((exp, i: number) => (
                   <motion.div 
                     key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                     className="border-l-4 border-black dark:border-white pl-8 group hover:border-yellow-400 transition-colors"
                   >
                     <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-2">{exp.role}</h3>
                     <p className="text-xl font-bold text-yellow-500 mb-6">{exp.company} {"//"} {exp.duration}</p>
                     <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
                       {exp.description}
                     </p>
                   </motion.div>
                 ))}
               </div>
             )}

             {/* EDUCATION */}
             {data?.education && data.education.length > 0 && (
               <div className="space-y-16">
                 <div className="border-b-8 border-yellow-400 pb-4 mb-16 inline-block">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter flex items-center gap-4">
                      <GraduationCap className="text-yellow-500" size={36} /> System.Education
                    </h2>
                 </div>
                 {data.education.map((edu, i: number) => (
                   <motion.div 
                     key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                     className="border-l-4 border-black dark:border-white pl-8 group hover:border-yellow-400 transition-colors"
                   >
                     <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-2">{edu.degree}</h3>
                     <p className="text-lg font-bold text-yellow-500 mb-4">{(edu.school || edu.institution)} {"//"} {edu.duration}</p>
                     <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                       {edu.description}
                     </p>
                   </motion.div>
                 ))}
               </div>
             )}

          </div>

        </div>
      </section>

      {/* --- SECTION 3: THE SKEWED FOOTER --- */}
      <footer className="relative bg-yellow-400 text-black py-24 overflow-hidden">
        {/* The Skewed Top Entry */}
        <div className="absolute top-0 left-0 w-full h-32 bg-white dark:bg-black origin-right skew-y-6 -translate-y-16" />
        
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center relative z-10 mt-10">
           <Command className="mb-6 w-12 h-12" />
           <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12">
             Initialize Connection?
           </h2>
           <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {data?.email && (
                <a href={`mailto:${data.email}`} className="flex items-center gap-3 text-xl md:text-2xl font-black border-b-4 border-black pb-1 hover:translate-x-2 transition-transform will-change-transform">
                  <Mail size={24} /> Email
                </a>
              )}
              {data?.socials?.github && (
                <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-xl md:text-2xl font-black border-b-4 border-black pb-1 hover:translate-x-2 transition-transform will-change-transform">
                  <Github size={24} /> GitHub
                </a>
              )}
              {data?.socials?.leetcode && (
                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-xl md:text-2xl font-black border-b-4 border-black pb-1 hover:translate-x-2 transition-transform will-change-transform">
                  <LeetCodeIcon className="w-8 h-8 fill-current" /> LeetCode
                </a>
              )}
           </div>
           <p suppressHydrationWarning className="mt-32 text-[10px] font-black uppercase tracking-[0.5em] opacity-40">
             © {new Date().getFullYear()} {data?.name || "DEVELOPER"} {"//"} DEPLOYED_BY_
           </p>
        </div>
      </footer>

    </div>
  );
}
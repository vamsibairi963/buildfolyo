"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { motion } from "framer-motion";
import { FileText, Github, ExternalLink, Mail, Linkedin, Globe } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// Removed formatUrl dependency to ensure it runs cleanly; added inline formatter
const safeFormatUrl = (url: string) => {
   if (!url) return "#";
   return url.startsWith("http") ? url : `https://${url}`;
};

export default function ExecutiveSheetTemplate({ data }: { data: PortfolioData }) {
   const mounted = useMounted();

   // Prevent Hydration Errors

   const dateStr = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
   }).toUpperCase();

   if (!mounted) return null;

   return (
      <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white pb-24">

         {/* --- TOP FILING HEADER --- */}
         <header className="w-full border-b border-zinc-200 px-6 py-4 flex justify-between items-center text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase">
            <span>Document Ref: {data?.name?.substring(0, 3).toUpperCase() || "USR"}-{new Date().getFullYear()}</span>
            <span className="hidden sm:block">Status: Verified Professional</span>
            <div className="flex items-center gap-4">
               <span>{dateStr}</span>
               {(data?.socials?.resume || data?.resumeUrl) && (
                  <a href={safeFormatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-black text-white px-3 py-1.5 rounded hover:bg-zinc-800 transition-colors">
                     <FileText size={12} />
                     RESUME
                  </a>
               )}
            </div>
         </header>

         <main className="max-w-4xl mx-auto px-6 pt-20">

            {/* --- SECTION 1: IDENTITY --- */}
            {(data?.name || data?.role || data?.bio) && (
               <section className="mb-20">
                  <motion.div
                     initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                     className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b-2 border-zinc-900 pb-10"
                  >
                     <div className="space-y-2">
                        <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-black">
                           {data?.name || "Candidate Name"}
                        </h1>
                        <p className="text-xl md:text-2xl text-zinc-500 font-medium tracking-tight">
                           {data?.role || "Software Engineer"}
                        </p>
                     </div>

                     <div className="flex flex-wrap gap-4">
                        {data?.socials?.github && (
                           <a href={safeFormatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="p-3 border border-zinc-200 rounded-full hover:bg-zinc-900 hover:text-white transition-all duration-300">
                              <Github size={20} />
                           </a>
                        )}
                        {data?.socials?.linkedin && (
                           <a href={safeFormatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="p-3 border border-zinc-200 rounded-full hover:bg-zinc-900 hover:text-white transition-all duration-300">
                              <Linkedin size={20} />
                           </a>
                        )}
                        {data?.email && (
                           <a href={`mailto:${data.email}`} className="p-3 border border-zinc-200 rounded-full hover:bg-zinc-900 hover:text-white transition-all duration-300">
                              <Mail size={20} />
                           </a>
                        )}
                        {data?.socials?.leetcode && (
                           <a href={safeFormatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="p-3 border border-zinc-200 rounded-full hover:bg-zinc-900 hover:text-white hover:border-yellow-400 transition-all duration-300 group">
                              <LeetCodeIcon className="w-5 h-5 group-hover:fill-current" />
                           </a>
                        )}
                     </div>
                  </motion.div>

                  {data?.bio && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-10">
                       <div className="md:col-span-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
                          01 // Summary
                       </div>
                       <div className="md:col-span-8 text-lg leading-relaxed text-zinc-700">
                          {data.bio}
                       </div>
                    </div>
                  )}
               </section>
            )}

            {/* --- SECTION 2: CORE COMPETENCIES (Skills) --- */}
            {data?.skills?.length > 0 && (
               <section className="mb-20 pt-10 border-t border-zinc-100">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                     <div className="md:col-span-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
                        02 // Technical Stack
                     </div>
                     <div className="md:col-span-8 flex flex-wrap gap-x-12 gap-y-6">
                        {data.skills.map((skill: string, i: number) => (
                           <div key={i} className="group flex flex-col gap-1 cursor-default">
                              <span className="text-sm font-bold text-zinc-400 group-hover:text-zinc-900 transition-colors">{(i + 1).toString().padStart(2, '0')}</span>
                              <span className="text-xl font-medium tracking-tight">{skill}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </section>
            )}

            {/* --- SECTION 3: PROJECT ARCHIVE --- */}
            {data?.projects?.length > 0 && (
               <section className="mb-20 pt-10 border-t border-zinc-100">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                     <div className="md:col-span-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
                        03 // Selected Works
                     </div>
                     <div className="md:col-span-8 space-y-16">
                        {data.projects.map((project, i: number) => (
                           <motion.div
                              key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                              className="group flex flex-col gap-4 will-change-opacity"
                           >
                              <div className="flex justify-between items-start">
                                 <h3 className="text-3xl font-light tracking-tighter group-hover:text-zinc-500 transition-colors">{project.title}</h3>
                                 <div className="flex gap-4">
                                    {project.github && <a href={safeFormatUrl(project.github)} target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-zinc-900 transition-colors"><Github size={18} /></a>}
                                    {project.link && <a href={safeFormatUrl(project.link)} target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-zinc-900 transition-colors"><ExternalLink size={18} /></a>}
                                 </div>
                              </div>
                              <p className="text-zinc-500 leading-relaxed text-base max-w-xl">{project.desc}</p>
                              
                              {project.tech && project.tech.length > 0 && (
                                <div className="flex flex-wrap gap-3">
                                   {project.tech.map((t: string, j: number) => (
                                      <span key={j} className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 border border-zinc-200 px-2 py-1">
                                         {t}
                                      </span>
                                   ))}
                                </div>
                              )}
                           </motion.div>
                        ))}
                     </div>
                  </div>
               </section>
            )}

            {/* --- SECTION 4: HISTORY --- */}
            {data?.experience?.length > 0 && (
               <section className="mb-20 pt-10 border-t border-zinc-100">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                     <div className="md:col-span-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
                        04 // Experience
                     </div>
                     <div className="md:col-span-8 space-y-12">
                        {data.experience.map((job, i: number) => (
                           <div key={i} className="flex flex-col gap-2">
                              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1">
                                 <h4 className="text-xl font-bold">{job.role}</h4>
                                 <span className="text-xs font-mono text-zinc-400">{job.duration}</span>
                              </div>
                              <p className="text-zinc-500 font-medium italic">{job.company}</p>
                              {job.description && (
                                <p className="text-sm text-zinc-600 leading-relaxed mt-2">{job.description}</p>
                              )}
                           </div>
                        ))}
                     </div>
                  </div>
               </section>
            )}

            {/* --- SECTION 5: EDUCATION --- */}
            {data?.education?.length > 0 && (
               <section className="pt-10 border-t border-zinc-100">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                     <div className="md:col-span-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
                        05 // Academic Record
                     </div>
                     <div className="md:col-span-8 space-y-8">
                        {data.education.map((edu, i: number) => (
                           <div key={i} className="flex flex-col gap-1">
                              <h4 className="text-xl font-medium tracking-tight text-zinc-900">{edu.degree}</h4>
                              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1">
                                 <span className="text-sm text-zinc-500 italic">{edu.school}</span>
                                 {(edu.duration || edu.year) && <span className="text-xs font-mono text-zinc-400">{(edu.duration || edu.year)}</span>}
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </section>
            )}

         </main>

         {/* --- MINIMAL FOOTER --- */}
         <footer className="mt-32 border-t border-zinc-100 py-12 px-6 flex flex-col items-center">
            <div className="flex items-center gap-2 text-zinc-300 mb-4">
               <Globe size={14} />
               <span className="text-[10px] font-bold uppercase tracking-widest">Global Access Available</span>
            </div>
            <p className="text-xs text-zinc-400 font-medium uppercase tracking-[0.2em]">
               © {new Date().getFullYear()} {data?.name || "User"} Portfolio System
            </p>
         </footer>

      </div>
   );
}
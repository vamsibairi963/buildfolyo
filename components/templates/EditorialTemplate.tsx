"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function EditorialTemplate({ data }: { data: any }) {
  // 1. HYDRATION GUARD: Ensures server and client HTML match perfectly
  const [mounted, setMounted] = useState(false);
  const [currentYear, setCurrentYear] = useState("");

  useEffect(() => {
    setMounted(true);
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  if (!mounted || !data) return null;

  // 2. STRICT EXISTENCE CHECKS: Completely remove sections if no data exists
  const hasProjects = data.projects && data.projects.length > 0;
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-serif selection:bg-[#1A1A1A] selection:text-white overflow-x-hidden">
      
      {/* --- MAGAZINE MASTHEAD --- */}
      <header className="px-6 md:px-12 py-8 border-b border-[#1A1A1A] flex justify-between items-center font-sans text-[10px] font-bold uppercase tracking-[0.4em]">
        <span>Issue No. 01 // {currentYear}</span>
        <span className="hidden md:block">The Digital Architect Edition</span>
        <div className="flex gap-6 items-center">
           {data?.socials?.leetcode && (
             <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity flex items-center gap-1.5">
               <LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode
             </a>
           )}
           {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">LinkedIn</a>}
           {data?.email && <a href={`mailto:${data.email}`} className="hover:opacity-50 transition-opacity">Contact</a>}
        </div>
      </header>

      <main>
        {/* --- HERO SECTION --- */}
        <section className="px-6 md:px-12 pt-20 pb-32 border-b border-[#1A1A1A]">
          <div className="max-w-[1600px] mx-auto">
            <motion.h1 
              initial={{ y: 40, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[18vw] md:text-[14vw] font-black uppercase tracking-tighter leading-[0.8] mb-12"
            >
              {data?.name?.split(' ')[0] || "Creative"} <br />
              <span className="italic font-light lowercase tracking-normal pr-4 ml-[5vw]">{data?.name?.split(' ').slice(1).join(' ') || "Force"}</span>
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mt-20">
               <div className="md:col-span-4 border-l-2 border-[#1A1A1A] pl-6 py-2">
                  <p className="font-sans text-xs font-bold uppercase tracking-widest mb-4">The Profile</p>
                  <p className="text-2xl font-medium leading-tight tracking-tight">
                    {data?.bio || "A study in technical precision and aesthetic harmony."}
                  </p>
               </div>
               <div className="md:col-span-3 font-sans text-[11px] font-bold uppercase tracking-widest space-y-2">
                  <p className="text-gray-400">Current Discipline</p>
                  <p>{data?.role || "Software Engineer"}</p>
               </div>
               <div className="md:col-span-5 flex justify-end">
                  <div className="w-full h-[400px] bg-zinc-200 flex items-center justify-center text-4xl font-black text-white bg-[#1A1A1A] uppercase tracking-tighter shadow-sm">
                     {data?.name?.charAt(0) || "D"}
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* --- HORIZONTAL PROJECT GALLERY (COMPACT SIZE) --- */}
        {hasProjects && (
          <section className="py-24 border-b border-[#1A1A1A]">
             <div className="px-6 md:px-12 mb-12 flex justify-between items-end">
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Archive.</h2>
                <div className="font-sans text-[9px] font-bold uppercase tracking-widest text-gray-400 pb-1">
                   Explore Collection ({data.projects.length})
                </div>
             </div>

             <div className="flex overflow-x-auto scrollbar-none snap-x snap-mandatory px-6 md:px-12 gap-4 md:gap-8 pb-10">
                {data.projects.map((project: any, i: number) => (
                  <div key={i} className="snap-center shrink-0 w-[70vw] md:w-[28vw] group cursor-pointer">
                    <div className="aspect-[3/4] bg-zinc-100 mb-6 overflow-hidden relative border border-[#1A1A1A]/5 shadow-sm">
                        <div className="absolute inset-0 bg-[#1A1A1A] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 p-8 text-center">
                           <p className="text-base font-medium italic leading-relaxed">{project.desc}</p>
                        </div>
                        <div className="w-full h-full flex items-center justify-center text-6xl font-black text-[#1A1A1A]/5">
                           {i + 1}
                        </div>
                    </div>
                    <div className="flex justify-between items-start">
                       <div>
                          <p className="font-sans text-[8px] font-bold uppercase tracking-widest text-gray-400 mb-1">0{i + 1}</p>
                          <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter group-hover:underline decoration-1 underline-offset-4">{project.title}</h3>
                       </div>
                       <div className="flex gap-3 shrink-0 mt-1">
                          {project.link && (
                            <a href={project.link} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">
                              <ExternalLink size={16} />
                            </a>
                          )}
                          {project.github && (
                            <a href={project.github} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">
                              <Github size={16} />
                            </a>
                          )}
                       </div>
                    </div>
                  </div>
                ))}
                <div className="shrink-0 w-6 md:w-12"></div>
             </div>
          </section>
        )}

        {/* --- CAREER & ACADEMICS --- */}
        {(hasExperience || hasEducation) && (
          <section className="px-6 md:px-12 py-32 border-b border-[#1A1A1A]">
             <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-4">
                   <h2 className="text-xs font-sans font-black uppercase tracking-[0.5em] mb-8">Career & Academics</h2>
                   <p className="text-lg text-gray-500 italic">A documented timeline of professional endeavors and foundational learning.</p>
                </div>
                <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                   {hasExperience && (
                     <div className="space-y-12">
                       {data.experience.map((exp: any, i: number) => (
                         <div key={i}>
                           <h4 className="text-2xl font-bold tracking-tighter mb-1 uppercase">{exp.role}</h4>
                           <p className="font-sans text-[10px] font-bold uppercase text-gray-500 mb-4">{exp.company} // {exp.duration}</p>
                           <p className="text-gray-700 leading-relaxed text-sm">{exp.description || exp.desc}</p>
                         </div>
                       ))}
                     </div>
                   )}
                   {hasEducation && (
                     <div className="space-y-12">
                       {data.education.map((edu: any, i: number) => (
                         <div key={i}>
                           <h4 className="text-2xl font-bold tracking-tighter mb-1 uppercase">{edu.school || edu.institution}</h4>
                           <p className="font-sans text-[10px] font-bold uppercase text-[#1A1A1A]">{edu.degree}</p>
                           <p className="font-sans text-[9px] font-bold text-gray-400 tracking-widest">{edu.duration || edu.year}</p>
                         </div>
                       ))}
                     </div>
                   )}
                </div>
             </div>
          </section>
        )}

        {/* --- THE INDEX (Skills) --- */}
        {hasSkills && (
          <section className="px-6 md:px-12 py-32 border-b border-[#1A1A1A]">
             <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-4 text-xs font-sans font-black uppercase tracking-[0.5em]">The Technical Index</div>
                <div className="md:col-span-8">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
                      {data.skills.map((skill: string, i: number) => (
                        <div key={i} className="flex justify-between items-baseline border-b border-[#1A1A1A]/10 pb-2 group">
                           <span className="text-2xl font-bold tracking-tighter group-hover:italic transition-all">{skill}</span>
                           <span className="font-sans text-[9px] font-black text-gray-300">0{i + 1}</span>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </section>
        )}
      </main>

      {/* --- FOOTER: THE BACK PAGE --- */}
      <footer className="px-6 md:px-12 py-20 bg-[#1A1A1A] text-white">
         <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
            <a href={`mailto:${data.email}`} className="text-5xl md:text-8xl font-black uppercase tracking-tighter hover:italic transition-all">Let's Talk.</a>
            <div className="text-right font-sans text-[9px] font-bold uppercase tracking-widest leading-loose text-gray-400">
               <p>© {currentYear} {data.name}</p>
               <p>All Rights Reserved</p>
            </div>
         </div>
      </footer>
    </div>
  );
}
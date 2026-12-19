"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Linkedin, FileText } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon"; // Ensure this path matches your setup
import { formatUrl } from "@/lib/utils";

export default function BauhausTemplate({ data }: { data: PortfolioData }) {
  const hasProjects = data?.projects && data.projects.length > 0;
  const hasSkills = data?.skills && data.skills.length > 0;
  const hasExperience = data?.experience && data.experience.length > 0;
  const hasEducation = data?.education && data.education.length > 0;

  return (
    // Classic Bauhaus off-white/light gray base
    <div className="min-h-screen bg-[#F0F0F0] text-black font-sans selection:bg-yellow-400 overflow-x-hidden">
      
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-24 relative">
        
        {/* --- THE ARTISTIC HEADER --- */}
        <section className="relative mb-32 md:mb-48">
          {/* Background Decorative Shapes */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#E63946] rounded-full opacity-90" />
          <div className="absolute top-20 right-0 w-24 h-24 bg-[#457B9D] opacity-90" />
          
          <div className="relative z-10 border-b-8 border-black pb-12">
            <motion.h1 
              initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
              className="text-7xl md:text-[12rem] font-black uppercase tracking-tighter leading-[0.8] mb-8 break-words"
            >
              {data?.name?.split(' ')[0] || "DESIGN"}<br/>
              <span className="text-[#E63946]">{data?.name?.split(' ').slice(1).join(' ') || "DEV"}</span>
            </motion.h1>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
               <div className="text-xl md:text-3xl font-black uppercase bg-[#F1FAEE] border-4 border-black px-4 py-2 rotate-[-2deg] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                 {data?.role || "Software Engineer"}
               </div>
               <p className="max-w-md text-sm md:text-base font-bold leading-tight uppercase tracking-tight bg-white border-4 border-black p-4">
                 {data?.bio || "Form follows function. Engineering digital structures with mathematical harmony."}
               </p>
            </div>
          </div>
        </section>

        {/* --- PROFESSIONAL TRAJECTORY (Experience) --- */}
        {hasExperience && (
          <section className="mb-40">
            <div className="flex items-center gap-4 mb-16">
              <div className="w-8 h-8 bg-[#E63946] border-4 border-black rounded-full" />
              <h2 className="text-3xl font-black uppercase tracking-widest underline decoration-8 underline-offset-8">Trajectory</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {data.experience.map((exp, i: number) => (
                <div key={i} className="border-8 border-black p-8 bg-white relative hover:-translate-y-2 hover:-translate-x-2 transition-transform shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] group">
                  <div className="absolute -left-4 -top-4 w-8 h-8 bg-yellow-400 border-4 border-black group-hover:rotate-45 transition-transform" />
                  <h3 className="text-3xl font-black uppercase mb-2 text-black leading-none">{exp.role}</h3>
                  <h4 className="text-xl font-bold uppercase text-[#457B9D] mb-4">{exp.company}</h4>
                  <span className="inline-block bg-black text-white px-3 py-1 text-xs font-black uppercase mb-6">{exp.duration}</span>
                  <p className="text-sm font-bold uppercase tracking-wide text-black/80 border-t-4 border-black pt-4">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* --- GEOMETRIC PROJECT GRID --- */}
        {hasProjects && (
          <section className="mb-40">
             <div className="flex items-center gap-4 mb-16">
                <div className="w-8 h-8 bg-[#457B9D] border-4 border-black" />
                <h2 className="text-3xl font-black uppercase tracking-widest underline decoration-8 underline-offset-8">The Archive</h2>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {data.projects.map((project, i: number) => {
                  const shapes = ["rounded-none", "rounded-full", "rounded-tr-[100px] rounded-bl-[100px]"];
                  const colors = ["bg-[#457B9D]", "bg-[#E63946]", "bg-yellow-400"];
                  
                  return (
                    <motion.div 
                      key={i} whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                      className={`aspect-square ${shapes[i % 3]} ${colors[i % 3]} border-8 border-black p-8 flex flex-col justify-center items-center text-center group transition-transform will-change-transform relative overflow-hidden`}
                    >
                      <div className="relative z-10 bg-white/90 border-4 border-black p-6 backdrop-blur-sm w-full h-full flex flex-col justify-center items-center">
                        <h3 className="text-2xl font-black uppercase leading-none mb-4 text-black">{project.title}</h3>
                        <p className="text-xs font-bold uppercase tracking-widest text-black/70 mb-6 line-clamp-3">
                          {project.desc}
                        </p>
                        <div className="flex justify-center gap-4 mt-auto">
                          {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="p-3 bg-black text-white hover:bg-yellow-400 hover:text-black hover:-translate-y-1 transition-all border-2 border-transparent hover:border-black"><ExternalLink size={20}/></a>}
                          {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="p-3 bg-black text-white hover:bg-yellow-400 hover:text-black hover:-translate-y-1 transition-all border-2 border-transparent hover:border-black"><Github size={20}/></a>}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
             </div>
          </section>
        )}

        {/* --- ACADEMIC FOUNDATION (Education) --- */}
        {hasEducation && (
          <section className="mb-40">
            <div className="flex items-center gap-4 mb-16">
              <div className="w-8 h-8 bg-black rotate-45" />
              <h2 className="text-3xl font-black uppercase tracking-widest underline decoration-8 underline-offset-8">Foundation</h2>
            </div>
            <div className="space-y-8">
              {data.education.map((edu, i: number) => (
                <div key={i} className="flex flex-col md:flex-row border-8 border-black bg-white group hover:bg-[#F1FAEE] transition-colors">
                  <div className="bg-[#457B9D] p-6 flex flex-col justify-center items-center border-b-8 md:border-b-0 md:border-r-8 border-black md:w-1/3">
                     <span className="text-white font-black text-xl text-center uppercase">{edu.duration}</span>
                  </div>
                  <div className="p-8 md:w-2/3">
                    <h3 className="text-2xl font-black uppercase mb-2">{edu.degree}</h3>
                    <h4 className="text-lg font-bold uppercase text-[#E63946]">{(edu.school || edu.institution)}</h4>
                    {edu.description && <p className="mt-4 text-sm font-bold uppercase tracking-wide border-t-4 border-black pt-4 inline-block">{edu.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* --- THE COMPONENT STACK (Skills) --- */}
        {hasSkills && (
          <section className="mb-40 grid grid-cols-1 lg:grid-cols-12 gap-12">
             <div className="lg:col-span-4 flex flex-col gap-4">
                <div className="w-full h-24 bg-[#E63946] border-4 border-black" />
                <div className="w-full h-24 bg-[#457B9D] border-4 border-black rounded-full" />
                <div className="w-full h-24 bg-yellow-400 border-4 border-black skew-x-[-20deg]" />
             </div>
             
             <div className="lg:col-span-8">
                <h3 className="text-4xl font-black uppercase mb-12 border-b-8 border-black inline-block">Technical Elements</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                   {data.skills.map((skill: string, i: number) => (
                     <div key={i} className="p-4 border-4 border-black font-black uppercase text-sm hover:translate-x-2 hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all bg-white cursor-default text-center">
                        {skill}
                     </div>
                   ))}
                </div>
             </div>
          </section>
        )}

      </main>

      {/* --- STARK FOOTER --- */}
      <footer className="bg-black text-white py-24 px-6 overflow-hidden relative border-t-8 border-yellow-400">
         <div className="absolute top-0 right-0 w-64 h-64 bg-[#E63946] translate-x-32 -translate-y-32 rotate-45" />
         
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-end gap-12 relative z-10">
            <div className="w-full md:w-auto">
               <p className="text-xs font-bold uppercase tracking-[0.5em] mb-8 text-yellow-400">Initialize Contact</p>
               <a href={`mailto:${data.email}`} className="text-4xl md:text-7xl font-black uppercase tracking-tighter hover:text-yellow-400 transition-colors block mb-12">
                  Send_Email.
               </a>
               
               {/* Social Block */}
               <div className="flex flex-wrap gap-4">
                 {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="p-4 bg-white text-black hover:bg-[#457B9D] hover:text-white transition-colors border-4 border-white font-black"><Linkedin size={24} /></a>}
                 {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="p-4 bg-white text-black hover:bg-[#E63946] hover:text-white transition-colors border-4 border-white font-black"><Github size={24} /></a>}
                 {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="p-4 bg-white text-black hover:bg-yellow-400 transition-colors border-4 border-white font-black"><LeetCodeIcon className="w-6 h-6" /></a>}
                 {(data?.socials?.resume || data?.resumeUrl) && <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="p-4 bg-transparent text-white hover:bg-white hover:text-black transition-colors border-4 border-white font-black"><FileText size={24} /></a>}
               </div>
            </div>

            <div className="text-left md:text-right text-xs font-black uppercase tracking-widest leading-loose text-white/60">
               <p suppressHydrationWarning>© {new Date().getFullYear()} {data.name}</p>
               <p>Staatliche Bauhaus Architecture</p>
            </div>
         </div>
      </footer>
    </div>
  );
}
"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Mail, Linkedin, Globe } from "lucide-react";

export default function DailyDeveloperTemplate({ data }: { data: any }) {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    // Aged paper background color. Extremely lightweight on mobile.
    <div className="min-h-screen bg-[#F4F1EA] text-[#1A1A1A] font-serif p-4 md:p-8 selection:bg-[#1A1A1A] selection:text-[#F4F1EA]">
      
      <div className="max-w-6xl mx-auto border-t-4 border-b-4 border-[#1A1A1A] py-8 md:py-12">
        
        {/* --- NEWSPAPER MASTHEAD --- */}
        <header className="text-center mb-12 border-b-2 border-[#1A1A1A] pb-8">
          <div className="flex justify-between items-center text-[10px] md:text-xs font-sans font-bold uppercase tracking-[0.3em] mb-6 border-b border-[#1A1A1A]/20 pb-2">
            <span>Vol. LXIV ... No. 32,854</span>
            <span className="hidden md:block">The Professional Identity Gazette</span>
            <span>{today}</span>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-9xl font-black uppercase tracking-tighter mb-4 will-change-transform"
          >
            {data?.name || "THE DEVELOPER"}
          </motion.h1>
          
          <div className="flex justify-center items-center gap-4 text-xl md:text-3xl italic font-medium border-y-2 border-[#1A1A1A] py-3">
            "{data?.role || "Engineering Visionary"} Shakes Up Industry Standards"
          </div>
        </header>

        {/* --- MAIN PAGE CONTENT --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* LEFT COLUMN: THE EDITORIAL (Bio) */}
          <section className="md:col-span-4 border-r-0 md:border-r border-[#1A1A1A]/30 pr-0 md:pr-8">
            <h2 className="text-xs font-sans font-black uppercase tracking-widest mb-6 bg-[#1A1A1A] text-[#F4F1EA] inline-block px-2 py-1">
              Lead Editorial
            </h2>
            <div className="space-y-6">
               <p className="text-xl leading-snug font-bold first-letter:text-6xl first-letter:font-black first-letter:mr-3 first-letter:float-left">
                 {data?.bio || "In a dramatic move that has captured the attention of top-tier recruiters globally, this engineer has unveiled a new standard for web performance."}
               </p>
               <div className="w-full h-px bg-[#1A1A1A]/20"></div>
               
               {/* Contact Links as "Classifieds" */}
               <div className="space-y-4 pt-4">
                  <h3 className="text-sm font-sans font-black uppercase underline decoration-2 underline-offset-4">Dispatch Channels:</h3>
                  <div className="flex flex-col gap-2 font-sans font-bold text-sm">
                    {data?.email && (
                      <a href={`mailto:${data.email}`} className="hover:line-through flex items-center gap-2">
                        <Mail size={14} /> {data.email}
                      </a>
                    )}
                    {data?.socials?.github && (
                      <a href={data.socials.github} target="_blank" className="hover:line-through flex items-center gap-2">
                        <Github size={14} /> GITHUB.COM/ARCHIVE
                      </a>
                    )}
                    {data?.socials?.linkedin && (
                      <a href={data.socials.linkedin} target="_blank" className="hover:line-through flex items-center gap-2">
                        <Linkedin size={14} /> LINKEDIN.COM/IN/PRO
                      </a>
                    )}
                  </div>
               </div>
            </div>
          </section>

          {/* MIDDLE COLUMN: PROJECT REPORTS */}
          <section className="md:col-span-5 space-y-12">
             <h2 className="text-xs font-sans font-black uppercase tracking-widest mb-6 border-b-2 border-[#1A1A1A] pb-1">
               Special Report: Major Deployments
             </h2>
             
             {data?.projects?.map((project: any, i: number) => (
               <article key={i} className="group cursor-default pb-8 border-b border-[#1A1A1A]/10 last:border-0">
                  <p className="text-[10px] font-sans font-bold text-gray-500 uppercase mb-2">Issue #{400 + i} // Built with {project.tech?.[0] || "Code"}</p>
                  <h3 className="text-3xl font-black leading-none mb-4 group-hover:underline decoration-4 underline-offset-4 transition-all">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6 italic">
                    "{project.desc}"
                  </p>
                  <div className="flex items-center gap-6">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[10px] font-sans font-black uppercase border-2 border-[#1A1A1A] px-2 py-1 hover:bg-[#1A1A1A] hover:text-[#F4F1EA] transition-all">
                        Live Site <ExternalLink size={10} />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="text-[10px] font-sans font-black uppercase underline decoration-2 underline-offset-2">
                        View Source
                      </a>
                    )}
                  </div>
               </article>
             ))}
          </section>

          {/* RIGHT COLUMN: RECAP & SKILLS */}
          <section className="md:col-span-3 bg-[#1A1A1A]/5 p-6 border border-[#1A1A1A]/10">
             <h2 className="text-xs font-sans font-black uppercase tracking-widest mb-8 text-center border-b border-[#1A1A1A] pb-2">
               Technical Statistics
             </h2>
             
             {/* Skills as "Market Data" */}
             <div className="space-y-6">
                {data?.skills?.map((skill: string, i: number) => (
                  <div key={i} className="flex flex-col gap-1">
                     <div className="flex justify-between items-end">
                        <span className="text-sm font-black uppercase leading-none">{skill}</span>
                        <span className="text-[10px] font-sans font-bold text-green-700 leading-none">▲ {80 + (i * 2)}%</span>
                     </div>
                     <div className="w-full h-[2px] bg-[#1A1A1A]/10 mt-1">
                        <motion.div 
                          initial={{ width: 0 }} whileInView={{ width: `${80 + (i * 2)}%` }}
                          className="h-full bg-[#1A1A1A] will-change-transform"
                        />
                     </div>
                  </div>
                ))}
             </div>

             {/* Experience as "Briefs" */}
             <div className="mt-12 pt-8 border-t-4 border-double border-[#1A1A1A]/30">
                <h3 className="text-xs font-sans font-black uppercase mb-6">Career Briefs</h3>
                <div className="space-y-6">
                   {data?.experience?.map((job: any, i: number) => (
                     <div key={i} className="text-xs leading-tight">
                        <span className="font-black uppercase">{job.role}</span>
                        <span className="mx-2 text-gray-500 font-sans tracking-tighter">({job.duration})</span>
                        <p className="mt-2 text-gray-600 border-l-2 border-[#1A1A1A]/10 pl-2">{job.company}</p>
                     </div>
                   ))}
                </div>
             </div>
          </section>

        </div>

        {/* --- FOOTER QUOTE --- */}
        <footer className="mt-16 pt-8 border-t-2 border-[#1A1A1A] flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="text-[10px] font-sans font-bold uppercase tracking-[0.4em] text-center md:text-left">
             © {new Date().getFullYear()} {data?.name || "DEVELOPER"} EXCLUSIVE ... WORLDWIDE DISTRIBUTION
           </div>
           <div className="flex items-center gap-2">
              <Globe size={16} />
              <span className="text-sm font-bold italic underline decoration-1 underline-offset-4">Read full profile at devdeck.com</span>
           </div>
        </footer>

      </div>
    </div>
  );
}
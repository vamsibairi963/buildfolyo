"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, ExternalLink, Mail, Instagram, Linkedin } from "lucide-react";

export default function EditorialTemplate({ data }: { data: any }) {
  const currentYear = new Date().getFullYear();

  return (
    // Off-white paper background for that premium physical feel
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-serif selection:bg-[#1A1A1A] selection:text-white overflow-x-hidden">
      
      {/* --- MAGAZINE MASTHEAD --- */}
      <header className="px-6 md:px-12 py-8 border-b border-[#1A1A1A] flex justify-between items-center font-sans text-[10px] font-bold uppercase tracking-[0.4em]">
        <span>Issue No. 01 // {currentYear}</span>
        <span className="hidden md:block">The Digital Architect Edition</span>
        <div className="flex gap-6">
           {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" className="hover:opacity-50 transition-opacity">LinkedIn</a>}
           {data?.email && <a href={`mailto:${data.email}`} className="hover:opacity-50 transition-opacity">Contact</a>}
        </div>
      </header>

      <main>
        {/* --- HERO SECTION: THE COVER STORY --- */}
        <section className="px-6 md:px-12 pt-20 pb-32 border-b border-[#1A1A1A]">
          <div className="max-w-[1600px] mx-auto">
            <motion.h1 
              initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[18vw] md:text-[14vw] font-black uppercase tracking-tighter leading-[0.8] mb-12 will-change-transform"
            >
              {data?.name?.split(' ')[0] || "Creative"} <br />
              <span className="italic font-light lowercase tracking-normal pr-4 ml-[5vw]">{data?.name?.split(' ')[1] || "Force"}</span>
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mt-20">
               <div className="md:col-span-4 border-l-2 border-[#1A1A1A] pl-6 py-2">
                  <p className="font-sans text-xs font-bold uppercase tracking-widest mb-4">The Profile</p>
                  <p className="text-2xl font-medium leading-tight tracking-tight">
                    {data?.bio || "A study in technical precision and aesthetic harmony. Redefining the digital landscape one pixel at a time."}
                  </p>
               </div>
               <div className="md:col-span-3 font-sans text-[11px] font-bold uppercase tracking-widest space-y-2">
                  <p className="text-gray-400">Current Discipline</p>
                  <p>{data?.role || "Software Engineer"}</p>
                  <p className="pt-6 text-gray-400">Availability</p>
                  <p>Worldwide / Remote</p>
               </div>
               <div className="md:col-span-5 flex justify-end">
                  <div className="w-full h-[400px] bg-zinc-200 grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden group">
                     {/* Replace with data.image later */}
                     <div className="w-full h-full flex items-center justify-center text-4xl font-black text-white bg-[#1A1A1A]/10 uppercase tracking-tighter">
                        {data?.name?.charAt(0)}
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* --- HORIZONTAL PROJECT GALLERY --- */}
        {data?.projects?.length > 0 && (
          <section className="py-32 border-b border-[#1A1A1A]">
             <div className="px-6 md:px-12 mb-16 flex justify-between items-end">
                <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter">Archive.</h2>
                <div className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 pb-2">
                   Scroll to Explore ({data.projects.length})
                </div>
             </div>

             {/* OPTIMIZED: Native horizontal snap scroll */}
             <div className="flex overflow-x-auto scrollbar-none snap-x snap-mandatory px-6 md:px-12 gap-6 md:gap-12 pb-10">
                {data.projects.map((project: any, i: number) => (
                  <div key={i} className="snap-center shrink-0 w-[85vw] md:w-[45vw] group cursor-pointer">
                    <div className="aspect-[4/5] bg-zinc-100 mb-8 overflow-hidden relative border border-[#1A1A1A]/5">
                        <div className="absolute inset-0 bg-[#1A1A1A] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 p-12 text-center">
                           <p className="text-xl font-medium italic leading-relaxed">{project.desc}</p>
                        </div>
                        <div className="w-full h-full flex items-center justify-center text-9xl font-black text-[#1A1A1A]/5 uppercase">
                           {i + 1}
                        </div>
                    </div>
                    <div className="flex justify-between items-start">
                       <div>
                          <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Project 0{i + 1}</p>
                          <h3 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter group-hover:underline decoration-2 underline-offset-8 transition-all">{project.title}</h3>
                       </div>
                       <div className="flex gap-4">
                          {project.link && <a href={project.link} target="_blank" className="hover:scale-110 transition-transform"><ExternalLink size={20} /></a>}
                          {project.github && <a href={project.github} target="_blank" className="hover:scale-110 transition-transform"><Github size={20} /></a>}
                       </div>
                    </div>
                  </div>
                ))}
                {/* Spacer for end of scroll */}
                <div className="shrink-0 w-6 md:w-12"></div>
             </div>
          </section>
        )}

        {/* --- THE INDEX (Skills) --- */}
        {data?.skills?.length > 0 && (
          <section className="px-6 md:px-12 py-32 border-b border-[#1A1A1A]">
             <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-4">
                   <h2 className="text-xs font-sans font-black uppercase tracking-[0.5em] mb-8">The Technical Index</h2>
                </div>
                <div className="md:col-span-8">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-20 gap-y-8">
                      {data.skills.map((skill: string, i: number) => (
                        <div key={i} className="flex justify-between items-baseline border-b border-[#1A1A1A]/10 pb-4 group cursor-default">
                           <span className="text-4xl font-bold tracking-tighter group-hover:italic transition-all">{skill}</span>
                           <span className="font-sans text-[10px] font-black uppercase text-gray-300 group-hover:text-[#1A1A1A] transition-colors">0{i + 1}</span>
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
            <div>
               <p className="text-[10px] font-sans font-bold uppercase tracking-[0.5em] text-gray-500 mb-8">Inquiries</p>
               <a href={`mailto:${data.email}`} className="text-5xl md:text-8xl font-black uppercase tracking-tighter hover:italic transition-all">
                  Let's Talk.
               </a>
            </div>
            <div className="text-right font-sans text-[10px] font-bold uppercase tracking-widest leading-loose">
               <p>© {currentYear} {data.name}</p>
               <p>All Rights Reserved</p>
               <p>Designed on DevDeck</p>
            </div>
         </div>
      </footer>

    </div>
  );
}
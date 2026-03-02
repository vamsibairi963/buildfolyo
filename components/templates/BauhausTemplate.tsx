"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Mail, Circle, Square, Triangle } from "lucide-react";

export default function BauhausTemplate({ data }: { data: any }) {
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
              className="text-7xl md:text-[12rem] font-black uppercase tracking-tighter leading-[0.8] mb-8"
            >
              {data?.name?.split(' ')[0] || "DESIGN"}<br/>
              <span className="text-[#E63946]">{data?.name?.split(' ')[1] || "DEV"}</span>
            </motion.h1>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
               <div className="text-xl md:text-3xl font-black uppercase bg-[#F1FAEE] border-4 border-black px-4 py-2 rotate-[-2deg]">
                 {data?.role || "Software Engineer"}
               </div>
               <p className="max-w-md text-sm md:text-base font-bold leading-tight uppercase tracking-tight">
                 {data?.bio || "Form follows function. Engineering digital structures with mathematical harmony."}
               </p>
            </div>
          </div>
        </section>

        {/* --- GEOMETRIC PROJECT GRID --- */}
        <section className="mb-40">
           <div className="flex items-center gap-4 mb-20">
              <div className="w-8 h-8 bg-yellow-400 border-4 border-black" />
              <h2 className="text-2xl font-black uppercase tracking-widest underline decoration-8 underline-offset-8">The Archive</h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {data?.projects?.map((project: any, i: number) => {
                // Alternate shapes for projects
                const shapes = [
                  "rounded-none", // Square
                  "rounded-full", // Circle
                  "rounded-tr-[100px]" // Abstract
                ];
                const colors = ["bg-[#457B9D]", "bg-[#E63946]", "bg-[#A8DADC]"];
                
                return (
                  <motion.div 
                    key={i} whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                    className={`aspect-square ${shapes[i % 3]} ${colors[i % 3]} border-8 border-black p-8 flex flex-col justify-center items-center text-center group transition-transform will-change-transform relative overflow-hidden`}
                  >
                    <div className="relative z-10">
                      <h3 className="text-2xl font-black uppercase leading-none mb-4 text-black">{project.title}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-black/60 mb-6 line-clamp-3 px-4">
                        {project.desc}
                      </p>
                      <div className="flex justify-center gap-4">
                        {project.link && <a href={project.link} className="p-2 bg-black text-white hover:bg-yellow-400 hover:text-black transition-colors"><ExternalLink size={16}/></a>}
                        {project.github && <a href={project.github} className="p-2 bg-black text-white hover:bg-yellow-400 hover:text-black transition-colors"><Github size={16}/></a>}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
           </div>
        </section>

        {/* --- THE COMPONENT STACK (Skills) --- */}
        <section className="mb-40 grid grid-cols-1 lg:grid-cols-12 gap-12">
           <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="w-full h-24 bg-[#E63946] border-4 border-black" />
              <div className="w-full h-24 bg-[#457B9D] border-4 border-black rounded-full" />
              <div className="w-full h-24 bg-yellow-400 border-4 border-black skew-x-[-20deg]" />
           </div>
           
           <div className="lg:col-span-8">
              <h3 className="text-4xl font-black uppercase mb-12 border-b-8 border-black inline-block">Technical Elements</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                 {data?.skills?.map((skill: string, i: number) => (
                   <div key={i} className="p-4 border-4 border-black font-black uppercase text-sm hover:translate-x-2 hover:-translate-y-2 hover:shadow-[8px_8px_0px_black] transition-all bg-white cursor-default">
                      {skill}
                   </div>
                 ))}
              </div>
           </div>
        </section>

      </main>

      {/* --- STARK FOOTER --- */}
      <footer className="bg-black text-white py-24 px-6 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-[#E63946] translate-x-32 -translate-y-32 rotate-45" />
         
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-end gap-12 relative z-10">
            <div>
               <p className="text-xs font-bold uppercase tracking-[0.5em] mb-8 text-gray-500">Initialize Contact</p>
               <a href={`mailto:${data.email}`} className="text-5xl md:text-8xl font-black uppercase tracking-tighter hover:text-yellow-400 transition-colors">
                  Send_Email.
               </a>
            </div>
            <div className="text-right text-[10px] font-black uppercase tracking-widest leading-loose">
               <p>© {new Date().getFullYear()} {data.name}</p>
               <p>Staatliche Bauhaus Architecture</p>
            </div>
         </div>
      </footer>
    </div>
  );
}
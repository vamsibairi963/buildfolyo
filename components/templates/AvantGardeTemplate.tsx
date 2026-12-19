"use client";
import type { PortfolioData } from "@/types/portfolio";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AvantGardeNavbar from "@/components/portfolio-blocks/Navbars/AvantGardeNavbar";
import AvantGardeFooter from "@/components/portfolio-blocks/Footers/AvantGardeFooter";
import { ArrowUpRight } from "lucide-react";

export default function AvantGardeTemplate({ data }: { data: PortfolioData }) {
  // Tie animations to the scroll of the page
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Kinetic Typography Math: Text moves horizontally as you scroll down
  const textXLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const textXRight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="min-h-screen bg-[#EBE9E0] text-[#111111] font-sans selection:bg-[#FF4500] selection:text-white" ref={containerRef}>
      
      {/* 1. NAV BLOCK */}
      <AvantGardeNavbar data={data} />

      {/* 🌟 2. KINETIC SCROLL HERO 🌟 */}
      <section id="about" className="h-screen flex flex-col justify-center overflow-hidden relative border-b border-black/10">
        
        {/* OPTIMIZATION: Scaled down blur for mobile GPUs, kept massive blur for desktop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-[#FF4500]/10 rounded-full blur-[50px] md:blur-[80px] pointer-events-none"></div>

        <div className="w-full flex flex-col items-center justify-center whitespace-nowrap">
          {/* OPTIMIZATION: will-change-transform forces GPU to handle the sliding text */}
          <motion.h1 style={{ x: textXLeft }} className="text-[18vw] font-black uppercase tracking-tighter leading-[0.85] text-[#111111] will-change-transform">
            {data?.name?.split(" ")[0] || "CREATIVE"}
          </motion.h1>
          
          {/* Middle fixed text & bio */}
          <div className="w-full max-w-2xl mx-auto px-6 py-8 text-center relative z-10 flex flex-col items-center gap-6">
             <div className="w-16 h-16 rounded-full bg-[#FF4500] text-white flex items-center justify-center font-bold text-xs uppercase tracking-widest animate-[spin_10s_linear_infinite] will-change-transform">
                {data?.role ? data.role.slice(0, 4) : "PRO"}
             </div>
             <p className="text-xl md:text-2xl font-medium text-gray-700 leading-snug whitespace-normal">
               {data?.bio || "Shaping digital narratives through code and canvas. An independent studio dedicated to the art of the web."}
             </p>
          </div>

          {/* OPTIMIZATION: will-change-transform added here too */}
          <motion.h1 style={{ x: textXRight, WebkitTextStroke: "2px #111111" }} className="text-[18vw] font-black uppercase tracking-tighter leading-[0.85] text-transparent will-change-transform">
            {data?.name?.split(" ")[1] || "DEVELOPER"}
          </motion.h1>
        </div>
      </section>

      {/* 🌟 NEW: BRUTALIST EXPERIENCE SECTION 🌟 */}
      {(data?.experience?.length > 0 || data?.education?.length > 0) && (
        <section id="experience" className="border-b border-black/10 relative bg-[#EBE9E0] z-10">
           
           {data?.experience?.length > 0 && (
             <div className="px-6 md:px-12 py-24 md:py-32 border-b border-black/10">
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16">History</h2>
                <div className="flex flex-col">
                  {data.experience.map((job, i: number) => (
                    <div key={i} className="group flex flex-col md:flex-row md:items-center justify-between py-10 border-t border-black/10 hover:bg-[#111111] hover:text-white transition-colors duration-500 md:px-8 -mx-6 md:-mx-8 px-6 cursor-default">
                       <div className="md:w-1/2 mb-4 md:mb-0">
                          <p className="font-mono text-sm uppercase tracking-widest text-[#FF4500] mb-2">{job.duration}</p>
                          <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight">{job.company}</h3>
                       </div>
                       <div className="md:w-1/2 flex flex-col md:items-end md:text-right">
                          <p className="text-2xl font-bold mb-2">{job.role}</p>
                          <p className="text-base font-medium opacity-70 max-w-md">{job.description}</p>
                       </div>
                    </div>
                  ))}
                </div>
             </div>
           )}

           {data?.education?.length > 0 && (
             <div className="px-6 md:px-12 py-24 md:py-32">
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16">Education</h2>
                <div className="flex flex-col">
                  {data.education.map((edu, i: number) => (
                    <div key={i} className="group flex flex-col md:flex-row md:items-center justify-between py-10 border-t border-black/10 hover:bg-[#FF4500] hover:text-white transition-colors duration-500 md:px-8 -mx-6 md:-mx-8 px-6 cursor-default">
                       <div className="md:w-1/2 mb-4 md:mb-0">
                          <p className="font-mono text-sm uppercase tracking-widest opacity-80 mb-2">{edu.duration}</p>
                          <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight">{edu.school}</h3>
                       </div>
                       <div className="md:w-1/2 flex md:justify-end">
                          <p className="text-xl md:text-2xl font-bold">{edu.degree}</p>
                       </div>
                    </div>
                  ))}
                </div>
             </div>
           )}

        </section>
      )}

      {/* 🌟 3. THE STICKY STACKING PROJECTS 🌟 */}
      {data?.projects?.length > 0 && (
        <section id="projects" className="relative pb-32">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-[#EBE9E0] py-8 px-6 md:px-12 border-b border-black/10 flex justify-between items-center">
             <h2 className="text-2xl font-black uppercase tracking-widest">Archive.</h2>
             <span className="text-sm font-bold bg-black text-white px-4 py-1 rounded-full">{data.projects.length} Works</span>
          </div>

          <div className="px-6 md:px-12 pt-12 relative">
             {data.projects.map((project, i: number) => {
               // Calculate a top offset so they stack slightly below each other like browser tabs
               const topOffset = `calc(15vh + ${i * 40}px)`; 
               
               return (
                 <div 
                   key={i} 
                   // OPTIMIZATION: drop-shadow-2xl was killing mobile scroll performance. Disabled on mobile, kept on desktop.
                   className="sticky w-full mb-24 drop-shadow-none md:drop-shadow-2xl will-change-transform"
                   style={{ top: topOffset }}
                 >
                   {/* OPTIMIZATION: Added standard shadow-xl on mobile to keep depth without the lag of drop-shadow */}
                   <div className="bg-[#111111] text-[#EBE9E0] rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 h-[70vh] flex flex-col justify-between border border-white/10 relative overflow-hidden group shadow-xl md:shadow-none">
                      
                      {/* Abstract Card Background Image replacement */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 will-change-opacity"></div>

                      <div className="relative z-10 flex justify-between items-start">
                         <div>
                            <p className="text-[#FF4500] font-mono text-sm uppercase tracking-widest mb-4">0{i + 1} {"//"} {project.tech?.[0]}</p>
                            <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">{project.title}</h3>
                            <div className="flex gap-2 flex-wrap">
                               {project.tech?.map((t: string, j: number) => (
                                 <span key={j} className="text-xs border border-white/20 px-3 py-1 rounded-full uppercase tracking-widest">
                                   {t}
                                 </span>
                               ))}
                            </div>
                         </div>

                         {project.link && (
                           <a href={project.link} target="_blank" rel="noreferrer" className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 hover:bg-[#FF4500] hover:text-white transition-all will-change-transform">
                             <ArrowUpRight className="w-6 h-6" />
                           </a>
                         )}
                      </div>

                      <div className="relative z-10 max-w-2xl">
                         <p className="text-lg md:text-2xl text-gray-400 font-medium leading-tight">
                           {project.desc}
                         </p>
                      </div>
                   </div>
                 </div>
               );
             })}
          </div>
        </section>
      )}

      {/* 4. FOOTER BLOCK */}
      <AvantGardeFooter data={data} />

    </div>
  );
}
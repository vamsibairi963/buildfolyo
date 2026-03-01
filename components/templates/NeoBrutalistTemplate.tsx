"use client";

import { motion, Variants } from "framer-motion";
import NeoNavbar from "@/components/portfolio-blocks/Navbars/NeoNavbar";
import NeoFooter from "@/components/portfolio-blocks/Footers/NeoFooter";
import { ArrowUpRight, Code, Zap } from "lucide-react";

export default function NeoBrutalistTemplate({ data }: any) {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    // Harish Yellow Background!
    <div className="min-h-screen bg-[#FFE800] text-black font-sans selection:bg-[#FF90E8] selection:text-black">
      
      {/* 1. IMPORTED NEO NAVBAR */}
      <NeoNavbar data={data} />

      <main className="max-w-6xl mx-auto px-6 pt-40 pb-32 overflow-hidden">
        
        {/* 🌟 CHUNKY HERO SECTION 🌟 */}
        <section id="home" className="min-h-[60vh] flex flex-col justify-center items-center text-center relative z-10">
          
          {/* OPTIMIZED: Hardware acceleration added for the entrance animation */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-col items-center will-change-transform will-change-opacity">
             
             {/* Playful Floating Badge */}
             <div className="px-6 py-2 bg-white border-4 border-black font-black uppercase tracking-widest text-sm rounded-full shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-10 rotate-[-2deg] flex items-center gap-2">
               <Zap className="w-4 h-4 text-[#FF90E8] fill-[#FF90E8]" /> Ready to ship
             </div>
             
             <h1 className="text-6xl md:text-8xl lg:text-[8rem] font-black uppercase tracking-tighter leading-[0.9] mb-8">
               {data?.name?.split(" ")[0] || "Hello"} <br/>
               <span className="text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]" style={{ WebkitTextStroke: "4px #000" }}>
                 {data?.name?.split(" ")[1] || "World"}
               </span>
             </h1>

             <p className="text-xl md:text-3xl font-bold max-w-3xl border-4 border-black bg-white p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)]">
               I am a <span className="text-[#90A8ED] underline decoration-4 underline-offset-4">{data?.role || "Builder"}</span>. <br/>
               {data?.bio || "I design and build things on the internet that actually stand out from the boring corporate noise."}
             </p>

          </motion.div>
        </section>

        {/* 🌟 LOUD SKILLS TAGS 🌟 */}
        {data?.skills?.length > 0 && (
          <motion.section id="skills" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-24 flex flex-col items-center text-center will-change-transform will-change-opacity">
            <h2 className="text-4xl font-black uppercase mb-12 flex items-center gap-4">
               <Code className="w-10 h-10" /> My Arsenal
            </h2>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl">
              {data.skills.map((skill: string, i: number) => {
                // Randomize tag colors for that playful indie vibe
                const colors = ["bg-white", "bg-[#FF90E8]", "bg-[#90A8ED]"];
                const bgColor = colors[i % colors.length];
                
                return (
                  // OPTIMIZED: will-change-transform added to ensure hover jumps don't lag
                  <div key={i} className={`px-6 py-3 ${bgColor} border-4 border-black font-black uppercase text-sm md:text-base rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-transform cursor-pointer will-change-transform`}>
                    {skill}
                  </div>
                )
              })}
            </div>
          </motion.section>
        )}

        {/* 🌟 BRUTALIST PROJECT GRID 🌟 */}
        {data?.projects?.length > 0 && (
          <motion.section id="work" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-24 will-change-transform will-change-opacity">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-16 text-center">Stuff I Built</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {data.projects.map((project: any, i: number) => (
                 <a 
                   href={project.link || project.github || "#"} 
                   target="_blank" rel="noreferrer"
                   key={i} 
                   // OPTIMIZED: The translate and shadow crush effect is now hardware accelerated
                   className="group block bg-white border-4 border-black rounded-[2rem] p-8 shadow-[12px_12px_0px_rgba(0,0,0,1)] hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all will-change-transform"
                 >
                    <div className="flex justify-between items-start mb-6">
                       <h3 className="text-3xl font-black uppercase tracking-tight">{project.title}</h3>
                       <div className="w-12 h-12 bg-[#FF90E8] border-4 border-black rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform will-change-transform">
                          <ArrowUpRight className="w-6 h-6" />
                       </div>
                    </div>
                    
                    <p className="text-lg font-bold text-gray-800 mb-8 border-b-4 border-black pb-8">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-2">
                       {project.tech?.map((t: string, j: number) => (
                         <span key={j} className="px-3 py-1 bg-gray-200 border-2 border-black font-bold text-xs uppercase rounded-md">
                           {t}
                         </span>
                       ))}
                    </div>
                 </a>
               ))}
            </div>
          </motion.section>
        )}

      </main>

      {/* 3. IMPORTED NEO FOOTER */}
      <NeoFooter data={data} />
      
    </div>
  );
}
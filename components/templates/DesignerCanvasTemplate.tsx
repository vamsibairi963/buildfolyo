"use client";

import { motion } from "framer-motion";
import StudioNavbar from "@/components/portfolio-blocks/Navbars/StudioNavbar";
import StudioFooter from "@/components/portfolio-blocks/Footers/StudioFooter";
import { ArrowRight } from "lucide-react";

export default function DesignerCanvasTemplate({ data }: any) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-white selection:text-black">
      
      {/* 1. IMPORTED NAVBAR */}
      <StudioNavbar data={data} />

      <main>
        {/* 🌟 HERO SECTION 🌟 */}
        <section id="home" className="min-h-[100dvh] flex flex-col justify-end px-6 md:px-12 pb-24 pt-40 relative">
          <div className="max-w-[1600px] mx-auto w-full">
            {/* OPTIMIZED: Hardware Accelerated the massive kinetic text */}
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="text-[15vw] md:text-[11vw] font-black uppercase tracking-tighter leading-[0.8] mb-12 will-change-transform will-change-opacity"
            >
              Creative <br />
              <span className="text-gray-500 italic font-serif lowercase tracking-normal pr-4">visual</span> 
              Engineer
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-white/10 pt-10">
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                className="md:col-span-4 text-sm font-bold uppercase tracking-widest text-gray-500 flex flex-col gap-2 will-change-opacity"
              >
                <span>Based in {data?.location || "Worldwide"}</span>
                <span>Role: {data?.role || "Designer & Developer"}</span>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                className="md:col-span-8 text-xl md:text-3xl font-medium leading-tight max-w-3xl will-change-opacity"
              >
                {data?.bio || "Bridging the gap between immaculate design and flawless technical execution. I build digital experiences that refuse to be ignored."}
              </motion.div>
            </div>
          </div>
        </section>

        {/* 🌟 PROJECTS / WORK SECTION 🌟 */}
        {data?.projects?.length > 0 && (
          <section id="work" className="px-6 md:px-12 py-32 bg-[#111]">
            <div className="max-w-[1600px] mx-auto">
              <h3 className="text-sm font-bold uppercase tracking-[0.4em] text-gray-500 mb-16 flex items-center gap-4">
                Selected Archive <span className="flex-1 h-px bg-white/10"></span>
              </h3>

              <div className="flex flex-col gap-12 md:gap-24">
                {data.projects.map((project: any, i: number) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="group flex flex-col md:flex-row items-stretch gap-8 md:gap-16 cursor-pointer will-change-transform will-change-opacity"
                  >
                    {/* The Visual "Canvas" (Left) */}
                    <div className="w-full md:w-3/5 aspect-video md:aspect-[4/3] bg-[#1A1A1A] rounded-2xl overflow-hidden relative border border-white/5">
                      
                      {/* Abstract gradients representing project imagery */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent group-hover:scale-105 transition-transform duration-1000 ease-out will-change-transform"></div>
                      
                      {/* OPTIMIZED: Blur reduced significantly on mobile to save GPU while expanding */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-white/10 rounded-full blur-[40px] md:blur-[80px] group-hover:w-full group-hover:h-full transition-[width,height,transform] duration-1000 will-change-transform"></div>
                      
                      {/* Overlay Project Title */}
                      <div className="absolute bottom-6 left-6 mix-blend-difference text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:block will-change-opacity">
                        <span className="font-bold uppercase tracking-widest text-sm">View Project</span>
                      </div>
                    </div>

                    {/* The Details (Right) */}
                    <div className="w-full md:w-2/5 flex flex-col justify-center py-4">
                      <div className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">
                        0{i + 1} // {project.tech?.[0] || "Concept"}
                      </div>
                      <h4 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 group-hover:text-gray-300 transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-lg text-gray-400 leading-relaxed mb-8">
                        {project.desc}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-10">
                        {project.tech?.map((t: string, j: number) => (
                          <span key={j} className="text-xs font-bold uppercase tracking-widest text-white border border-white/20 px-3 py-1.5 rounded-full">
                            {t}
                          </span>
                        ))}
                      </div>

                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:pl-4 transition-all duration-300 will-change-transform">
                          Launch <ArrowRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* 3. IMPORTED FOOTER */}
      <StudioFooter data={data} />
      
    </div>
  );
}
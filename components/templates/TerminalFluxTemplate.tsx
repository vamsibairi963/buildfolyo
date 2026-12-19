"use client";
import type { PortfolioData } from "@/types/portfolio";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, ExternalLink, Terminal, Cpu, Database, ChevronRight, Share2 } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// --- TEXT DECODER COMPONENT ---
const DecoderText = ({ text }: { text: string }) => {
   const [displayText, setDisplayText] = useState("");
   const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

   useEffect(() => {
      let iteration = 0;
      const interval = setInterval(() => {
         setDisplayText(
            text
               .split("")
               .map((char, index) => {
                  if (index < iteration) return text[index];
                  return characters[Math.floor(Math.random() * characters.length)];
               })
               .join("")
         );

         if (iteration >= text.length) clearInterval(interval);
         iteration += 1 / 3;
      }, 30);

      return () => clearInterval(interval);
   }, [text]);

   return <span>{displayText}</span>;
};

export default function TerminalFluxTemplate({ data }: { data: PortfolioData }) {
   const { scrollYProgress } = useScroll();
   const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.5]);

   return (
      <div className="min-h-screen bg-black text-green-400 font-mono selection:bg-green-500/30 selection:text-white overflow-x-hidden">

         {/* --- HARDWARE ACCELERATED MATRIX BACKGROUND --- */}
         <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.1)_1px,transparent_1px)] bg-[size:100%_3px] animate-[pulse_2s_infinite]" />
            <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
         </div>

         <main className="relative z-10 max-w-5xl mx-auto px-6 py-20">

            {/* --- HEADER: INITIALIZING SYSTEM --- */}
            <section className="min-h-[80vh] flex flex-col justify-center">
               <motion.div style={{ opacity }} className="space-y-6">
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-green-700">
                     <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                     [ SYSTEM_CORE_READY ]
                  </div>

                  <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none text-white">
                     <DecoderText text={data?.name || "ANONYMOUS"} />
                  </h1>

                  <h2 className="text-xl md:text-3xl font-bold flex items-center gap-4">
                     <ChevronRight className="text-green-600" />
                     <span className="bg-green-500 text-black px-2">{data?.role || "Full_Stack_Node"}</span>
                  </h2>

                  <p className="max-w-2xl text-lg md:text-xl text-green-400/70 leading-relaxed pt-6">
                     {data?.bio || "Deciphering complex problems into elegant, scalable digital solutions."}
                  </p>

                  <div className="flex flex-wrap gap-6 pt-10">
                     <a href={`mailto:${data.email}`} className="group flex items-center gap-3 border border-green-500/30 px-6 py-3 hover:bg-green-500 hover:text-black transition-all duration-300">
                        <Terminal size={18} /> INITIALIZE_HANDSHAKE
                     </a>
                     {data?.socials?.github && (
                        <a href={data.socials.github} target="_blank" className="flex items-center gap-3 border border-green-900 px-6 py-3 text-green-900 hover:text-green-400 hover:border-green-400 transition-all">
                           <Github size={18} /> VIEW_SOURCE
                        </a>
                     )}
                     {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" className="flex items-center gap-3 border border-yellow-900 px-6 py-3 text-yellow-900 hover:text-yellow-400 hover:border-yellow-400 transition-all">
                           <LeetCodeIcon className="w-4 h-4" /> LEETCODE_PROFILE
                        </a>
                     )}
                  </div>
               </motion.div>
            </section>

            {/* --- SKILLS: SECTOR ANALYSIS --- */}
            {data?.skills?.length > 0 && (
               <section className="py-32">
                  <div className="flex items-center gap-4 mb-16">
                     <Cpu className="text-green-600" />
                     <h3 className="text-sm font-black uppercase tracking-[0.5em] text-green-900 flex-1">Technical_Infrastructure</h3>
                     <div className="h-px bg-green-900 flex-1" />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                     {data.skills.map((skill: string, i: number) => (
                        <motion.div
                           key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                           className="border border-green-500/10 p-4 bg-green-500/5 hover:border-green-500 transition-colors group cursor-crosshair will-change-opacity"
                        >
                           <p className="text-[10px] text-green-900 mb-2 font-bold tracking-tighter">SEC_0{i}</p>
                           <span className="text-white font-bold group-hover:text-green-400">{skill.toUpperCase()}</span>
                        </motion.div>
                     ))}
                  </div>
               </section>
            )}

            {/* --- PROJECTS: ACTIVE INSTANCES --- */}
            {data?.projects?.length > 0 && (
               <section className="py-32">
                  <div className="flex items-center gap-4 mb-16">
                     <Database className="text-green-600" />
                     <h3 className="text-sm font-black uppercase tracking-[0.5em] text-green-900 flex-1">Active_Memory_Slots</h3>
                     <div className="h-px bg-green-900 flex-1" />
                  </div>

                  <div className="space-y-12">
                     {data.projects.map((project, i: number) => (
                        <motion.div
                           key={i} initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}
                           className="group border-l-2 border-green-900 hover:border-green-500 pl-8 py-4 transition-all will-change-transform"
                        >
                           <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                              <div>
                                 <p className="text-[10px] font-bold text-green-900 uppercase mb-2">Instance_PRJ_{i}</p>
                                 <h4 className="text-3xl md:text-4xl font-black text-white group-hover:translate-x-2 transition-transform duration-300">
                                    {project.title}
                                 </h4>
                              </div>
                              <div className="flex gap-4">
                                 {project.link && <a href={project.link} target="_blank" className="p-2 border border-green-500/20 hover:bg-green-500 hover:text-black transition-all"><ExternalLink size={20} /></a>}
                                 {project.github && <a href={project.github} target="_blank" className="p-2 border border-green-500/20 hover:bg-green-500 hover:text-black transition-all"><Github size={20} /></a>}
                              </div>
                           </div>
                           <p className="max-w-2xl text-green-400/60 leading-relaxed mb-6">
                              {project.desc}
                           </p>
                           <div className="flex flex-wrap gap-3">
                              {project.tech?.map((t: string, j: number) => (
                                 <span key={j} className="text-[10px] font-bold px-2 py-0.5 bg-green-500/10 border border-green-500/20 uppercase">
                                    {t}
                                 </span>
                              ))}
                           </div>
                        </motion.div>
                     ))}
                  </div>
               </section>
            )}

         </main>

         {/* --- FOOTER: SHUTDOWN --- */}
         <footer className="border-t border-green-900/30 py-20 px-6">
            <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-10">
               <div className="space-y-4">
                  <p className="text-xs font-bold text-green-900 uppercase tracking-[0.6em]">End_of_Transmission</p>
                  <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic">System Shutdown?</h2>
               </div>

               <div className="flex gap-8">
                  <Share2 className="text-green-900 hover:text-green-500 cursor-pointer transition-colors" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-green-900">
                     © {new Date().getFullYear()} NODE_V.01 // LOC_HYD_IN
                  </p>
               </div>
            </div>
         </footer>
      </div>
   );
}
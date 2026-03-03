"use client";

import { motion } from "framer-motion";
import { Sword, Shield, Zap, Target, Star, ChevronRight, Github, ExternalLink, Trophy } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function HeroSelectTemplate({ data }: { data: any }) {
  // Classic fighting game color palette: Electric Blue & Championship Gold
  const accentColor = "text-[#FFD700]"; // Gold
  const borderColor = "border-[#3B82F6]"; // Blue

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">

      {/* --- ANIMATED ARENA BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20">

        {/* --- HERO HEADER: CHARACTER NAME --- */}
        <header className="mb-16 text-center md:text-left">
          <motion.div
            initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1 bg-blue-600/20 border border-blue-500/50 rounded-md mb-6 will-change-transform"
          >
            <Trophy className="w-4 h-4 text-[#FFD700]" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Rank: Senior Developer</span>
          </motion.div>

          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter leading-none mb-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] will-change-transform"
          >
            {data?.name || "PLAYER 1"}
          </motion.h1>

          <p className="text-xl md:text-3xl font-bold italic text-blue-400 uppercase tracking-widest">
            {data?.role || "Full Stack Warrior"}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* --- LEFT: HERO STATS (Skills) --- */}
          <section className="lg:col-span-5 space-y-8">
            <div className="bg-blue-950/30 border-2 border-blue-500/30 p-8 rounded-tr-[3rem] rounded-bl-[3rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl" />

              <h2 className="text-2xl font-black uppercase italic mb-8 flex items-center gap-3">
                <Target className={accentColor} /> Power Attributes
              </h2>

              <div className="space-y-6">
                {data?.skills?.map((skill: string, i: number) => {
                  const powerLevel = 75 + ((i * 11) % 21);
                  return (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                        <span>{skill}</span>
                        <span className={accentColor}>{powerLevel}/99</span>
                      </div>
                      <div className="h-4 bg-black border border-blue-500/30 p-0.5">
                        <motion.div
                          initial={{ width: 0 }} whileInView={{ width: `${powerLevel}%` }}
                          className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 will-change-transform shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BIO CARD */}
            <div className="border-l-4 border-blue-500 pl-6 py-4">
              <h3 className="text-sm font-black uppercase text-blue-400 mb-4 tracking-widest">Origin Story</h3>
              <p className="text-lg font-medium leading-relaxed italic opacity-80">
                "{data?.bio || "A veteran of the digital wars, crafting high-performance codebases and conquering complex system architectures."}"
              </p>
            </div>
          </section>

          {/* --- RIGHT: STAGE SELECT (Projects) --- */}
          <section className="lg:col-span-7">
            <div className="flex items-center justify-between mb-8 border-b-2 border-blue-500/30 pb-4">
              <h2 className="text-2xl font-black uppercase italic flex items-center gap-3">
                <Sword className={accentColor} /> Stage Select
              </h2>
              <span className="text-xs font-bold text-blue-400">0{data?.projects?.length || 0} TOTAL LEVELS</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data?.projects?.map((project: any, i: number) => (
                <motion.div
                  key={i} whileHover={{ y: -5, scale: 1.02 }}
                  className="group bg-gradient-to-br from-blue-900/40 to-black border-2 border-blue-500/20 p-6 relative overflow-hidden cursor-pointer will-change-transform"
                >
                  {/* Visual Corner Decoration */}
                  <div className="absolute top-0 right-0 w-8 h-8 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />

                  <div className="relative z-10">
                    <div className="text-[10px] font-black text-blue-400 uppercase mb-2">Stage 0{i + 1}</div>
                    <h3 className="text-2xl font-black uppercase italic mb-4 group-hover:text-[#FFD700] transition-colors">{project.title}</h3>
                    <p className="text-sm opacity-70 mb-6 line-clamp-3 h-12">{project.desc}</p>

                    <div className="flex gap-2 flex-wrap mb-6">
                      {project.tech?.slice(0, 3).map((t: string, j: number) => (
                        <span key={j} className="text-[9px] font-bold uppercase bg-blue-600/30 border border-blue-500/50 px-2 py-0.5">{t}</span>
                      ))}
                    </div>

                    <div className="flex gap-4 border-t border-blue-500/20 pt-4">
                      {project.link && <a href={project.link} className="hover:text-[#FFD700] transition-colors"><ExternalLink size={18} /></a>}
                      {project.github && <a href={project.github} className="hover:text-[#FFD700] transition-colors"><Github size={18} /></a>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* --- VS FOOTER: INTERACTIVE CALL TO ACTION --- */}
      <footer className="fixed bottom-0 left-0 w-full bg-blue-600 py-4 z-50 shadow-[0_-10px_30px_rgba(37,99,235,0.3)]">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="hidden md:flex flex-col">
              <span className="text-[10px] font-black uppercase text-blue-100">Ready to start?</span>
              <span className="text-xl font-black uppercase italic">Challenge Accepted</span>
            </div>
            <div className="flex gap-4">
              {data?.email && (
                <a href={`mailto:${data.email}`} className="px-6 py-2 bg-white text-blue-600 font-black uppercase italic tracking-widest hover:bg-[#FFD700] transition-colors flex items-center gap-2">
                  Connect <ChevronRight size={18} />
                </a>
              )}
              {data?.socials?.leetcode && (
                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="px-6 py-2 bg-[#FFD700]/20 border border-[#FFD700]/50 text-[#FFD700] font-black uppercase italic tracking-widest hover:bg-[#FFD700] hover:text-blue-900 transition-colors flex items-center gap-2">
                  <LeetCodeIcon className="w-4 h-4" /> LeetCode
                </a>
              )}
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] font-black uppercase text-blue-100">Controller Status</div>
              <div className="text-sm font-black uppercase italic">P1 Connected</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center font-black">A</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
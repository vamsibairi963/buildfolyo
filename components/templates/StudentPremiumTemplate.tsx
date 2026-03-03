// @ts-nocheck
"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Terminal, Cpu, ChevronRight, FileText, Linkedin, Sparkles, Code2 } from "lucide-react";

import DynamicNavbar from "@/components/portfolio-blocks/Navbars/DynamicNavbar";
import MassiveFooter from  "@/components/portfolio-blocks/Footers/MassiveFooter";
       
export default function StudentPremiumTemplate({ data }: { data: any }) {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { type: "spring", mass: 1, stiffness: 80, damping: 15 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const resumeLink = data.socials?.resume || data.resumeUrl || "";
  const hasResumeLink = Boolean(resumeLink);

  return (
    <div className="bg-[#030303] text-slate-200 selection:bg-cyan-500/30 font-sans relative overflow-x-hidden">
      
      {/* Global Navbar */}
      <DynamicNavbar resumeLink={resumeLink} />

      {/* ================= PREMIUM CYAN/EMERALD BACKGROUND ================= */}
      {/* OPTIMIZED: Split into a lightweight mobile version and a heavy desktop version */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[1000px] h-[300px] md:h-[500px] opacity-40 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/30 to-emerald-600/30 blur-[60px] md:blur-[120px] rounded-full md:mix-blend-screen animate-pulse will-change-opacity" style={{ animationDuration: '8s' }} />
      </div>
      
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* ================= PAGE 1: HERO ================= */}
      <section id="page-1-hero" className="min-h-screen w-full flex flex-col justify-center items-center relative z-10 px-6 pt-20">
        <div className="max-w-5xl w-full mx-auto text-center flex flex-col items-center">
            <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-8 flex flex-col items-center w-full will-change-transform will-change-opacity">
                
                {/* Status Badge */}
                <motion.div variants={fadeUp} className="relative group cursor-default will-change-transform will-change-opacity">
                    <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-md group-hover:bg-cyan-500/40 transition-all duration-500" />
                    <div className="relative flex items-center gap-3 px-6 py-2.5 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 text-slate-300 text-sm font-medium tracking-wide">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        Available for new opportunities
                    </div>
                </motion.div>
                
                {/* Aurora Gradient Header */}
                <div className="space-y-6 relative">
                    <motion.div initial={{ opacity: 0, rotate: -45 }} animate={{ opacity: 0.5, rotate: 0 }} transition={{ delay: 1, duration: 1.5 }} className="absolute -top-12 -left-12 text-cyan-500/20 hidden md:block will-change-transform will-change-opacity">
                        <Code2 size={80} strokeWidth={1} />
                    </motion.div>

                    <motion.h1 variants={fadeUp} className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black text-white tracking-tighter leading-[0.9] will-change-transform will-change-opacity">
                        Hi, I'm <br className="md:hidden" />
                        {/* OPTIMIZED: Drop shadow disabled on mobile for better scroll performance */}
                        <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-200 to-teal-800 drop-shadow-none md:drop-shadow-[0_0_40px_rgba(6,182,212,0.2)]">
                            {data.name?.split(' ')[0]}
                        </span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-emerald-500">
                            {data.name?.substring(data.name.indexOf(' '))}
                        </span>.
                    </motion.h1>
                    
                    <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl lg:text-4xl text-slate-400 font-light tracking-tight flex items-center justify-center gap-3 will-change-transform will-change-opacity">
                        <Terminal className="text-cyan-500" size={28} /> {data.role}
                    </motion.h2>
                </div>

                <motion.p variants={fadeUp} className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed font-light will-change-transform will-change-opacity">
                    {data.bio}
                </motion.p>
                
                {/* Action Buttons */}
                <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8 w-full z-20 will-change-transform will-change-opacity">
                    <a href={`mailto:${data.email}`} className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg overflow-hidden flex items-center gap-3 shadow-none md:shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-none md:hover:shadow-[0_0_60px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300 will-change-transform">
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-200 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="relative z-10 flex items-center gap-2">Let's Talk <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" /></span>
                    </a>
                    
                    {hasResumeLink && (
                      <a href={resumeLink} target="_blank" rel="noreferrer" className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 hover:border-cyan-500/50 rounded-full font-bold text-lg transition-all flex items-center gap-3 hover:-translate-y-1 will-change-transform">
                          <FileText size={20} className="text-cyan-400" /> Resume
                      </a>
                    )}
                    
                    <div className="flex gap-3 sm:ml-4">
                        {data.socials?.github && (
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 hover:border-cyan-500/50 hover:text-white text-slate-400 transition-all hover:-translate-y-1 will-change-transform">
                                <Github size={22} />
                            </a>
                        )}
                        {data.socials?.linkedin && (
                            <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 hover:border-cyan-500/50 hover:text-blue-400 text-slate-400 transition-all hover:-translate-y-1 will-change-transform">
                                <Linkedin size={22} />
                            </a>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </div>

        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 will-change-opacity"
        >
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-600">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-slate-600 to-transparent" />
        </motion.div>
      </section>

      {/* ================= PAGE 2: PROJECTS ================= */}
      <section id="page-2-work" className="min-h-screen w-full flex flex-col justify-center relative z-10 px-6 py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent z-0" />
        
        <div className="max-w-6xl w-full mx-auto relative z-10">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} className="space-y-16 will-change-opacity">
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-none md:shadow-[0_0_30px_rgba(6,182,212,0.15)]">
                            <Sparkles className="text-cyan-400" size={32} />
                        </div>
                        <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight">Featured Builds.</h3>
                    </div>
                    <p className="text-slate-400 font-mono text-sm border border-slate-800 bg-slate-900/50 px-4 py-2 rounded-lg">
                        // 0{data.projects?.length || 0} Projects Deployed
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {data.projects?.map((project: any, i: number) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                        // OPTIMIZED: Downgraded backdrop blur and shadows on mobile
                        className="group relative flex flex-col justify-between bg-[#0a0a0a] md:bg-black/40 md:backdrop-blur-xl border border-white/10 hover:border-cyan-500/50 rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-lg hover:shadow-none md:hover:shadow-[0_0_3rem_-0.5rem_#06b6d460] will-change-transform will-change-opacity"
                    >
                        {/* Fake Mac OS Top Bar */}
                        <div className="h-10 w-full bg-white/[0.02] border-b border-white/10 flex items-center px-6 gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                            <div className="ml-4 font-mono text-[10px] text-slate-500">{project.title.toLowerCase().replace(/\s+/g, '-')}.tsx</div>
                        </div>

                        <div className="p-8 md:p-10 space-y-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-start gap-4">
                                <div className="space-y-3">
                                    <h4 className="text-3xl md:text-4xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-emerald-400 transition-all duration-300">
                                        {project.title}
                                    </h4>
                                </div>
                                <div className="flex gap-2">
                                    {project.github && (
                                        <a href={project.github} target="_blank" rel="noreferrer" className="p-3 bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-cyan-600 hover:border-cyan-500 rounded-full transition-all will-change-transform"><Github size={20} /></a>
                                    )}
                                    {project.link && (
                                        <a href={project.link} target="_blank" rel="noreferrer" className="p-3 bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-cyan-600 hover:border-cyan-500 rounded-full transition-all will-change-transform"><ExternalLink size={20} /></a>
                                    )}
                                </div>
                            </div>
                            
                            <p className="text-slate-400 text-lg leading-relaxed flex-1">
                                {project.desc}
                            </p>

                            <div className="pt-6 mt-auto">
                                <div className="flex flex-wrap gap-2">
                                    {project.tech?.map((t: string, index: number) => (
                                    <span key={index} className="text-xs font-mono tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-md">
                                        {t}
                                    </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
      </section>

      {/* ================= PAGE 3: SKILLS & FOOTER ================= */}
      <section className="w-full relative z-10 bg-[#020202] pt-32">
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

        <div className="max-w-6xl w-full mx-auto px-6 mb-32">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-16 will-change-transform will-change-opacity"
            >
                <div className="flex flex-col items-center gap-4 text-center">
                    <div className="p-4 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-none md:shadow-[0_0_30px_rgba(6,182,212,0.15)]">
                        <Cpu className="text-cyan-400" size={32} />
                    </div>
                    <h3 className="text-4xl md:text-5xl font-black text-white tracking-tight">Technologies I Command</h3>
                </div>
                
                <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
                    {data.skills?.map((skill: string, i: number) => (
                    <motion.div 
                        key={i}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="group relative px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 hover:border-cyan-500/50 rounded-2xl cursor-default transition-all shadow-lg will-change-transform"
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity will-change-opacity" />
                        <span className="relative z-10 text-slate-300 group-hover:text-white text-xl font-bold tracking-wide transition-colors">
                            {skill}
                        </span>
                    </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>

        <MassiveFooter data={data} />
        
      </section>

    </div>
  );
}

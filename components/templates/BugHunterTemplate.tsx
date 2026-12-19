"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion, Variants } from "framer-motion";
import { Github, ExternalLink, Download, Shield, Skull, AlertTriangle, Terminal, Mail, Target, Zap, Crosshair,Code2 as Code2} from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

export default function BugHunterTemplate({ data }: { data: PortfolioData }) {
    const glitchUp: Variants = {
        hidden: { opacity: 0, y: 10, filter: "brightness(2) contrast(1.5) blur(4px)" },
        show: { opacity: 1, y: 0, filter: "brightness(1) contrast(1) blur(0px)", transition: { duration: 0.4, ease: "circOut" } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // Strict bulletproof array checks
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-[#050000] text-[#FF0040] font-mono selection:bg-[#FF0040] selection:text-black overflow-x-hidden relative">
            
            {/* Scanlines Background Effect */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-overlay"
                style={{
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,0,64,0.1) 2px, rgba(255,0,64,0.1) 4px)",
                }}
            />

            {/* Glowing Vignette */}
            <div className="fixed inset-0 pointer-events-none z-0 shadow-[inset_0_0_150px_rgba(0,0,0,1)]"></div>

            {/* Sticky Header */}
            <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b-2 border-[#FF0040]/50 px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-4 shadow-[0_4px_20px_rgba(255,0,64,0.15)]">
                <div className="flex items-center gap-3">
                    <Skull className="w-5 h-5 md:w-6 md:h-6 text-[#FF0040]" />
                    <span className="text-[#FF0040] font-black text-lg md:text-xl tracking-widest uppercase drop-shadow-[0_0_5px_rgba(255,0,64,0.8)]">
                        {data?.name?.split(" ")[0]?.toUpperCase() || "ANON"}
                    </span>
                    <span className="text-[10px] md:text-xs bg-[#FF0040] text-black px-2 py-0.5 font-bold animate-pulse">REC</span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                    {data?.socials?.github && (
                        <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="text-[#FF0040]/70 hover:text-[#FF0040] hover:drop-shadow-[0_0_8px_rgba(255,0,64,0.8)] transition-all">
                            <Github className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                    {data?.socials?.linkedin && (
                        <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="text-[#FF0040]/70 hover:text-[#FF0040] hover:drop-shadow-[0_0_8px_rgba(255,0,64,0.8)] transition-all font-bold text-xs md:text-sm">
                            IN
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="text-yellow-500/70 hover:text-yellow-400 hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.8)] transition-all">
                            <LeetCodeIcon className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="text-[10px] md:text-xs border border-[#FF0040] px-3 py-1.5 hover:bg-[#FF0040] hover:text-black transition-all flex items-center gap-1.5 font-bold uppercase shadow-[0_0_10px_rgba(255,0,64,0.2)]">
                            <Download className="w-3 h-3" /> <span className="hidden sm:inline">Dossier</span>
                        </a>
                    )}
                </div>
            </header>

            <main className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-20 space-y-16 md:space-y-24">
                
                {/* Hero Section */}
                <motion.section initial="hidden" animate="show" variants={stagger} className="border-l-4 border-[#FF0040] pl-6 md:pl-10 py-2 relative">
                    <div className="absolute -left-[5px] top-0 w-2 h-8 bg-[#FF0040] animate-pulse"></div>
                    
                    <motion.div variants={glitchUp} className="flex items-center gap-2 text-[#FF0040]/60 text-[10px] md:text-xs mb-4 uppercase tracking-[0.3em]">
                        <Target className="w-3 h-3 md:w-4 md:h-4" /> IDENTIFIED TARGET
                    </motion.div>
                    
                    <motion.h1 variants={glitchUp} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-white mb-4 drop-shadow-[0_0_15px_rgba(255,0,64,0.5)] break-words">
                        {data?.name || "HACKER"}
                    </motion.h1>
                    
                    <motion.p variants={glitchUp} className="text-[#FF0040] font-bold text-lg md:text-2xl uppercase tracking-widest drop-shadow-[0_0_8px_rgba(255,0,64,0.5)]">
                        {data?.role || "Cyber Security Engineer"}
                    </motion.p>
                    
                    {data?.location && (
                        <motion.p variants={glitchUp} className="text-[#FF0040]/50 text-xs md:text-sm mt-2 uppercase tracking-widest flex items-center gap-2">
                            <Crosshair className="w-3 h-3" /> {data.location}
                        </motion.p>
                    )}

                    {data?.bio && (
                        <motion.div variants={glitchUp} className="mt-8 border border-[#FF0040]/30 bg-[#FF0040]/[0.02] p-5 md:p-6 backdrop-blur-sm max-w-3xl relative group hover:border-[#FF0040]/60 transition-colors">
                            <div className="absolute top-0 right-0 p-2 bg-[#FF0040]/10 border-b border-l border-[#FF0040]/30 text-[#FF0040] text-[8px] uppercase font-bold">INFO.SYS</div>
                            <div className="flex items-center gap-2 mb-3 text-xs text-[#FF0040]/80 uppercase font-bold tracking-widest border-b border-[#FF0040]/20 pb-2 inline-flex">
                                <AlertTriangle className="w-4 h-4 text-yellow-500" /> SELF REPORT
                            </div>
                            <p className="text-gray-400 leading-relaxed text-sm md:text-base font-medium">{data.bio}</p>
                        </motion.div>
                    )}

                    {data?.email && (
                        <motion.div variants={glitchUp} className="flex flex-wrap gap-3 mt-8">
                            <a href={`mailto:${data.email}`} className="flex items-center gap-2 text-xs md:text-sm border-2 border-[#FF0040] px-6 py-3 text-[#FF0040] hover:bg-[#FF0040] hover:text-black transition-all font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(255,0,64,0.3)] hover:shadow-[0_0_25px_rgba(255,0,64,0.6)]">
                                <Mail className="w-4 h-4" /> INITIATE_CONTACT.exe
                            </a>
                        </motion.div>
                    )}
                </motion.section>

                {/* Skills — Threat Matrix */}
                {hasSkills && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                        <div className="flex items-center gap-3 mb-6 text-[#FF0040] text-sm md:text-base font-black uppercase tracking-widest border-b border-[#FF0040]/30 pb-2">
                            <Shield className="w-5 h-5" /> ARSENAL / THREAT MATRIX
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                            {data.skills.map((skill: string, i: number) => (
                                <motion.div key={i} variants={glitchUp} className="border border-[#FF0040]/30 bg-[#FF0040]/5 p-3 md:p-4 hover:border-[#FF0040] hover:bg-[#FF0040]/10 transition-all group cursor-default shadow-[inset_0_0_10px_rgba(255,0,64,0.05)] hover:shadow-[inset_0_0_20px_rgba(255,0,64,0.2)]">
                                    <p className="text-[9px] md:text-[10px] text-[#FF0040]/50 mb-1.5 uppercase font-bold tracking-widest">MODULE {(i % 9) + 1}</p>
                                    <p className="text-white font-bold text-xs md:text-sm group-hover:text-[#FF0040] transition-colors truncate">{skill}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Experience — Operation Log */}
                    {hasExperience && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                            <div className="flex items-center gap-3 mb-8 text-[#FF0040] text-sm md:text-base font-black uppercase tracking-widest border-b border-[#FF0040]/30 pb-2">
                                <Terminal className="w-5 h-5" /> OPERATION LOG
                            </div>
                            <div className="space-y-6 md:space-y-8">
                                {data.experience.map((job, i: number) => (
                                    <motion.div key={i} variants={glitchUp} className="relative pl-6 md:pl-8 border-l border-[#FF0040]/30 hover:border-[#FF0040] transition-colors group">
                                        <div className="absolute w-2 h-2 md:w-3 md:h-3 bg-[#FF0040] -left-[5px] md:-left-[6.5px] top-1.5 shadow-[0_0_10px_rgba(255,0,64,0.8)]"></div>
                                        <div className="flex flex-col xl:flex-row xl:items-baseline justify-between gap-2 mb-2">
                                            <p className="font-black text-white text-lg md:text-xl uppercase tracking-tight group-hover:text-[#FF0040] transition-colors">{job.role}</p>
                                            <span className="text-[10px] md:text-xs text-[#FF0040] border border-[#FF0040]/30 bg-[#FF0040]/10 px-2 py-1 font-bold">{job.duration}</span>
                                        </div>
                                        <p className="text-[#FF0040]/80 font-bold text-sm md:text-base uppercase tracking-widest mb-3">@ {job.company}</p>
                                        {job.description && <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-medium">{job.description}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Education — Training Records */}
                    {hasEducation && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                            <div className="flex items-center gap-3 mb-8 text-[#FF0040] text-sm md:text-base font-black uppercase tracking-widest border-b border-[#FF0040]/30 pb-2">
                                <Zap className="w-5 h-5" /> TRAINING RECORDS
                            </div>
                            <div className="space-y-4 md:space-y-6">
                                {data.education.map((edu, i: number) => (
                                    <motion.div key={i} variants={glitchUp} className="border border-[#FF0040]/20 bg-[#FF0040]/5 p-4 md:p-6 hover:border-[#FF0040]/50 transition-colors relative overflow-hidden group">
                                        <div className="absolute top-0 left-0 w-1 h-full bg-[#FF0040] opacity-50 group-hover:opacity-100 transition-opacity"></div>
                                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-2">
                                            <div>
                                                <p className="font-black text-white text-base md:text-lg uppercase tracking-tight">{edu.school || edu.institution}</p>
                                                <p className="text-[#FF0040]/80 text-sm font-bold uppercase mt-1">{edu.degree}</p>
                                            </div>
                                            <span className="text-[10px] md:text-xs text-[#FF0040]/60 font-bold whitespace-nowrap bg-[#FF0040]/10 px-2 py-1 border border-[#FF0040]/20">{edu.duration}</span>
                                        </div>
                                        {edu.description && <p className="text-gray-400 text-xs md:text-sm mt-3 leading-relaxed">{edu.description}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}
                </div>

                {/* Projects — Exploits & Tools */}
                {hasProjects && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                        <div className="flex items-center gap-3 mb-8 text-[#FF0040] text-sm md:text-base font-black uppercase tracking-widest border-b border-[#FF0040]/30 pb-2">
                            <Code2 className="w-5 h-5" /> EXPLOITS & TOOLS
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                            {data.projects.map((project, i: number) => (
                                <motion.div key={i} variants={glitchUp} className="flex flex-col border border-[#FF0040]/30 bg-black p-5 md:p-6 hover:border-[#FF0040] hover:shadow-[0_0_20px_rgba(255,0,64,0.15)] transition-all group relative">
                                    {/* Decorative Corner Brackets */}
                                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#FF0040] opacity-50 group-hover:opacity-100"></div>
                                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#FF0040] opacity-50 group-hover:opacity-100"></div>

                                    <div className="flex items-start justify-between gap-4 mb-4">
                                        <h3 className="font-black text-white text-lg md:text-xl uppercase tracking-tight group-hover:text-[#FF0040] transition-colors">{project.title}</h3>
                                        <div className="flex gap-2 shrink-0">
                                            {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="p-1.5 text-[#FF0040]/50 hover:text-[#FF0040] hover:bg-[#FF0040]/10 transition-colors border border-transparent hover:border-[#FF0040]/30"><Github className="w-4 h-4 md:w-5 md:h-5" /></a>}
                                            {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="p-1.5 text-[#FF0040]/50 hover:text-[#FF0040] hover:bg-[#FF0040]/10 transition-colors border border-transparent hover:border-[#FF0040]/30"><ExternalLink className="w-4 h-4 md:w-5 md:h-5" /></a>}
                                        </div>
                                    </div>
                                    
                                    {project.desc && <p className="text-gray-400 text-xs md:text-sm mb-6 leading-relaxed font-medium flex-1">{project.desc}</p>}
                                    
                                    {Array.isArray(project.tech) && project.tech.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-auto border-t border-[#FF0040]/20 pt-4">
                                            {project.tech.map((t: string, j: number) => (
                                                <span key={j} className="text-[9px] md:text-[10px] font-bold text-[#FF0040]/80 border border-[#FF0040]/30 bg-[#FF0040]/5 px-2 py-1 uppercase tracking-widest">{t}</span>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Footer */}
                <footer className="border-t-2 border-[#FF0040]/30 pt-8 pb-4 text-[#FF0040]/40 text-[10px] md:text-xs font-bold uppercase tracking-widest flex flex-col md:flex-row justify-between items-center gap-4">
                    <span className="flex items-center gap-2"><div className="w-2 h-2 bg-[#FF0040] animate-pulse"></div> END OF PROFILE</span>
                    <span suppressHydrationWarning>© {new Date().getFullYear()} {data?.name || "ANON"}. CONNECTION SECURE.</span>
                </footer>
            </main>
        </div>
    );
}
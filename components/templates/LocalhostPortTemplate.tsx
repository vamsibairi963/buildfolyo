"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion, Variants } from "framer-motion";
import { Github, ExternalLink, Download, Mail, Globe, Terminal, Briefcase, GraduationCap, FolderGit2, Code2, ChevronRight } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

// Authentic MacOS Browser Frame
function BrowserFrame({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#000000] p-2 md:p-4 lg:p-6 font-sans">
            <div className="bg-[#1C1C1E] min-h-[90vh] rounded-xl md:rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col">
                {/* Browser Chrome */}
                <div className="bg-[#2D2D2D] border-b border-black/50 px-4 py-3 flex items-center gap-4 sticky top-0 z-50">
                    <div className="flex gap-2 shrink-0">
                        <div className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
                        <div className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
                        <div className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
                    </div>
                    <div className="flex-1 flex justify-center">
                        <div className="flex items-center gap-2 bg-[#1C1C1E] border border-white/5 rounded-md px-4 py-1.5 w-full max-w-md shadow-inner">
                            <Globe className="w-3.5 h-3.5 text-white/40 shrink-0" />
                            <span className="text-white/60 text-xs md:text-sm font-mono truncate">localhost:3000</span>
                        </div>
                    </div>
                    <div className="w-[52px] md:w-[60px] shrink-0" /> {/* Spacer for centering */}
                </div>
                {children}
            </div>
        </div>
    );
}

export default function LocalhostPortTemplate({ data }: { data: PortfolioData }) {
    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // Strict array checks
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    return (
        <BrowserFrame>
            <div className="flex-1 bg-gradient-to-b from-[#1C1C1E] to-[#0A0A0B] text-white overflow-y-auto overflow-x-hidden relative">
                
                {/* Navbar */}
                <nav className="px-6 md:px-10 py-6 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                        {data?.name?.split(" ")[0] || "Dev"}.io
                    </span>
                    <div className="flex items-center gap-3 md:gap-4">
                        {data?.socials?.github && (
                            <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-lg transition-all">
                                <Github className="w-5 h-5" />
                            </a>
                        )}
                        {data?.socials?.linkedin && (
                            <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="p-2 text-white/50 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-all">
                                <span className="font-bold text-sm">in</span>
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="p-2 text-white/50 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-lg transition-all">
                                <LeetCodeIcon className="w-5 h-5" />
                            </a>
                        )}
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="text-xs md:text-sm bg-white text-black font-bold px-4 md:px-5 py-2 rounded-lg hover:bg-white/90 hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                                <Download className="w-4 h-4" /> <span className="hidden sm:inline">Resume</span>
                            </a>
                        )}
                    </div>
                </nav>

                <main className="max-w-5xl mx-auto px-4 md:px-8 py-10 md:py-16 space-y-16 md:space-y-24">
                    
                    {/* Hero Section */}
                    <motion.section initial="hidden" animate="show" variants={stagger} className="text-center md:text-left grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <div className="lg:col-span-7 space-y-6">
                            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] md:text-xs px-3 py-1.5 rounded-full font-mono">
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> SYSTEM ONLINE
                            </motion.div>
                            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none">
                                {data?.name || "DEVELOPER"}
                            </motion.h1>
                            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-white/50 font-medium tracking-tight">
                                {data?.role || "Full Stack Engineer"}
                            </motion.p>
                            {data?.bio && (
                                <motion.p variants={fadeUp} className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto md:mx-0">
                                    {data.bio}
                                </motion.p>
                            )}
                            <motion.div variants={fadeUp} className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                                {data?.email && (
                                    <a href={`mailto:${data.email}`} className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20">
                                        <Mail className="w-4 h-4" /> Initiate Contact
                                    </a>
                                )}
                            </motion.div>
                        </div>

                        {/* Interactive Console */}
                        <motion.div variants={fadeUp} className="lg:col-span-5 bg-black/50 border border-white/10 rounded-2xl p-4 md:p-6 font-mono text-xs md:text-sm shadow-2xl relative overflow-hidden group text-left">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                            <div className="flex items-center gap-2 mb-4 text-white/40 border-b border-white/5 pb-3">
                                <Terminal className="w-4 h-4" /> <span className="uppercase tracking-widest text-[10px]">Terminal</span>
                            </div>
                            <div className="space-y-2">
                                <div className="text-green-400"><span className="text-blue-400">~</span> $ node fetch-profile.js</div>
                                <div className="text-white/70 flex gap-2"><span className="text-purple-400 font-bold shrink-0">status:</span> <span className="text-green-400">200 OK</span></div>
                                {data?.location && <div className="text-white/70 flex gap-2"><span className="text-purple-400 font-bold shrink-0">location:</span> <span className="truncate">{data.location}</span></div>}
                                {hasSkills && <div className="text-white/70 flex gap-2"><span className="text-purple-400 font-bold shrink-0">stack:</span> <span className="truncate">[{data.skills.slice(0, 4).join(", ")}{data.skills.length > 4 ? "..." : ""}]</span></div>}
                                <div className="text-white/40 mt-4 flex items-center gap-2">
                                    <span className="w-1.5 h-3 bg-white/40 animate-pulse inline-block" /> Awaiting input...
                                </div>
                            </div>
                        </motion.div>
                    </motion.section>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        
                        {/* Left Column (Experience & Education) */}
                        <div className="lg:col-span-5 space-y-12">
                            {hasExperience && (
                                <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                                    <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-3">
                                        <Briefcase className="w-4 h-4" /> Work History
                                    </h2>
                                    <div className="space-y-4">
                                        {data.experience.map((job, i: number) => (
                                            <motion.div key={i} variants={fadeUp} className="border border-white/10 rounded-2xl p-5 hover:border-white/30 hover:bg-white/5 transition-all group">
                                                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                                                    <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">{job.role}</h3>
                                                    <span className="text-[10px] md:text-xs text-white/40 font-mono bg-white/5 px-2 py-1 rounded">{job.duration}</span>
                                                </div>
                                                <p className="text-sm text-blue-400/80 font-medium mb-3">{job.company}</p>
                                                {job.description && <p className="text-sm text-white/50 leading-relaxed">{job.description}</p>}
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.section>
                            )}

                            {hasEducation && (
                                <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                                    <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-3">
                                        <GraduationCap className="w-4 h-4" /> Education
                                    </h2>
                                    <div className="space-y-4">
                                        {data.education.map((edu, i: number) => (
                                            <motion.div key={i} variants={fadeUp} className="border border-white/10 rounded-2xl p-5 hover:border-white/30 hover:bg-white/5 transition-all">
                                                <h3 className="font-bold text-white text-lg mb-1">{edu.school || edu.institution}</h3>
                                                <p className="text-sm text-white/60 font-medium mb-3">{edu.degree}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="text-[10px] text-white/40 font-mono bg-white/5 px-2 py-1 rounded">{edu.duration}</span>
                                                    {edu.location && <span className="text-[10px] text-white/40 font-mono bg-white/5 px-2 py-1 rounded uppercase tracking-wider">{edu.location}</span>}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.section>
                            )}
                        </div>

                        {/* Right Column (Projects & Skills) */}
                        <div className="lg:col-span-7 space-y-12">
                            {hasProjects && (
                                <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                                    <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-3">
                                        <FolderGit2 className="w-4 h-4" /> Selected Projects
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {data.projects.map((project, i: number) => (
                                            <motion.div key={i} variants={fadeUp} className="flex flex-col border border-white/10 rounded-2xl p-6 hover:border-white/30 hover:bg-white/5 transition-all group relative overflow-hidden">
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                
                                                <div className="flex-1 relative z-10">
                                                    <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors mb-3 flex justify-between items-center">
                                                        {project.title}
                                                        {(project.link || project.github) && <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />}
                                                    </h3>
                                                    {project.desc && <p className="text-sm text-white/50 leading-relaxed mb-6">{project.desc}</p>}
                                                </div>

                                                <div className="relative z-10 mt-auto border-t border-white/5 pt-4">
                                                    {Array.isArray(project.tech) && project.tech.length > 0 && (
                                                        <div className="flex flex-wrap gap-1.5 mb-4">
                                                            {project.tech.map((t: string, j: number) => (
                                                                <span key={j} className="text-[10px] text-white/60 bg-white/5 px-2 py-0.5 rounded-md font-mono">{t}</span>
                                                            ))}
                                                        </div>
                                                    )}
                                                    <div className="flex items-center gap-3">
                                                        {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="text-xs font-bold text-white/40 hover:text-white flex items-center gap-1.5 transition-colors"><Github className="w-4 h-4" /> Repo</a>}
                                                        {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="text-xs font-bold text-white/40 hover:text-white flex items-center gap-1.5 transition-colors"><ExternalLink className="w-4 h-4" /> Live</a>}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.section>
                            )}

                            {hasSkills && (
                                <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                                    <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-3">
                                        <Code2 className="w-4 h-4" /> Tech Stack
                                    </h2>
                                    <motion.div variants={fadeUp} className="flex flex-wrap gap-2 p-6 border border-white/10 rounded-2xl bg-white/[0.02]">
                                        {data.skills.map((s: string, i: number) => (
                                            <span key={i} className="text-xs md:text-sm border border-white/10 bg-white/5 px-4 py-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all cursor-default shadow-sm">{s}</span>
                                        ))}
                                    </motion.div>
                                </motion.section>
                            )}
                        </div>

                    </div>
                    
                    <footer className="pt-12 border-t border-white/10 text-center flex flex-col items-center gap-2">
                        <p suppressHydrationWarning className="text-xs font-mono text-white/30 uppercase tracking-widest">
                            &copy; {new Date().getFullYear()} {data?.name || "Developer"}. Localhost disconnected.
                        </p>
                    </footer>
                </main>
            </div>
        </BrowserFrame>
    );
}
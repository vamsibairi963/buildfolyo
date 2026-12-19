"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion ,Variants} from "framer-motion";
import { Github, ExternalLink, Download, Mail, GitBranch, GitCommit, GitMerge, GraduationCap, Briefcase, Code2 } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

export default function BranchFlowTemplate({ data }: { data: PortfolioData }) {
    const fadeUp:Variants = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
    };

    return (
        <div className="min-h-screen bg-[#0D1117] text-[#C9D1D9] font-sans selection:bg-purple-500/30 overflow-x-hidden">
            {/* Header / Nav */}
            <div className="sticky top-0 z-50 bg-[#161B22]/90 backdrop-blur-md border-b border-[#30363D] px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-4 transition-all">
                <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-purple-500/10 rounded-md border border-purple-500/20">
                        <GitBranch className="w-5 h-5 text-purple-400" />
                    </div>
                    <span className="font-black text-white text-lg tracking-tight">{data?.name || "Developer"}</span>
                    <span className="hidden md:inline-flex text-[10px] font-mono bg-purple-500/10 border border-purple-500/30 text-purple-400 px-2 py-0.5 rounded-full items-center gap-1">
                        <GitCommit size={10} /> main
                    </span>
                </div>
                <div className="flex gap-3 items-center">
                    {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white transition-colors p-1"><Github className="w-5 h-5" /></a>}
                    {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-[#FFA116] transition-colors p-1"><span className="w-5 h-5 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="text-xs bg-[#238636] hover:bg-[#2EA043] text-white px-4 py-2 rounded-md transition-colors font-bold flex items-center gap-2 shadow-sm">
                            <Download className="w-3 h-3" /> Resume
                        </a>
                    )}
                </div>
            </div>

            <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
                
                {/* Hero / HEAD */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#161B22] border border-[#30363D] rounded-2xl p-6 md:p-8 mb-12 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-[80px] -mr-20 -mt-20 transition-transform group-hover:scale-110 pointer-events-none" />
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6 relative z-10">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-black text-2xl text-white shadow-lg border-2 border-[#0D1117]">
                            {data?.name?.charAt(0) || "D"}
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-white tracking-tight">{data?.name || "Developer"}</h1>
                            <p className="text-[#8B949E] font-medium text-lg">{data?.role || "Software Engineer"}</p>
                        </div>
                    </div>
                    
                    {data?.bio && <p className="text-[#C9D1D9] leading-relaxed mb-6 text-sm md:text-base relative z-10">{data.bio}</p>}
                    
                    <div className="flex flex-wrap gap-3 relative z-10 border-t border-[#30363D] pt-6">
                        {data?.email && <a href={`mailto:${data.email}`} className="text-xs font-bold border border-[#30363D] bg-[#0D1117] text-[#C9D1D9] px-4 py-2 rounded-lg hover:bg-[#30363D] hover:text-white transition-all flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Contact Me</a>}
                    </div>
                </motion.div>

                {/* Skills configuration */}
                {Array.isArray(data?.skills) && data.skills.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-12">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#8B949E] uppercase tracking-widest mb-4">
                            <Code2 className="w-4 h-4 text-purple-400" /> Technology Stack
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((s: string, i: number) => (
                                <span key={i} className="text-xs font-medium border border-[#30363D] bg-[#161B22] rounded-md px-3 py-1.5 text-[#C9D1D9] hover:text-white hover:border-purple-500/50 transition-colors cursor-default shadow-sm">{s}</span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Git graph Timeline */}
                <div className="relative mt-8">
                    {/* Continuous Vertical line */}
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-[#238636]" />

                    <div className="space-y-10 pl-12 md:pl-14">
                        
                        {/* Education Branch */}
                        {Array.isArray(data?.education) && data.education.length > 0 && (
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="absolute -left-[45px] md:-left-[53px] w-9 h-9 rounded-full bg-[#161B22] border-2 border-[#9E46D8] flex items-center justify-center z-10 shadow-[0_0_15px_rgba(158,70,216,0.3)]">
                                        <GraduationCap className="w-4 h-4 text-[#9E46D8]" />
                                    </div>
                                    <span className="text-sm font-bold text-[#9E46D8] uppercase tracking-widest">Education</span>
                                </div>
                                
                                <div className="space-y-4">
                                    {data.education.map((edu, i: number) => (
                                        <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
                                            className="bg-[#161B22] border border-[#30363D] rounded-xl p-5 hover:border-[#9E46D8]/50 transition-colors relative group"
                                        >
                                            <div className="absolute top-1/2 -left-[41px] md:-left-[49px] w-3 h-3 rounded-full bg-[#0D1117] border-2 border-[#30363D] group-hover:border-[#9E46D8] transition-colors -translate-y-1/2 z-10" />
                                            <div className="absolute top-1/2 -left-8 w-8 h-px bg-[#30363D] group-hover:bg-[#9E46D8]/50 transition-colors -translate-y-1/2" />
                                            
                                            <p className="font-bold text-white text-lg">{edu.school || edu.institution}</p>
                                            <p className="text-sm text-[#8B949E] font-medium mt-1">{edu.degree}</p>
                                            <div className="inline-block mt-3 text-xs font-mono text-[#8B949E] bg-[#0D1117] border border-[#30363D] px-2 py-1 rounded">{edu.duration}</div>
                                            {edu.description && <p className="mt-3 text-[#8B949E] text-sm leading-relaxed">{edu.description}</p>}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Experience Branch */}
                        {Array.isArray(data?.experience) && data.experience.length > 0 && (
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="absolute -left-[45px] md:-left-[53px] w-9 h-9 rounded-full bg-[#161B22] border-2 border-[#58A6FF] flex items-center justify-center z-10 shadow-[0_0_15px_rgba(88,166,255,0.3)]">
                                        <Briefcase className="w-4 h-4 text-[#58A6FF]" />
                                    </div>
                                    <span className="text-sm font-bold text-[#58A6FF] uppercase tracking-widest">Experience</span>
                                </div>
                                
                                <div className="space-y-4">
                                    {data.experience.map((job, i: number) => (
                                        <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
                                            className="bg-[#161B22] border border-[#30363D] rounded-xl p-5 hover:border-[#58A6FF]/50 transition-colors relative group"
                                        >
                                            <div className="absolute top-1/2 -left-[41px] md:-left-[49px] w-3 h-3 rounded-full bg-[#0D1117] border-2 border-[#30363D] group-hover:border-[#58A6FF] transition-colors -translate-y-1/2 z-10" />
                                            <div className="absolute top-1/2 -left-8 w-8 h-px bg-[#30363D] group-hover:bg-[#58A6FF]/50 transition-colors -translate-y-1/2" />
                                            
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                                <p className="font-bold text-white text-lg">{job.role}</p>
                                                <span className="text-xs text-[#58A6FF] font-mono bg-[#58A6FF]/10 px-2 py-1 rounded border border-[#58A6FF]/20 self-start sm:self-auto">{job.duration}</span>
                                            </div>
                                            <p className="text-sm font-bold text-[#8B949E] mb-3">{job.company}</p>
                                            {job.description && <p className="text-sm text-[#8B949E] leading-relaxed">{job.description}</p>}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Projects Branch */}
                        {Array.isArray(data?.projects) && data.projects.length > 0 && (
                            <div className="relative pb-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="absolute -left-[45px] md:-left-[53px] w-9 h-9 rounded-full bg-[#161B22] border-2 border-[#238636] flex items-center justify-center z-10 shadow-[0_0_15px_rgba(35,134,54,0.3)]">
                                        <GitCommit className="w-4 h-4 text-[#238636]" />
                                    </div>
                                    <span className="text-sm font-bold text-[#3FB950] uppercase tracking-widest">Projects Shipped</span>
                                </div>
                                
                                <div className="space-y-4">
                                    {data.projects.map((project, i: number) => (
                                        <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
                                            className="bg-[#161B22] border border-[#30363D] rounded-xl p-5 hover:border-[#3FB950]/50 transition-colors relative group flex flex-col"
                                        >
                                            <div className="absolute top-1/2 -left-[41px] md:-left-[49px] w-3 h-3 rounded-full bg-[#0D1117] border-2 border-[#30363D] group-hover:border-[#3FB950] transition-colors -translate-y-1/2 z-10" />
                                            <div className="absolute top-1/2 -left-8 w-8 h-px bg-[#30363D] group-hover:bg-[#3FB950]/50 transition-colors -translate-y-1/2" />
                                            
                                            <div className="flex items-start justify-between gap-4 mb-3">
                                                <h3 className="font-bold text-white text-lg group-hover:text-[#3FB950] transition-colors">{project.title}</h3>
                                                <div className="flex gap-2 shrink-0">
                                                    {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="p-1.5 bg-[#0D1117] border border-[#30363D] rounded hover:text-white hover:border-[#8B949E] transition-all"><Github className="w-4 h-4" /></a>}
                                                    {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="p-1.5 bg-[#0D1117] border border-[#30363D] rounded hover:text-white hover:border-[#8B949E] transition-all"><ExternalLink className="w-4 h-4" /></a>}
                                                </div>
                                            </div>
                                            
                                            {project.desc && <p className="text-sm text-[#8B949E] mb-5 leading-relaxed flex-1">{project.desc}</p>}
                                            
                                            {Array.isArray(project.tech) && project.tech.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mt-auto border-t border-[#30363D] pt-4">
                                                    {project.tech.map((t: string, j: number) => (
                                                        <span key={j} className="text-[10px] font-mono text-[#3FB950] bg-[#238636]/10 border border-[#238636]/20 px-2 py-1 rounded">{t}</span>
                                                    ))}
                                                </div>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* End of timeline merge icon */}
                        <div className="absolute -left-4 bottom-0 w-8 h-8 rounded-full bg-[#0D1117] border-2 border-[#30363D] flex items-center justify-center z-10 text-[#8B949E]">
                            <GitMerge className="w-4 h-4" />
                        </div>
                    </div>
                </div>
            </main>
            
            <footer className="border-t border-[#30363D] py-8 text-center text-xs font-mono text-[#8B949E]">
                <p suppressHydrationWarning>Merged successfully © {new Date().getFullYear()} {data?.name || "Developer"}</p>
            </footer>
        </div>
    );
}
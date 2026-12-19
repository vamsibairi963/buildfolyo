"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, GitCommit, GitMerge, Link as LinkIcon, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

// Deterministic hash generator to simulate commits without hydration issues
function CommitHash({ seed }: { seed: number }) {
    const chars = "0123456789abcdef";
    const hash = Array.from({ length: 7 }, (_, i) => chars[(seed * (i + 3) * 97) % 16]).join("");
    return <span className="font-mono text-[10px] md:text-xs text-[#E3B341] bg-[#E3B341]/10 border border-[#E3B341]/20 px-1.5 py-0.5 rounded cursor-pointer hover:underline">{hash}</span>;
}

export default function CommitLogTemplate({ data }: { data: PortfolioData }) {
    // Bulletproof array checks
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    const totalCommits = (data?.experience?.length || 0) + (data?.education?.length || 0) + (data?.projects?.length || 0);

    return (
        <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3] font-sans text-sm selection:bg-[#264F78]">
            
            {/* GITHUB-STYLE HEADER */}
            <div className="sticky top-0 z-30 bg-[#161B22] border-b border-[#30363D] px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-xs md:text-sm shadow-sm">
                        {data?.name?.charAt(0) || "D"}
                    </div>
                    <span className="font-semibold text-white text-sm md:text-base hover:text-[#58A6FF] cursor-pointer transition-colors">{data?.name?.replace(/\s+/g, '') || "Developer"}</span>
                    <span className="text-[#8B949E]">/</span>
                    <span className="font-bold text-[#58A6FF] text-sm md:text-base cursor-pointer hover:underline">portfolio</span>
                    <span className="text-[10px] md:text-xs text-[#8B949E] border border-[#30363D] px-2 py-0.5 rounded-full ml-1 md:ml-2">Public</span>
                </div>
                
                <div className="flex items-center gap-2 md:gap-3">
                    {data?.socials?.github && (
                        <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-[#C9D1D9] transition-colors p-1 md:p-2 border border-[#30363D] rounded-md bg-[#21262D] hover:bg-[#30363D]">
                            <Github className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                    {data?.socials?.linkedin && (
                        <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-blue-400 transition-colors p-1 md:p-2 border border-[#30363D] rounded-md bg-[#21262D] hover:bg-[#30363D]">
                            <span className="font-bold text-xs md:text-sm">in</span>
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-yellow-500 transition-colors p-1 md:p-2 border border-[#30363D] rounded-md bg-[#21262D] hover:bg-[#30363D]">
                            <LeetCodeIcon className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="text-xs font-semibold text-[#C9D1D9] border border-[#30363D] px-2 md:px-3 py-1.5 md:py-2 rounded-md bg-[#21262D] hover:bg-[#30363D] hover:border-[#8B949E] transition-all flex items-center gap-1.5">
                            <Download className="w-3 h-3 md:w-4 md:h-4" /> <span className="hidden md:inline">Resume</span>
                        </a>
                    )}
                </div>
            </div>

            {/* REPO STATS BAR */}
            <div className="bg-[#0D1117] border-b border-[#30363D] px-4 md:px-6 py-3 flex flex-wrap items-center gap-4 md:gap-6 text-xs text-[#8B949E] overflow-x-auto no-scrollbar">
                <span className="flex items-center gap-1 hover:text-[#58A6FF] cursor-pointer"><span className="font-bold">{data?.skills?.length || 0}</span> branches</span>
                <span className="flex items-center gap-1 hover:text-[#58A6FF] cursor-pointer"><span className="font-bold">{data?.projects?.length || 0}</span> releases</span>
                {data?.location && <span className="flex items-center gap-1">📍 {data.location}</span>}
                {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1 text-[#58A6FF] hover:underline whitespace-nowrap"><Mail className="w-3 h-3"/> {data.email}</a>}
            </div>

            <main className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
                
                {/* README PREVIEW */}
                {data?.bio && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#0D1117] border border-[#30363D] rounded-md overflow-hidden shadow-sm">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-[#30363D] bg-[#161B22]">
                            <div className="flex items-center gap-2">
                                <LinkIcon className="w-4 h-4 text-[#8B949E]" />
                                <span className="text-[#C9D1D9] font-semibold text-sm hover:text-[#58A6FF] cursor-pointer transition-colors">README.md</span>
                            </div>
                        </div>
                        <div className="p-6 md:p-8 text-[#C9D1D9] leading-relaxed">
                            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4 border-b border-[#30363D] pb-2">
                                Hi, I&apos;m {data.name || "Developer"} 👋
                            </h1>
                            <h2 className="text-lg font-semibold text-[#8B949E] mb-6">{data.role}</h2>
                            <p className="text-base">{data.bio}</p>
                        </div>
                    </motion.div>
                )}

                {/* COMMITS HEADER */}
                <div className="flex items-center gap-2 text-[#C9D1D9] text-sm md:text-base border-b border-[#30363D] pb-2">
                    <GitCommit className="w-5 h-5 text-[#8B949E]" />
                    <span className="font-semibold">Commits on <span className="bg-[#161B22] text-[#8B949E] border border-[#30363D] rounded-md px-2 py-0.5 text-xs font-mono">main</span></span>
                    <span className="ml-auto bg-[#161B22] text-[#8B949E] px-2 py-0.5 rounded-full text-xs font-bold border border-[#30363D]">{totalCommits}</span>
                </div>

                {/* EXPERIENCE PR MERGE */}
                {hasExperience && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <div className="relative pl-6 md:pl-8 before:absolute before:top-4 before:bottom-0 before:left-[11px] before:w-[2px] before:bg-[#30363D]">
                            <div className="absolute left-[-5px] top-2 w-8 h-8 rounded-full bg-[#161B22] border border-[#30363D] flex items-center justify-center z-10">
                                <GitMerge className="w-4 h-4 text-[#8250DF]" />
                            </div>
                            <div className="bg-[#0D1117] border border-[#30363D] rounded-md overflow-hidden mb-6 shadow-sm">
                                <div className="bg-[#161B22] px-4 py-2 flex flex-wrap items-center gap-2 border-b border-[#30363D] text-xs text-[#8B949E]">
                                    <span className="text-[#C9D1D9] font-bold">Pull Request #1</span>
                                    <span>merged</span>
                                    <span className="text-[#8250DF] bg-[#8250DF]/10 border border-[#8250DF]/20 px-1.5 py-0.5 rounded font-mono">feat/experience</span>
                                </div>
                                {data.experience.map((job, i: number) => (
                                    <div key={i} className="flex flex-col md:flex-row md:items-start gap-4 px-4 py-4 border-b border-[#30363D] last:border-0 hover:bg-[#161B22] transition-colors group">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-4 mb-2">
                                                <span className="font-semibold text-[#C9D1D9] text-sm md:text-base group-hover:text-[#58A6FF] transition-colors cursor-pointer">
                                                    feat: joined {job.company} as {job.role}
                                                </span>
                                                <div className="flex items-center gap-3 shrink-0">
                                                    <span className="text-[#8B949E] text-xs whitespace-nowrap">{job.duration}</span>
                                                    <CommitHash seed={i + 100} />
                                                </div>
                                            </div>
                                            {job.description && (
                                                <p className="text-[#8B949E] text-xs md:text-sm leading-relaxed mt-1 md:truncate group-hover:whitespace-normal group-hover:break-words">{job.description}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* EDUCATION PR MERGE */}
                {hasEducation && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <div className="relative pl-6 md:pl-8 before:absolute before:top-4 before:bottom-0 before:left-[11px] before:w-[2px] before:bg-[#30363D]">
                            <div className="absolute left-[-5px] top-2 w-8 h-8 rounded-full bg-[#161B22] border border-[#30363D] flex items-center justify-center z-10">
                                <GitMerge className="w-4 h-4 text-[#238636]" />
                            </div>
                            <div className="bg-[#0D1117] border border-[#30363D] rounded-md overflow-hidden mb-6 shadow-sm">
                                <div className="bg-[#161B22] px-4 py-2 flex flex-wrap items-center gap-2 border-b border-[#30363D] text-xs text-[#8B949E]">
                                    <span className="text-[#C9D1D9] font-bold">Pull Request #2</span>
                                    <span>merged</span>
                                    <span className="text-[#238636] bg-[#238636]/10 border border-[#238636]/20 px-1.5 py-0.5 rounded font-mono">feat/education</span>
                                </div>
                                {data.education.map((edu, i: number) => (
                                    <div key={i} className="flex flex-col md:flex-row md:items-start gap-4 px-4 py-4 border-b border-[#30363D] last:border-0 hover:bg-[#161B22] transition-colors group">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-4 mb-2">
                                                <span className="font-semibold text-[#C9D1D9] text-sm md:text-base group-hover:text-[#58A6FF] transition-colors cursor-pointer">
                                                    chore: graduated from {edu.school || edu.institution}
                                                </span>
                                                <div className="flex items-center gap-3 shrink-0">
                                                    <span className="text-[#8B949E] text-xs whitespace-nowrap">{edu.duration}</span>
                                                    <CommitHash seed={i + 200} />
                                                </div>
                                            </div>
                                            <p className="text-[#8B949E] text-xs md:text-sm mt-1">{edu.degree} {edu.location ? `· ${edu.location}` : ''}</p>
                                            {edu.description && <p className="text-[#8B949E] text-xs mt-2 italic border-l-2 border-[#30363D] pl-3">{edu.description}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* PROJECTS PR MERGE */}
                {hasProjects && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <div className="relative pl-6 md:pl-8 before:absolute before:top-4 before:bottom-0 before:left-[11px] before:w-[2px] before:bg-transparent">
                            <div className="absolute left-[-5px] top-2 w-8 h-8 rounded-full bg-[#161B22] border border-[#30363D] flex items-center justify-center z-10">
                                <GitMerge className="w-4 h-4 text-[#D29922]" />
                            </div>
                            <div className="bg-[#0D1117] border border-[#30363D] rounded-md overflow-hidden shadow-sm">
                                <div className="bg-[#161B22] px-4 py-2 flex flex-wrap items-center gap-2 border-b border-[#30363D] text-xs text-[#8B949E]">
                                    <span className="text-[#C9D1D9] font-bold">Pull Request #3</span>
                                    <span>merged</span>
                                    <span className="text-[#D29922] bg-[#D29922]/10 border border-[#D29922]/20 px-1.5 py-0.5 rounded font-mono">feat/projects</span>
                                </div>
                                {data.projects.map((project, i: number) => (
                                    <div key={i} className="flex flex-col px-4 py-4 border-b border-[#30363D] last:border-0 hover:bg-[#161B22] transition-colors group">
                                        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-4 mb-2">
                                            <span className="font-semibold text-[#C9D1D9] text-sm md:text-base group-hover:text-[#58A6FF] transition-colors cursor-pointer">
                                                feat: shipped {project.title}
                                            </span>
                                            <div className="flex items-center gap-3 shrink-0">
                                                <CommitHash seed={i + 300} />
                                            </div>
                                        </div>
                                        {project.desc && <p className="text-[#8B949E] text-xs md:text-sm mt-1 mb-3 leading-relaxed">{project.desc}</p>}
                                        
                                        <div className="flex flex-wrap items-center justify-between gap-4 mt-auto border-t border-[#30363D] pt-3">
                                            <div className="flex flex-wrap gap-2">
                                                {Array.isArray(project.tech) && project.tech.map((t: string, j: number) => (
                                                    <span key={j} className="text-[10px] md:text-xs font-mono text-[#8B949E] bg-[#21262D] border border-[#30363D] px-2 py-0.5 rounded-full">{t}</span>
                                                ))}
                                            </div>
                                            <div className="flex gap-3">
                                                {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-[#8B949E] hover:text-[#58A6FF] transition-colors"><Github className="w-3.5 h-3.5" /> Source</a>}
                                                {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-[#8B949E] hover:text-[#58A6FF] transition-colors"><ExternalLink className="w-3.5 h-3.5" /> View</a>}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* SKILLS AS PACKAGE.JSON */}
                {hasSkills && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8 pt-6 border-t border-[#30363D]">
                        <div className="flex items-center gap-2 px-2 pb-4 text-[#C9D1D9] font-mono text-xs md:text-sm">
                            <span className="text-[#58A6FF]">package.json</span> — dependencies
                        </div>
                        <div className="flex flex-wrap gap-2 px-2">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="text-xs border border-[#30363D] rounded-full px-3 py-1.5 text-[#8B949E] bg-[#161B22] hover:bg-[#21262D] hover:text-white transition-all cursor-default shadow-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}

                <footer className="mt-16 pt-8 border-t border-[#30363D] text-center">
                    <p suppressHydrationWarning className="text-[#8B949E] text-xs font-mono">
                        © {new Date().getFullYear()} {data?.name || "Developer"}. Build Status: Passing.
                    </p>
                </footer>
            </main>
        </div>
    );
}
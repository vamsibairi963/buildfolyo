"use client";
import type { PortfolioData } from "@/types/portfolio";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
    const [displayed, setDisplayed] = useState("");
    const [done, setDone] = useState(false);
    useEffect(() => {
        let i = 0;
        const timer = setTimeout(() => {
            const interval = setInterval(() => {
                if (i < text.length) {
                    setDisplayed(text.slice(0, ++i));
                } else {
                    setDone(true);
                    clearInterval(interval);
                }
            }, 22);
            return () => clearInterval(interval);
        }, delay);
        return () => clearTimeout(timer);
    }, [text, delay]);
    return (
        <span>
            {displayed}
            {!done && <span className="animate-pulse">_</span>}
        </span>
    );
}

export default function TerminalStudentTemplate({ data }: { data: PortfolioData }) {
    const prompt = `${data?.name?.toLowerCase().replace(/\s+/g, ".") || "student"}@portfolio:~$`;

    return (
        <div className="min-h-screen bg-[#0C0C0C] text-[#00FF41] font-mono selection:bg-[#00FF41] selection:text-black">
            {/* Terminal header */}
            <div className="sticky top-0 z-20 bg-[#1a1a1a] border-b border-[#00FF41]/20 px-6 py-3 flex items-center gap-3">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <span className="text-[#00FF41]/60 text-xs ml-4">
                    Terminal — {data?.name || "Student Portfolio"} v1.0
                </span>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
                {/* whoami */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <p className="text-[#00FF41]/50 text-sm mb-1">{prompt} whoami</p>
                    <p className="text-2xl font-bold text-white">
                        <TypewriterText text={data?.name || "Student Developer"} delay={100} />
                    </p>
                    <p className="text-[#00FF41] mt-1">
                        <TypewriterText text={`→ ${data?.role || "CS Student & Developer"}`} delay={600} />
                    </p>
                    {data?.location && (
                        <p className="text-[#00FF41]/60 text-sm mt-1">
                            <TypewriterText text={`📍 ${data.location}`} delay={900} />
                        </p>
                    )}
                </motion.div>

                {/* cat bio.txt */}
                {data?.bio && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                        <p className="text-[#00FF41]/50 text-sm mb-2">{prompt} cat bio.txt</p>
                        <div className="bg-[#0A0A0A] border border-[#00FF41]/20 p-4 text-sm leading-relaxed text-gray-300">
                            {data.bio}
                        </div>
                    </motion.div>
                )}

                {/* Social links */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                    <p className="text-[#00FF41]/50 text-sm mb-2">{prompt} ./connect --all</p>
                    <div className="flex flex-wrap gap-3">
                        {data?.email && (
                            <a href={`mailto:${data.email}`} className="flex items-center gap-2 text-sm border border-[#00FF41]/30 px-4 py-2 hover:bg-[#00FF41]/10 transition-colors">
                                ✉ {data.email}
                            </a>
                        )}
                        {data?.socials?.github && (
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm border border-[#00FF41]/30 px-4 py-2 hover:bg-[#00FF41]/10 transition-colors">
                                <Github className="w-4 h-4" /> GitHub
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm border border-yellow-500/40 px-4 py-2 text-yellow-400 hover:bg-yellow-500/10 transition-colors">
                                <LeetCodeIcon className="w-4 h-4" /> LeetCode
                            </a>
                        )}
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm border border-[#00FF41]/60 px-4 py-2 bg-[#00FF41]/10 hover:bg-[#00FF41]/20 transition-colors">
                                <Download className="w-4 h-4" /> resume.pdf
                            </a>
                        )}
                    </div>
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                        <p className="text-[#00FF41]/50 text-sm mb-2">{prompt} ls ./skills/</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm">
                            {data.skills.map((skill: string, i: number) => (
                                <div key={i} className="flex items-center gap-3">
                                    <span className="text-[#00FF41]/40">drwxr-xr-x</span>
                                    <span className="text-white">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                        <p className="text-[#00FF41]/50 text-sm mb-2">{prompt} cat education.log</p>
                        <div className="space-y-3">
                            {data.education.map((edu, i: number) => (
                                <div key={i} className="border-l-2 border-[#00FF41]/40 pl-4 text-sm">
                                    <p className="text-white font-bold">{edu.school}</p>
                                    <p className="text-[#00FF41]/80">{edu.degree}</p>
                                    <p className="text-[#00FF41]/40">[{edu.duration}]</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
                        <p className="text-[#00FF41]/50 text-sm mb-2">{prompt} cat experience.log</p>
                        <div className="space-y-4">
                            {data.experience.map((job, i: number) => (
                                <div key={i} className="border-l-2 border-[#00FF41]/40 pl-4 text-sm">
                                    <p className="text-white font-bold">{job.role}</p>
                                    <p className="text-[#00FF41]/80">@ {job.company} <span className="text-[#00FF41]/40">[{job.duration}]</span></p>
                                    {job.description && <p className="text-gray-400 mt-1 leading-relaxed">{job.description}</p>}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                        <p className="text-[#00FF41]/50 text-sm mb-2">{prompt} ls -la ./projects/</p>
                        <div className="space-y-4">
                            {data.projects.map((project, i: number) => (
                                <div key={i} className="bg-[#0A0A0A] border border-[#00FF41]/20 p-4 hover:border-[#00FF41]/50 transition-colors">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <p className="text-[#00FF41] font-bold">{project.title}/</p>
                                            <p className="text-gray-400 text-sm mt-1">{project.desc}</p>
                                            {project.tech?.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    {project.tech.map((t: string, j: number) => (
                                                        <span key={j} className="text-xs bg-[#00FF41]/10 text-[#00FF41]/80 px-2 py-0.5 border border-[#00FF41]/20">{t}</span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex gap-2 shrink-0">
                                            {project.github && (
                                                <a href={project.github} target="_blank" rel="noreferrer" className="text-[#00FF41]/60 hover:text-[#00FF41]">
                                                    <Github className="w-4 h-4" />
                                                </a>
                                            )}
                                            {project.link && (
                                                <a href={project.link} target="_blank" rel="noreferrer" className="text-[#00FF41]/60 hover:text-[#00FF41]">
                                                    <ExternalLink className="w-4 h-4" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Footer */}
                <div className="pt-8 border-t border-[#00FF41]/20 text-[#00FF41]/30 text-xs">
                    <p>{prompt} exit 0</p>
                    <p className="mt-1">Process exited with code 0. © {new Date().getFullYear()} {data?.name || "Student"}</p>
                </div>
            </div>
        </div>
    );
}

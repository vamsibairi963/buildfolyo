"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, GitBranch, GitCommit, GitMerge } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function BranchFlowTemplate({ data }: { data: any }) {
    const items = [
        ...(data?.education?.map((e: any) => ({ type: "edu", ...e })) || []),
        ...(data?.experience?.map((e: any) => ({ type: "exp", ...e })) || []),
        ...(data?.projects?.map((e: any) => ({ type: "proj", ...e })) || []),
    ];

    return (
        <div className="min-h-screen bg-[#0D1117] text-white font-sans selection:bg-purple-500/30">
            {/* Header */}
            <div className="sticky top-0 z-20 bg-[#161B22] border-b border-[#30363D] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <GitBranch className="w-5 h-5 text-purple-400" />
                    <span className="font-black text-white">{data?.name || "Developer"}</span>
                    <span className="text-xs bg-purple-500/20 border border-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full">main</span>
                </div>
                <div className="flex gap-3 items-center">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/50 hover:text-yellow-400"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="text-xs border border-[#30363D] px-4 py-1.5 rounded-lg hover:bg-[#21262D] transition-colors font-medium flex items-center gap-1.5">
                            <Download className="w-3 h-3" /> Resume
                        </a>
                    )}
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 py-10">
                {/* Hero */}
                <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-6 mb-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-black text-xl">
                            {data?.name?.charAt(0) || "D"}
                        </div>
                        <div>
                            <h1 className="text-2xl font-black">{data?.name || "Developer"}</h1>
                            <p className="text-[#8B949E] text-sm">{data?.role || "Software Engineer"}</p>
                        </div>
                    </div>
                    {data?.bio && <p className="text-[#8B949E] leading-relaxed mb-4">{data.bio}</p>}
                    <div className="flex flex-wrap gap-2">
                        {data?.email && <a href={`mailto:${data.email}`} className="text-xs border border-[#30363D] px-3 py-1.5 rounded-md hover:bg-[#21262D] flex items-center gap-1"><Mail className="w-3 h-3" /> Email</a>}
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-xs border border-[#30363D] px-3 py-1.5 rounded-md hover:bg-[#21262D] flex items-center gap-1"><Github className="w-3 h-3" /> GitHub</a>}
                    </div>
                </div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <div className="mb-8">
                        <div className="flex items-center gap-2 text-xs text-[#8B949E] mb-4">
                            <GitCommit className="w-3 h-3" /> TECH STACK
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((s: string, i: number) => (
                                <span key={i} className="text-xs border border-[#30363D] rounded-full px-3 py-1 text-[#8B949E] hover:text-white hover:border-white/30 transition-colors cursor-default">{s}</span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Git graph */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-blue-500 to-transparent" />

                    <div className="space-y-6 pl-10">
                        {data?.education?.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="absolute left-0 w-7 h-7 rounded-full bg-[#238636] border-2 border-[#0D1117] flex items-center justify-center z-10">
                                        <span className="text-xs">🎓</span>
                                    </div>
                                    <span className="text-xs font-bold text-[#3FB950] uppercase tracking-widest">Education</span>
                                </div>
                                {data.education.map((edu: any, i: number) => (
                                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                                        className="bg-[#161B22] border border-[#30363D] rounded-lg p-4 mb-3 hover:border-[#3FB950]/40 transition-colors"
                                    >
                                        <p className="font-bold text-white">{edu.school}</p>
                                        <p className="text-sm text-[#8B949E] mt-0.5">{edu.degree}</p>
                                        <p className="text-xs text-[#8B949E]/60 mt-1 font-mono">{edu.duration}</p>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {data?.experience?.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="absolute left-0 w-7 h-7 rounded-full bg-[#1F6FEB] border-2 border-[#0D1117] flex items-center justify-center z-10">
                                        <span className="text-xs">💼</span>
                                    </div>
                                    <span className="text-xs font-bold text-[#58A6FF] uppercase tracking-widest">Experience</span>
                                </div>
                                {data.experience.map((job: any, i: number) => (
                                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                                        className="bg-[#161B22] border border-[#30363D] rounded-lg p-4 mb-3 hover:border-[#58A6FF]/40 transition-colors"
                                    >
                                        <div className="flex flex-wrap justify-between gap-2 mb-1">
                                            <p className="font-bold text-white">{job.role}</p>
                                            <span className="text-xs text-[#8B949E] font-mono">{job.duration}</span>
                                        </div>
                                        <p className="text-sm text-[#58A6FF] font-medium mb-1">{job.company}</p>
                                        {job.description && <p className="text-xs text-[#8B949E] leading-relaxed">{job.description}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {data?.projects?.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="absolute left-0 w-7 h-7 rounded-full bg-[#9E46D8] border-2 border-[#0D1117] flex items-center justify-center z-10">
                                        <span className="text-xs">🚀</span>
                                    </div>
                                    <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">Projects</span>
                                </div>
                                {data.projects.map((project: any, i: number) => (
                                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                                        className="bg-[#161B22] border border-[#30363D] rounded-lg p-4 mb-3 hover:border-purple-500/40 transition-colors group"
                                    >
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <p className="font-bold text-white">{project.title}</p>
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><Github className="w-3.5 h-3.5" /></a>}
                                                {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-xs text-[#8B949E] mb-2">{project.desc}</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {project.tech?.map((t: string, j: number) => (
                                                <span key={j} className="text-[10px] text-purple-300/60 bg-purple-500/10 border border-purple-500/20 px-1.5 py-0.5 rounded font-mono">{t}</span>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

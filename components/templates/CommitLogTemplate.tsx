"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, GitCommit, GitMerge } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

function CommitHash({ seed }: { seed: number }) {
    const chars = "0123456789abcdef";
    const hash = Array.from({ length: 7 }, (_, i) => chars[(seed * (i + 3) * 97) % 16]).join("");
    return <span className="font-mono text-xs text-yellow-500 bg-yellow-500/10 px-1.5 py-0.5 rounded">{hash}</span>;
}

export default function CommitLogTemplate({ data }: { data: any }) {
    return (
        <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3] font-mono text-sm selection:bg-[#264F78]">
            {/* GitHub-style header */}
            <div className="sticky top-0 z-20 bg-[#161B22] border-b border-[#30363D] px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-black text-sm">
                        {data?.name?.charAt(0) || "D"}
                    </div>
                    <span className="font-bold text-white">{data?.name || "Developer"}</span>
                    <span className="text-[#8B949E]">/</span>
                    <span className="font-bold text-[#58A6FF]">portfolio</span>
                    <span className="text-xs text-[#8B949E] border border-[#30363D] px-2 py-0.5 rounded-full ml-2">Public</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && (
                        <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/70 hover:text-yellow-400 transition-colors">
                            <LeetCodeIcon className="w-5 h-5" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="text-xs border border-[#30363D] px-3 py-1.5 rounded-md hover:bg-[#21262D] transition-colors flex items-center gap-1.5">
                            <Download className="w-3 h-3" /> Resume
                        </a>
                    )}
                </div>
            </div>

            {/* Repo stats */}
            <div className="bg-[#161B22] border-b border-[#30363D] px-6 py-2 flex items-center gap-6 text-xs text-[#8B949E]">
                <span>⭐ {data?.skills?.length || 0} stars</span>
                <span>🍴 {data?.projects?.length || 0} projects</span>
                <span>👁 {data?.experience?.length || 0} jobs</span>
                {data?.location && <span>📍 {data.location}</span>}
                {data?.email && <a href={`mailto:${data.email}`} className="text-[#58A6FF] hover:underline">{data.email}</a>}
            </div>

            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* README */}
                {data?.bio && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-10 bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363D] bg-[#21262D]">
                            <span className="text-white font-bold text-sm">📖 README.md</span>
                        </div>
                        <div className="p-6 text-gray-300 leading-relaxed font-sans">
                            <h1 className="text-2xl font-black text-white mb-3">
                                Hi, I&apos;m {data.name || "Developer"} 👋
                            </h1>
                            <h2 className="text-lg font-bold text-[#58A6FF] mb-4">{data.role}</h2>
                            <p>{data.bio}</p>
                        </div>
                    </motion.div>
                )}

                {/* Commit log header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-[#8B949E] text-xs">
                        <GitCommit className="w-4 h-4" />
                        <span><strong className="text-white">{(data?.experience?.length || 0) + (data?.education?.length || 0) + (data?.projects?.length || 0)}</strong> commits on main</span>
                    </div>
                </div>

                {/* Commit entries for Experience */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-6">
                        <div className="bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden">
                            <div className="bg-[#21262D] px-4 py-2 flex items-center gap-2 border-b border-[#30363D] text-xs text-[#8B949E]">
                                <GitMerge className="w-3 h-3 text-purple-400" />
                                <span className="text-purple-400 font-bold">feat/experience</span>
                                <span>merged into main</span>
                            </div>
                            {data.experience.map((job: any, i: number) => (
                                <div key={i} className="flex items-start gap-4 px-4 py-3 border-b border-[#30363D] last:border-0 hover:bg-[#21262D] transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex-shrink-0 flex items-center justify-center text-white text-xs font-black mt-1">
                                        {job.company?.charAt(0) || "J"}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-baseline justify-between gap-4 flex-wrap">
                                            <span className="font-bold text-white text-sm hover:text-[#58A6FF] cursor-pointer">
                                                feat: joined {job.company} as {job.role}
                                            </span>
                                            <CommitHash seed={i + 100} />
                                        </div>
                                        {job.description && (
                                            <p className="text-[#8B949E] text-xs mt-1 leading-relaxed truncate">{job.description}</p>
                                        )}
                                        <p className="text-[#8B949E] text-xs mt-1">{job.duration}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Education commits */}
                {data?.education?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-6">
                        <div className="bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden">
                            <div className="bg-[#21262D] px-4 py-2 flex items-center gap-2 border-b border-[#30363D] text-xs text-[#8B949E]">
                                <GitMerge className="w-3 h-3 text-green-400" />
                                <span className="text-green-400 font-bold">feat/education</span>
                                <span>merged into main</span>
                            </div>
                            {data.education.map((edu: any, i: number) => (
                                <div key={i} className="flex items-start gap-4 px-4 py-3 border-b border-[#30363D] last:border-0 hover:bg-[#21262D] transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex-shrink-0 flex items-center justify-center text-white text-xs font-black mt-1">
                                        {edu.school?.charAt(0) || "U"}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-baseline justify-between gap-4 flex-wrap">
                                            <span className="font-bold text-white text-sm">
                                                chore: enrolled at {edu.school}
                                            </span>
                                            <CommitHash seed={i + 200} />
                                        </div>
                                        <p className="text-[#8B949E] text-xs mt-1">{edu.degree} · {edu.duration}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-6">
                        <div className="bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden">
                            <div className="bg-[#21262D] px-4 py-2 border-b border-[#30363D] text-xs text-[#8B949E]">
                                package.json — dependencies
                            </div>
                            <div className="p-4 flex flex-wrap gap-2">
                                {data.skills.map((skill: string, i: number) => (
                                    <span key={i} className="text-xs border border-[#30363D] rounded-full px-3 py-1 text-[#E6EDF3] hover:bg-[#21262D] transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                        <div className="bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden">
                            <div className="bg-[#21262D] px-4 py-2 flex items-center gap-2 border-b border-[#30363D] text-xs text-[#8B949E]">
                                <GitMerge className="w-3 h-3 text-yellow-400" />
                                <span className="text-yellow-400 font-bold">feat/projects</span>
                            </div>
                            {data.projects.map((project: any, i: number) => (
                                <div key={i} className="flex items-start gap-4 px-4 py-4 border-b border-[#30363D] last:border-0 hover:bg-[#21262D] transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex-shrink-0 flex items-center justify-center text-white text-xs font-black mt-1">
                                        {project.title?.charAt(0) || "P"}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-baseline justify-between gap-4 flex-wrap">
                                            <span className="font-bold text-white text-sm">feat: shipped {project.title}</span>
                                            <CommitHash seed={i + 300} />
                                        </div>
                                        <p className="text-[#8B949E] text-xs mt-1">{project.desc}</p>
                                        <div className="flex items-center gap-3 mt-2">
                                            {project.tech?.slice(0, 3).map((t: string, j: number) => (
                                                <span key={j} className="text-[10px] text-[#8B949E]">● {t}</span>
                                            ))}
                                            <div className="flex gap-2 ml-auto">
                                                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><Github className="w-3.5 h-3.5" /></a>}
                                                {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

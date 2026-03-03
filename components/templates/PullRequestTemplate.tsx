"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function PullRequestTemplate({ data }: { data: any }) {
    const prNumber = Math.floor((data?.name?.length || 5) * 37 + 142);

    return (
        <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3] font-sans selection:bg-[#264F78]">
            {/* GitHub-style nav */}
            <div className="sticky top-0 z-20 bg-[#161B22] border-b border-[#30363D] px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3 font-mono text-sm">
                    <span className="text-[#58A6FF]">{data?.name || "developer"}</span>
                    <span className="text-[#8B949E]">/</span>
                    <span className="text-[#58A6FF]">portfolio</span>
                    <span className="text-[#8B949E] mx-1">#</span>
                    <span className="text-white font-bold">{prNumber}</span>
                </div>
                <div className="flex gap-2">
                    {data?.socials?.github && (
                        <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white p-1">
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/70 hover:text-yellow-400 p-1">
                            <LeetCodeIcon className="w-5 h-5" />
                        </a>
                    )}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* PR Title */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-white mb-2">
                        feat: hire {data?.name || "Developer"} as {data?.role || "Software Engineer"} 🚀
                        <span className="text-[#8B949E] text-lg ml-2">#{prNumber}</span>
                    </h1>
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-1.5 text-xs bg-[#238636] text-white px-3 py-1 rounded-full font-bold">
                            ● Open
                        </span>
                        <span className="text-[#8B949E] text-sm">
                            <strong className="text-white">{data?.name || "Developer"}</strong> wants to merge <strong className="text-white">{data?.experience?.length || 3} jobs</strong> of experience into your team
                        </span>
                    </div>
                </div>

                {/* PR Body — bio as description */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-6">
                    <div>
                        {data?.bio && (
                            <div className="bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden mb-6">
                                <div className="flex items-center gap-3 px-4 py-3 border-b border-[#30363D] bg-[#21262D]">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-black text-sm">
                                        {data.name?.charAt(0) || "D"}
                                    </div>
                                    <span className="font-bold text-white text-sm">{data.name || "Developer"}</span>
                                    <span className="text-[#8B949E] text-xs">commented</span>
                                </div>
                                <div className="p-6">
                                    <div className="mb-4">
                                        <h3 className="font-bold text-[#E6EDF3] mb-2">## Description</h3>
                                        <p className="text-[#8B949E] leading-relaxed">{data.bio}</p>
                                    </div>
                                    {data?.email && (
                                        <div className="mt-4 pt-4 border-t border-[#30363D]">
                                            <p className="text-[#8B949E] text-sm">
                                                <strong className="text-white">Contact:</strong>{" "}
                                                <a href={`mailto:${data.email}`} className="text-[#58A6FF] hover:underline flex items-center gap-1 inline-flex">
                                                    <Mail className="w-3 h-3" /> {data.email}
                                                </a>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Experience as commits */}
                        {data?.experience?.length > 0 && (
                            <div className="bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden mb-6">
                                <div className="px-4 py-3 border-b border-[#30363D] bg-[#21262D] text-sm font-bold text-white">
                                    📋 Commits ({data.experience.length} positions)
                                </div>
                                <div className="divide-y divide-[#30363D]">
                                    {data.experience.map((job: any, i: number) => (
                                        <div key={i} className="px-4 py-4">
                                            <div className="flex items-start gap-3">
                                                <span className="text-[#238636] mt-0.5">✔</span>
                                                <div className="flex-1">
                                                    <p className="font-bold text-white text-sm">{job.role} @ {job.company}</p>
                                                    <p className="text-[#8B949E] text-xs mt-0.5">{job.duration}</p>
                                                    {job.description && <p className="text-[#8B949E] text-xs mt-2 leading-relaxed">{job.description}</p>}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Education */}
                        {data?.education?.length > 0 && (
                            <div className="bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden mb-6">
                                <div className="px-4 py-3 border-b border-[#30363D] bg-[#21262D] text-sm font-bold text-white">
                                    🎓 Education Background
                                </div>
                                <div className="divide-y divide-[#30363D]">
                                    {data.education.map((edu: any, i: number) => (
                                        <div key={i} className="px-4 py-4 flex justify-between items-start">
                                            <div>
                                                <p className="font-bold text-white text-sm">{edu.school}</p>
                                                <p className="text-[#8B949E] text-xs">{edu.degree}</p>
                                            </div>
                                            <span className="text-xs text-[#8B949E] border border-[#30363D] px-2 py-0.5 rounded-full">{edu.duration}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Projects */}
                        {data?.projects?.length > 0 && (
                            <div className="bg-[#161B22] border border-[#30363D] rounded-md overflow-hidden">
                                <div className="px-4 py-3 border-b border-[#30363D] bg-[#21262D] text-sm font-bold text-white">
                                    🚀 Files Changed (Projects)
                                </div>
                                <div className="divide-y divide-[#30363D]">
                                    {data.projects.map((project: any, i: number) => (
                                        <div key={i} className="p-4">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-xs text-[#3FB950] font-mono bg-[#3FB950]/10 px-1.5 py-0.5 rounded">+{89 + i * 7}</span>
                                                <span className="text-xs text-[#F85149] font-mono bg-[#F85149]/10 px-1.5 py-0.5 rounded">-{12 + i * 3}</span>
                                                <span className="font-mono text-[#58A6FF] text-sm">{project.title.toLowerCase().replace(/\s+/g, "-")}.tsx</span>
                                                <div className="ml-auto flex gap-2">
                                                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><Github className="w-3.5 h-3.5" /></a>}
                                                    {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                                </div>
                                            </div>
                                            <p className="text-[#8B949E] text-xs">{project.desc}</p>
                                            {project.tech?.length > 0 && (
                                                <div className="flex gap-1.5 mt-2 flex-wrap">
                                                    {project.tech.map((t: string, j: number) => (
                                                        <span key={j} className="text-[10px] bg-[#21262D] border border-[#30363D] px-2 py-0.5 rounded-full text-[#8B949E]">{t}</span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* PR Sidebar */}
                    <div className="space-y-4">
                        {/* Reviewers */}
                        <div className="bg-[#161B22] border border-[#30363D] rounded-md p-4">
                            <h3 className="text-xs font-bold text-[#8B949E] uppercase mb-3">Reviewers</h3>
                            <p className="text-sm text-[#58A6FF]">+ Add your team</p>
                        </div>

                        {/* Labels */}
                        {data?.skills?.length > 0 && (
                            <div className="bg-[#161B22] border border-[#30363D] rounded-md p-4">
                                <h3 className="text-xs font-bold text-[#8B949E] uppercase mb-3">Labels</h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {data.skills.slice(0, 8).map((skill: string, i: number) => {
                                        const colors = ["bg-blue-500/20 text-blue-400 border-blue-500/30", "bg-purple-500/20 text-purple-400 border-purple-500/30", "bg-green-500/20 text-green-400 border-green-500/30", "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"];
                                        return (
                                            <span key={i} className={`text-xs border px-2 py-0.5 rounded-full ${colors[i % colors.length]}`}>{skill}</span>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* CTA */}
                        <div className="bg-[#161B22] border border-[#30363D] rounded-md p-4 space-y-2">
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 bg-[#238636] hover:bg-[#2ea043] text-white text-sm font-bold px-4 py-2 rounded-md transition-colors">
                                    <Download className="w-4 h-4" /> Download Resume
                                </a>
                            )}
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className="w-full flex items-center justify-center gap-2 border border-[#30363D] hover:bg-[#21262D] text-white text-sm font-bold px-4 py-2 rounded-md transition-colors">
                                    <Mail className="w-4 h-4" /> Send Message
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

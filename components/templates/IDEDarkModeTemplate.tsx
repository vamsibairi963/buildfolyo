"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, ChevronRight, Folder, FileText } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function IDEDarkModeTemplate({ data }: { data: any }) {
    const [activeFile, setActiveFile] = useState("projects");

    const files = [
        { id: "projects", icon: "📦", label: "projects.tsx" },
        { id: "experience", icon: "💼", label: "experience.ts" },
        { id: "education", icon: "🎓", label: "education.ts" },
        { id: "skills", icon: "⚡", label: "skills.json" },
    ];

    return (
        <div className="min-h-screen bg-[#1E1E1E] text-[#D4D4D4] font-mono text-sm flex flex-col">
            {/* Title bar */}
            <div className="h-9 bg-[#323233] flex items-center justify-between px-4 shrink-0">
                <div className="flex gap-1.5 items-center">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <span className="text-xs text-[#858585]">{data?.name || "Developer"} — Portfolio IDE</span>
                <div className="flex gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#858585] hover:text-white"><Github className="w-3.5 h-3.5" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/60 hover:text-yellow-400"><LeetCodeIcon className="w-3.5 h-3.5" /></a>}
                </div>
            </div>

            {/* Tab bar */}
            <div className="bg-[#252526] border-b border-[#252526] flex shrink-0">
                {files.map(f => (
                    <button key={f.id} onClick={() => setActiveFile(f.id)}
                        className={`px-5 py-2.5 text-xs flex items-center gap-1.5 border-r border-[#2D2D2D] transition-colors ${activeFile === f.id ? "bg-[#1E1E1E] text-white border-t-2 border-t-[#007ACC]" : "text-[#858585] hover:bg-[#2D2D2D]"
                            }`}
                    >
                        <span>{f.icon}</span> {f.label}
                    </button>
                ))}
            </div>

            <div className="flex flex-1 overflow-hidden min-h-0">
                {/* File tree sidebar */}
                <div className="w-52 bg-[#252526] border-r border-[#3C3C3C] p-2 flex-shrink-0 overflow-y-auto">
                    <div className="text-[10px] uppercase tracking-widest text-[#BBBCBD] px-2 py-1.5 font-bold">EXPLORER</div>
                    <div className="mt-2">
                        <div className="flex items-center gap-1 px-2 py-1 text-[#D4D4D4] text-xs">
                            <ChevronRight className="w-3 h-3" /> <Folder className="w-3.5 h-3.5 text-[#DCB67A]" /> <span>portfolio</span>
                        </div>
                        {files.map(f => (
                            <button key={f.id} onClick={() => setActiveFile(f.id)}
                                className={`w-full flex items-center gap-1.5 px-5 py-1 text-xs transition-colors ${activeFile === f.id ? "bg-[#094771] text-white" : "text-[#858585] hover:bg-[#2A2D2E]"}`}
                            >
                                <FileText className="w-3 h-3 text-[#519ABA]" /> {f.label}
                            </button>
                        ))}
                        <div className="px-5 py-1 text-xs text-[#858585]">bio.md</div>
                    </div>

                    {/* Bio in sidebar */}
                    <div className="mt-4 px-3 py-2 border-t border-[#3C3C3C]">
                        <p className="text-[10px] text-[#858585] mb-2 font-bold uppercase">README</p>
                        <p className="text-xs text-[#D4D4D4] font-bold">{data?.name || "Developer"}</p>
                        <p className="text-xs text-[#9CDCFE]">{data?.role || "Engineer"}</p>
                        {data?.email && <a href={`mailto:${data.email}`} className="text-xs text-[#CE9178] hover:underline block mt-1 truncate">{data.email}</a>}
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="mt-2 text-[10px] flex items-center gap-1 border border-[#007ACC] text-[#007ACC] px-2 py-1 hover:bg-[#007ACC] hover:text-white transition-colors">
                                <Download className="w-2.5 h-2.5" /> Resume
                            </a>
                        )}
                    </div>
                </div>

                {/* Main editor panel */}
                <div className="flex-1 overflow-y-auto bg-[#1E1E1E] p-8">
                    {activeFile === "projects" && data?.projects?.length > 0 && (
                        <div className="space-y-6">
                            <div className="text-[#6A9955] text-xs mb-4">{"// projects.tsx — Shipped work"}</div>
                            {data.projects.map((project: any, i: number) => (
                                <div key={i} className="border border-[#3C3C3C] rounded-md p-5 hover:border-[#007ACC] transition-colors group">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <span className="text-[#DCDCAA]">{project.title}</span>
                                            <span className="text-[#D4D4D4]">()</span>
                                            <span className="text-[#D4D4D4]">{" {"}</span>
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-[#858585] hover:text-white"><Github className="w-4 h-4" /></a>}
                                            {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-[#858585] hover:text-white"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    {project.desc && <p className="text-[#9CDCFE] text-xs ml-4 mt-2">{project.desc}</p>}
                                    {project.tech?.length > 0 && (
                                        <div className="ml-4 mt-2 flex flex-wrap gap-2">
                                            {project.tech.map((t: string, j: number) => (
                                                <span key={j} className="text-xs text-[#CE9178]">&ldquo;{t}&rdquo;</span>
                                            ))}
                                        </div>
                                    )}
                                    <div className="text-[#D4D4D4] mt-2">{"}"}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeFile === "experience" && (
                        <div className="space-y-4">
                            <div className="text-[#6A9955] text-xs mb-4">{"// experience.ts — Career timeline"}</div>
                            {data?.experience?.map((job: any, i: number) => (
                                <div key={i} className="border-l-2 border-[#007ACC] pl-4 py-2">
                                    <span className="text-[#DCDCAA] font-bold">{job.role}</span>
                                    <span className="text-[#D4D4D4]">{" @ "}</span>
                                    <span className="text-[#CE9178]">{job.company}</span>
                                    <span className="text-[#858585] ml-4 text-xs">{job.duration}</span>
                                    {job.description && <p className="text-[#9CDCFE] text-xs mt-1">{job.description}</p>}
                                </div>
                            ))}
                        </div>
                    )}

                    {activeFile === "education" && (
                        <div className="space-y-4">
                            <div className="text-[#6A9955] text-xs mb-4">{"// education.ts — Academic background"}</div>
                            {data?.education?.map((edu: any, i: number) => (
                                <div key={i} className="border-l-2 border-[#4EC9B0] pl-4 py-2">
                                    <span className="text-[#4EC9B0] font-bold">{edu.school}</span>
                                    <p className="text-[#D4D4D4] text-xs mt-0.5">{edu.degree}</p>
                                    <span className="text-[#858585] text-xs">{edu.duration}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeFile === "skills" && (
                        <div>
                            <div className="text-[#6A9955] text-xs mb-4">{"// skills.json — Tech arsenal"}</div>
                            <span className="text-[#D4D4D4]">{"["}</span>
                            <div className="flex flex-wrap gap-2 my-4 ml-4">
                                {data?.skills?.map((skill: string, i: number) => (
                                    <span key={i} className="text-[#CE9178]">&ldquo;{skill}&rdquo;{i < data.skills.length - 1 ? "," : ""}</span>
                                ))}
                            </div>
                            <span className="text-[#D4D4D4]">{"]"}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Status bar */}
            <div className="h-6 bg-[#007ACC] flex items-center justify-between px-4 text-white text-[10px] font-medium shrink-0">
                <span>⎇ main</span>
                <span>UTF-8</span>
            </div>
        </div>
    );
}

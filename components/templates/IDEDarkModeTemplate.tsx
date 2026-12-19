"use client";
import type { PortfolioData } from "@/types/portfolio";

import { useState } from "react";
import { Github, ExternalLink, Download, ChevronRight, Folder, FileText, Menu } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function IDEDarkModeTemplate({ data }: { data: PortfolioData }) {
    // Dynamically generate tabs based on available data
    const availableFiles = [
        (data?.bio || data?.email || data?.name) ? { id: "readme", icon: "📝", label: "README.md" } : null,
        (Array.isArray(data?.experience) && data.experience.length > 0) ? { id: "experience", icon: "💼", label: "experience.ts" } : null,
        (Array.isArray(data?.education) && data.education.length > 0) ? { id: "education", icon: "🎓", label: "education.ts" } : null,
        (Array.isArray(data?.projects) && data.projects.length > 0) ? { id: "projects", icon: "📦", label: "projects.tsx" } : null,
        (Array.isArray(data?.skills) && data.skills.length > 0) ? { id: "skills", icon: "⚡", label: "skills.json" } : null,
    ].filter(Boolean) as { id: string, icon: string, label: string }[];

    const [selectedFile, setActiveFile] = useState(availableFiles[0]?.id || "");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const activeFile = availableFiles.some(file => file.id === selectedFile)
        ? selectedFile : availableFiles[0]?.id;

    if (availableFiles.length === 0) {
        return <div className="min-h-screen bg-[#1E1E1E] text-white flex items-center justify-center font-mono">No data provided.</div>;
    }

    return (
        <div className="min-h-screen bg-[#1E1E1E] text-[#D4D4D4] font-mono text-sm flex flex-col selection:bg-[#264F78]">
            
            {/* Title bar */}
            <div className="h-10 bg-[#323233] flex items-center justify-between px-4 shrink-0 border-b border-[#111]">
                <div className="flex gap-4 items-center">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-inner" />
                        <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-inner" />
                        <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-inner" />
                    </div>
                    {/* Mobile Menu Toggle */}
                    <button className="md:hidden text-[#858585] hover:text-white" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        <Menu size={16} />
                    </button>
                </div>
                <span className="text-xs text-[#858585] font-medium tracking-wide truncate max-w-[50%] text-center">
                    {data?.name ? `${data.name.replace(/\s+/g, '_')}_portfolio` : "portfolio"} — Visual Studio Code
                </span>
                <div className="flex gap-4">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#858585] hover:text-white transition-colors"><Github size={16} /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-[#858585] hover:text-[#FFA116] transition-colors"><span className="w-4 h-4 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span></a>}
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden min-h-0 relative">
                
                {/* File tree sidebar (Hidden on mobile unless toggled) */}
                <div className={`${sidebarOpen ? 'block absolute z-20 h-full shadow-2xl' : 'hidden'} md:block md:relative w-64 bg-[#252526] border-r border-[#3C3C3C] flex-shrink-0 flex flex-col transition-all`}>
                    <div className="text-[11px] uppercase tracking-widest text-[#BBBCBD] px-4 py-3 font-bold flex items-center gap-2">
                        <ChevronRight size={14} className="rotate-90" /> EXPLORER
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <div className="flex items-center gap-1.5 px-4 py-1.5 text-[#D4D4D4] font-bold text-xs mb-1">
                            <ChevronRight size={14} className="rotate-90" /> <Folder size={14} className="text-[#DCB67A] fill-current" /> <span>{data?.name?.split(" ")[0].toLowerCase() || "user"}-portfolio</span>
                        </div>
                        {availableFiles.map(f => (
                            <button key={f.id} onClick={() => { setActiveFile(f.id); setSidebarOpen(false); }}
                                className={`w-full flex items-center gap-2 px-8 py-1.5 text-xs transition-colors border-l-2 ${activeFile === f.id ? "bg-[#37373D] text-[#fff] border-[#007ACC]" : "border-transparent text-[#cccccc] hover:bg-[#2A2D2E]"}`}
                            >
                                <FileText size={14} className={f.id === 'readme' ? 'text-[#519ABA]' : f.id === 'skills' ? 'text-[#CBCB41]' : 'text-[#42A5F5]'} /> {f.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main editor area */}
                <div className="flex-1 flex flex-col min-w-0 bg-[#1E1E1E]">
                    
                    {/* Horizontal Tab bar */}
                    <div className="bg-[#2D2D2D] flex shrink-0 overflow-x-auto scrollbar-hide">
                        {availableFiles.map(f => (
                            <button key={f.id} onClick={() => setActiveFile(f.id)}
                                className={`px-4 py-2.5 text-xs flex items-center gap-2 border-r border-[#1E1E1E] transition-colors whitespace-nowrap min-w-max ${activeFile === f.id ? "bg-[#1E1E1E] text-white border-t-2 border-t-[#007ACC]" : "bg-[#2D2D2D] text-[#858585] hover:bg-[#2B2D2E]"}`}
                            >
                                <span className="opacity-80">{f.icon}</span> {f.label}
                            </button>
                        ))}
                    </div>

                    {/* Editor Content Panel */}
                    <div className="flex-1 overflow-y-auto p-4 md:p-8 text-sm md:text-base leading-relaxed">
                        
                        {activeFile === "readme" && (
                            <div className="max-w-3xl space-y-6 animate-in fade-in duration-300">
                                <h1 className="text-3xl font-bold border-b border-[#3C3C3C] pb-2 text-white">
                                    {data?.name || "Developer Portfolio"}
                                </h1>
                                <p className="text-[#9CDCFE] text-lg font-medium">{data?.role || "Software Engineer"}</p>
                                
                                {data?.bio && (
                                    <div className="bg-[#252526] p-4 rounded-md border border-[#3C3C3C]">
                                        <p className="text-[#D4D4D4]">{data.bio}</p>
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold text-white mt-8 mb-4 border-b border-[#3C3C3C] pb-2">## Contact & Links</h3>
                                    <ul className="list-disc list-inside space-y-2 text-[#CE9178] ml-2">
                                        {data?.email && <li><a href={`mailto:${data.email}`} className="hover:underline">Email Me</a></li>}
                                        {data?.socials?.linkedin && <li><a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn Profile</a></li>}
                                        {data?.socials?.github && <li><a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:underline">GitHub Overview</a></li>}
                                        {data?.socials?.leetcode && <li><a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:underline">LeetCode Stats</a></li>}
                                        {(data?.socials?.resume || data?.resumeUrl) && (
                                            <li className="pt-2">
                                                <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs bg-[#007ACC] text-white px-3 py-1.5 rounded hover:bg-[#005A9E] transition-colors font-sans font-bold no-underline">
                                                    <Download size={14} /> Download Resume
                                                </a>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {activeFile === "experience" && (
                            <div className="space-y-2 animate-in fade-in duration-300">
                                <div className="text-[#6A9955] mb-6 select-none">{"/**\n * Professional Experience Timeline\n * Automatically generated from career data\n */"}</div>
                                <span className="text-[#569CD6]">export const</span> <span className="text-[#4FC1FF]">experience</span> <span className="text-[#D4D4D4]">= [</span>
                                
                                <div className="pl-4 md:pl-8 space-y-4 my-2 border-l border-[#404040] ml-2">
                                    {data.experience.map((job, i: number) => (
                                        <div key={i} className="hover:bg-[#2A2D2E]/50 p-2 rounded transition-colors group">
                                            <div className="text-[#D4D4D4]">{"{"}</div>
                                            <div className="pl-6">
                                                <span className="text-[#9CDCFE]">role</span><span className="text-[#D4D4D4]">: </span>
                                                <span className="text-[#CE9178]">&quot;{job.role}&quot;</span><span className="text-[#D4D4D4]">,</span>
                                            </div>
                                            <div className="pl-6">
                                                <span className="text-[#9CDCFE]">company</span><span className="text-[#D4D4D4]">: </span>
                                                <span className="text-[#CE9178]">&quot;{job.company}&quot;</span><span className="text-[#D4D4D4]">,</span>
                                            </div>
                                            <div className="pl-6">
                                                <span className="text-[#9CDCFE]">duration</span><span className="text-[#D4D4D4]">: </span>
                                                <span className="text-[#CE9178]">&quot;{job.duration}&quot;</span><span className="text-[#D4D4D4]">,</span>
                                            </div>
                                            {job.description && (
                                                <div className="pl-6 flex">
                                                    <span className="text-[#9CDCFE] shrink-0">description</span><span className="text-[#D4D4D4] shrink-0">: </span>
                                                    <span className="text-[#CE9178] ml-1">&quot;{job.description}&quot;</span>
                                                </div>
                                            )}
                                            <div className="text-[#D4D4D4]">{"}"}{i < data.experience.length - 1 ? "," : ""}</div>
                                        </div>
                                    ))}
                                </div>
                                <span className="text-[#D4D4D4]">];</span>
                            </div>
                        )}

                        {activeFile === "education" && (
                            <div className="space-y-2 animate-in fade-in duration-300">
                                <div className="text-[#6A9955] mb-6 select-none">{"// education.ts — Academic background"}</div>
                                <span className="text-[#569CD6]">const</span> <span className="text-[#4FC1FF]">educationData</span> <span className="text-[#D4D4D4]">= [</span>
                                
                                <div className="pl-4 md:pl-8 space-y-4 my-2 border-l border-[#404040] ml-2">
                                    {data.education.map((edu, i: number) => (
                                        <div key={i}>
                                            <div className="text-[#D4D4D4]">{"{"}</div>
                                            <div className="pl-6">
                                                <span className="text-[#9CDCFE]">institution</span><span className="text-[#D4D4D4]">: </span>
                                                <span className="text-[#CE9178]">&quot;{edu.school || edu.institution}&quot;</span><span className="text-[#D4D4D4]">,</span>
                                            </div>
                                            <div className="pl-6">
                                                <span className="text-[#9CDCFE]">degree</span><span className="text-[#D4D4D4]">: </span>
                                                <span className="text-[#CE9178]">&quot;{edu.degree}&quot;</span><span className="text-[#D4D4D4]">,</span>
                                            </div>
                                            <div className="pl-6">
                                                <span className="text-[#9CDCFE]">timeline</span><span className="text-[#D4D4D4]">: </span>
                                                <span className="text-[#CE9178]">&quot;{edu.duration}&quot;</span>
                                            </div>
                                            <div className="text-[#D4D4D4]">{"}"}{i < data.education.length - 1 ? "," : ""}</div>
                                        </div>
                                    ))}
                                </div>
                                <span className="text-[#D4D4D4]">];</span>
                            </div>
                        )}

                        {activeFile === "projects" && (
                            <div className="space-y-4 animate-in fade-in duration-300">
                                <div className="text-[#6A9955] mb-6 select-none">{"// projects.tsx — Shipped Work & Applications"}</div>
                                
                                <div className="space-y-8">
                                    {data.projects.map((project, i: number) => (
                                        <div key={i} className="font-mono">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-[#569CD6]">function</span> 
                                                <span className="text-[#DCDCAA] font-bold text-lg">{project.title.replace(/\s+/g, '')}</span>
                                                <span className="text-[#D4D4D4]">() {"{"}</span>
                                            </div>
                                            
                                            <div className="pl-4 md:pl-8 border-l border-[#404040] ml-2 space-y-2">
                                                <div className="text-[#6A9955]">{"/* "}{project.desc}{" */"}</div>
                                                
                                                {Array.isArray(project.tech) && project.tech.length > 0 && (
                                                    <div>
                                                        <span className="text-[#569CD6]">const</span> <span className="text-[#4FC1FF]">stack</span> <span className="text-[#D4D4D4]">= [</span>
                                                        {project.tech.map((t: string, j: number) => (
                                                            <span key={j} className="text-[#CE9178]">&quot;{t}&quot;{j < project.tech.length - 1 ? ", " : ""}</span>
                                                        ))}
                                                        <span className="text-[#D4D4D4]">];</span>
                                                    </div>
                                                )}

                                                <div className="flex gap-4 pt-2">
                                                    {project.github && (
                                                        <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#C586C0] hover:underline">
                                                            <Github size={14} /> source_code()
                                                        </a>
                                                    )}
                                                    {project.link && (
                                                        <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#C586C0] hover:underline">
                                                            <ExternalLink size={14} /> live_demo()
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="text-[#D4D4D4] mt-2">{"}"}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeFile === "skills" && (
                            <div className="animate-in fade-in duration-300">
                                <div className="text-[#6A9955] mb-4 select-none">{"// skills.json — Technical capabilities config"}</div>
                                <span className="text-[#D4D4D4]">{"{"}</span>
                                <div className="pl-6 md:pl-8 my-2 border-l border-[#404040] ml-2">
                                    <span className="text-[#9CDCFE]">&quot;technologies&quot;</span><span className="text-[#D4D4D4]">: [</span>
                                    <div className="pl-6 flex flex-wrap gap-x-2 my-2">
                                        {data.skills.map((skill: string, i: number) => (
                                            <span key={i} className="text-[#CE9178]">&quot;{skill}&quot;<span className="text-[#D4D4D4]">{i < data.skills.length - 1 ? "," : ""}</span></span>
                                        ))}
                                    </div>
                                    <span className="text-[#D4D4D4]">]</span>
                                </div>
                                <span className="text-[#D4D4D4]">{"}"}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Status bar */}
            <div className="h-6 bg-[#007ACC] flex items-center justify-between px-4 text-white text-[10px] md:text-xs font-medium shrink-0 shadow-[0_-2px_10px_rgba(0,0,0,0.2)] z-30">
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 bg-[#1F8AD2] px-2 h-full cursor-default hover:bg-[#3296D9]"><Github size={12}/> main*</span>
                    <span className="hidden md:inline cursor-default opacity-90 hover:opacity-100">0 errors, 0 warnings</span>
                </div>
                <div className="flex items-center gap-4 cursor-default">
                    <span suppressHydrationWarning className="opacity-90 hover:opacity-100">© {new Date().getFullYear()}</span>
                    <span className="hidden md:inline opacity-90 hover:opacity-100">UTF-8</span>
                    <span className="hidden md:inline opacity-90 hover:opacity-100">TypeScript React</span>
                </div>
            </div>
        </div>
    );
}
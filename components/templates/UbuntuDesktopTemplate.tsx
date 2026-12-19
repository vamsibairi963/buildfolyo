"use client";
import type { PortfolioData } from "@/types/portfolio";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MonitorIcon, Terminal, User, Briefcase, GraduationCap, Code2 } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

function Taskbar({ name }: { name: string }) {
    const [time, setTime] = useState("");
    
    useEffect(() => {
        const update = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        update();
        const t = setInterval(update, 1000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="h-8 bg-[#2C001E]/90 backdrop-blur-md flex items-center justify-between px-4 text-white text-xs select-none sticky top-0 z-[100]">
            <div className="flex items-center gap-3">
                <span className="text-orange-400 font-bold flex items-center gap-1 cursor-default">
                    <MonitorIcon className="w-3.5 h-3.5" /> Activities
                </span>
            </div>
            <span className="font-bold text-white/90 hidden sm:block">{name}</span>
            <span suppressHydrationWarning className="text-white/80 font-medium">{time}</span>
        </div>
    );
}

export default function UbuntuDesktopTemplate({ data }: { data: PortfolioData }) {
    const [openWindow, setOpenWindow] = useState<string>("about");

    // Strict Data Constraints: Only render if data exists
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-[#400B36] bg-gradient-to-br from-[#400B36] to-[#772953] font-sans selection:bg-orange-500/40 overflow-hidden flex flex-col">
            <Taskbar name={data?.name || "User"} />

            <div className="flex-1 flex flex-col md:flex-row p-4 gap-4 overflow-hidden">
                
                {/* Side Dock - Responsive for Mobile/Tablet */}
                <div className="bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl p-2 flex flex-row md:flex-col gap-2 justify-center items-center h-fit md:h-full">
                    <button 
                        onClick={() => setOpenWindow("about")}
                        className={`p-3 rounded-xl transition-all ${openWindow === 'about' ? 'bg-orange-600 shadow-lg' : 'hover:bg-white/10'}`}
                        title="About Me"
                    >
                        <User className="text-white w-6 h-6" />
                    </button>
                    
                    {hasProjects && (
                        <button 
                            onClick={() => setOpenWindow("projects")}
                            className={`p-3 rounded-xl transition-all ${openWindow === 'projects' ? 'bg-orange-600 shadow-lg' : 'hover:bg-white/10'}`}
                            title="Projects"
                        >
                            <Terminal className="text-white w-6 h-6" />
                        </button>
                    )}

                    {hasExperience && (
                        <button 
                            onClick={() => setOpenWindow("experience")}
                            className={`p-3 rounded-xl transition-all ${openWindow === 'experience' ? 'bg-orange-600 shadow-lg' : 'hover:bg-white/10'}`}
                            title="Experience"
                        >
                            <Briefcase className="text-white w-6 h-6" />
                        </button>
                    )}

                    {hasEducation && (
                        <button 
                            onClick={() => setOpenWindow("education")}
                            className={`p-3 rounded-xl transition-all ${openWindow === 'education' ? 'bg-orange-600 shadow-lg' : 'hover:bg-white/10'}`}
                            title="Education"
                        >
                            <GraduationCap className="text-white w-6 h-6" />
                        </button>
                    )}
                </div>

                {/* Main Window Area */}
                <div className="flex-1 relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={openWindow}
                            initial={{ opacity: 0, scale: 0.98, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.98, y: -10 }}
                            className="w-full h-full max-h-[80vh] md:max-h-none bg-[#300A24] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col"
                        >
                            {/* Window Top Bar */}
                            <div className="bg-[#3E3E3E] flex items-center gap-2 px-4 py-3 border-b border-black/30 shrink-0">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                                </div>
                                <span className="flex-1 text-center text-xs text-white/50 font-mono tracking-widest uppercase">
                                    {openWindow}.sh — terminal
                                </span>
                            </div>

                            {/* Window Content */}
                            <div className="flex-1 overflow-y-auto p-5 md:p-10 custom-scrollbar bg-[#300A24]">
                                
                                {openWindow === "about" && (
                                    <div className="max-w-2xl mx-auto space-y-8">
                                        <div className="flex flex-col items-center text-center space-y-4">
                                            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-orange-500 to-red-600 p-1">
                                                <div className="w-full h-full rounded-full bg-[#300A24] flex items-center justify-center text-4xl">
                                                    {data.name?.charAt(0) || "U"}
                                                </div>
                                            </div>
                                            <div>
                                                <h1 className="text-3xl font-black text-white">{data.name}</h1>
                                                <p className="text-orange-400 font-mono text-sm">{data.role || "Software Engineer"}</p>
                                            </div>
                                            {data.bio && <p className="text-white/70 leading-relaxed font-light italic">&quot;{data.bio}&quot;</p>}
                                        </div>

                                        {hasSkills && (
                                            <div className="space-y-4">
                                                <h3 className="text-white/40 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                                                    <Code2 size={14} /> Installed Skills
                                                </h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {data.skills.map((skill: string, i: number) => (
                                                        <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-orange-200 font-mono">
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div className="pt-8 border-t border-white/5 flex flex-wrap justify-center gap-6">
                                            {data.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" className="text-white/50 hover:text-white transition-colors"><Github size={22}/></a>}
                                            {data.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" className="text-white/50 hover:text-[#FFA116] transition-colors"><LeetCodeIcon className="w-5 h-5 fill-current"/></a>}
                                            {data.email && <a href={`mailto:${data.email}`} className="text-white/50 hover:text-white transition-colors"><Mail size={22}/></a>}
                                            {(data.resumeUrl || data.socials?.resume) && (
                                                <a href={formatUrl(data.resumeUrl || data.socials?.resume)} target="_blank" className="text-white/50 hover:text-orange-400 transition-colors flex items-center gap-1 text-sm font-bold">
                                                    <Download size={18}/> CV
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {openWindow === "projects" && hasProjects && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {data.projects.map((p, i: number) => (
                                            <div key={i} className="bg-black/20 border border-white/5 p-6 rounded-xl hover:border-orange-500/40 transition-all group">
                                                <div className="flex justify-between items-start mb-4">
                                                    <h3 className="text-white font-bold text-lg group-hover:text-orange-400 transition-colors">{p.title}</h3>
                                                    <div className="flex gap-3">
                                                        {p.github && <a href={formatUrl(p.github)} target="_blank"><Github size={18} className="text-white/40 hover:text-white" /></a>}
                                                        {p.link && <a href={formatUrl(p.link)} target="_blank"><ExternalLink size={18} className="text-white/40 hover:text-white" /></a>}
                                                    </div>
                                                </div>
                                                <p className="text-white/60 text-sm mb-6 line-clamp-3">{p.desc}</p>
                                                {p.tech && (
                                                    <div className="flex flex-wrap gap-2">
                                                        {p.tech.map((t: string, j: number) => (
                                                            <span key={j} className="text-[10px] font-mono text-orange-400/80 bg-orange-400/10 px-2 py-0.5 rounded-md">{t}</span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {openWindow === "experience" && hasExperience && (
                                    <div className="space-y-8 max-w-3xl mx-auto">
                                        {data.experience.map((job, i: number) => (
                                            <div key={i} className="relative pl-8 border-l border-white/10">
                                                <div className="absolute top-0 -left-1.5 w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                                                <span className="text-xs font-mono text-orange-400/60 uppercase tracking-widest">{job.duration}</span>
                                                <h3 className="text-xl font-bold text-white mt-1">{job.role}</h3>
                                                <p className="text-white/80 font-medium mb-3">{job.company}</p>
                                                <p className="text-white/50 text-sm leading-relaxed">{job.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {openWindow === "education" && hasEducation && (
                                    <div className="grid grid-cols-1 gap-4 max-w-2xl mx-auto">
                                        {data.education.map((edu, i: number) => (
                                            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-start gap-4">
                                                <div className="p-3 bg-orange-500/10 rounded-xl">
                                                    <GraduationCap className="text-orange-500" size={24} />
                                                </div>
                                                <div>
                                                    <h3 className="text-white font-bold text-lg">{edu.school || edu.institution}</h3>
                                                    <p className="text-white/70">{edu.degree}</p>
                                                    <p className="text-white/30 text-xs mt-2 font-mono">{edu.duration}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
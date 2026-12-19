"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, ExternalLink, Download, GraduationCap, Briefcase, Code2, Sparkles, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function DegreeCanvasTemplate({ data }: { data: PortfolioData }) {
    
    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // Strict array checking for bulletproof rendering
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-[#F3F4F6] text-slate-800 font-sans selection:bg-indigo-500/20 overflow-x-hidden">
            <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-24 space-y-6 md:space-y-8">

                {/* 1. HERO PROFILE CARD (Full Width) */}
                <motion.div initial="hidden" animate="show" variants={fadeUp} className="bg-white p-8 md:p-12 lg:p-16 rounded-[2rem] md:rounded-[3rem] shadow-xl shadow-indigo-100/50 border border-slate-100 relative overflow-hidden">
                    {/* Decorative Gradient Top */}
                    <div className="absolute top-0 left-0 w-full h-2 md:h-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                    <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left relative z-10">
                        <div className="flex-1">
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 text-slate-900 leading-tight">
                                {data?.name || "Student Name"}
                            </h1>
                            <p className="text-xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-8 inline-block">
                                {data?.role || "Software Engineer"}
                            </p>

                            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
                                {data?.email && (
                                    <a href={`mailto:${data.email}`} className="flex items-center gap-2 px-4 md:px-5 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-700 font-semibold transition-all hover:shadow-sm text-sm md:text-base">
                                        <Mail className="w-4 h-4 md:w-5 md:h-5 text-slate-500" />
                                    </a>
                                )}
                                {data?.socials?.github && (
                                    <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 md:px-5 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-700 font-semibold transition-all hover:shadow-sm text-sm md:text-base">
                                        <Github className="w-4 h-4 md:w-5 md:h-5" />
                                    </a>
                                )}
                                {data?.socials?.linkedin && (
                                    <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 md:px-5 py-2.5 bg-[#F0F7FF] hover:bg-[#E0F0FF] border border-blue-200 rounded-xl text-blue-700 font-semibold transition-all hover:shadow-sm text-sm md:text-base">
                                        <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                                    </a>
                                )}
                                {data?.socials?.leetcode && (
                                    <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 md:px-5 py-2.5 bg-[#FFF9F0] hover:bg-[#FFF2E0] border border-orange-200 rounded-xl text-orange-600 font-semibold transition-all hover:shadow-sm text-sm md:text-base">
                                        <LeetCodeIcon className="w-4 h-4 md:w-5 md:h-5" />
                                    </a>
                                )}
                                {(data?.resumeUrl || data?.socials?.resume) && (
                                    <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-all shadow-lg shadow-slate-900/20 hover:shadow-xl hover:-translate-y-0.5 text-sm md:text-base ml-0 md:ml-auto w-full md:w-auto justify-center">
                                        Resume <Download className="w-4 h-4 md:w-5 md:h-5" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* 2. BENTO GRID LAYOUT */}
                <motion.div initial="hidden" animate="show" variants={stagger} className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
                    
                    {/* LEFT COLUMN: Bio & Skills */}
                    <div className="lg:col-span-4 flex flex-col gap-6 md:gap-8">
                        {data?.bio && (
                            <motion.div variants={fadeUp} className="bg-white p-8 md:p-10 rounded-[2rem] shadow-md shadow-slate-200/40 border border-slate-100 flex-1">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><Sparkles className="w-4 h-4"/> Overview</h3>
                                <p className="text-base md:text-lg leading-relaxed text-slate-600 font-medium">
                                    {data.bio}
                                </p>
                            </motion.div>
                        )}

                        {hasSkills && (
                            <motion.div variants={fadeUp} className="bg-white p-8 md:p-10 rounded-[2rem] shadow-md shadow-slate-200/40 border border-slate-100">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2"><Code2 className="w-4 h-4"/> Capabilities</h3>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((skill: string, i: number) => (
                                        <span key={i} className="px-4 py-2 bg-indigo-50/50 border border-indigo-100 text-indigo-700 font-semibold rounded-xl text-xs md:text-sm hover:bg-indigo-100 transition-colors cursor-default">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* RIGHT COLUMN: Experience & Education */}
                    <div className="lg:col-span-8 flex flex-col gap-6 md:gap-8">
                        {hasExperience && (
                            <motion.div variants={fadeUp} className="bg-white p-8 md:p-12 rounded-[2rem] shadow-md shadow-slate-200/40 border border-slate-100">
                                <h3 className="text-xl md:text-2xl font-bold mb-8 flex items-center gap-3 text-slate-900"><Briefcase className="text-indigo-500 w-6 h-6" /> Experience</h3>
                                <div className="space-y-8 md:space-y-10">
                                    {data.experience.map((exp, i: number) => (
                                        <div key={i} className="relative pl-6 md:pl-8 border-l-2 border-slate-100 hover:border-indigo-500 transition-colors group">
                                            <div className="absolute w-4 h-4 bg-white border-4 border-slate-200 group-hover:border-indigo-500 rounded-full -left-[9px] top-1 transition-colors"></div>
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                                <h4 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">{exp.role}</h4>
                                                <span className="px-3 py-1 bg-slate-100 text-slate-600 font-bold text-[10px] md:text-xs rounded-lg uppercase tracking-widest w-fit">{exp.duration}</span>
                                            </div>
                                            <p className="text-base md:text-lg text-indigo-600 font-semibold mb-4">{exp.company}</p>
                                            {exp.description && <p className="text-slate-600 leading-relaxed text-sm md:text-base">{exp.description}</p>}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {hasEducation && (
                            <motion.div variants={fadeUp} className="bg-white p-8 md:p-12 rounded-[2rem] shadow-md shadow-slate-200/40 border border-slate-100">
                                <h3 className="text-xl md:text-2xl font-bold mb-8 flex items-center gap-3 text-slate-900"><GraduationCap className="text-purple-500 w-6 h-6" /> Education</h3>
                                <div className="space-y-8 md:space-y-10">
                                    {data.education.map((edu, i: number) => (
                                        <div key={i} className="relative pl-6 md:pl-8 border-l-2 border-slate-100 hover:border-purple-500 transition-colors group">
                                            <div className="absolute w-4 h-4 bg-white border-4 border-slate-200 group-hover:border-purple-500 rounded-full -left-[9px] top-1 transition-colors"></div>
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                                <h4 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">{edu.school || edu.institution}</h4>
                                                <span className="px-3 py-1 bg-slate-100 text-slate-600 font-bold text-[10px] md:text-xs rounded-lg uppercase tracking-widest w-fit">{edu.duration}</span>
                                            </div>
                                            <p className="text-base md:text-lg text-purple-600 font-semibold mb-2">{edu.degree}</p>
                                            {edu.location && <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">{edu.location}</p>}
                                            {edu.description && <p className="text-slate-600 leading-relaxed text-sm md:text-base">{edu.description}</p>}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>

                {/* 3. PROJECTS GRID (Full Width Bottom) */}
                {hasProjects && (
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                        <div className="flex items-center gap-4 mb-8 px-2 mt-8 md:mt-12">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Featured Works</h2>
                            <div className="h-px flex-1 bg-slate-200"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                            {data.projects.map((proj, i: number) => (
                                <motion.div key={i} variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col h-full group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-500 z-0"></div>
                                    
                                    <div className="relative z-10 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                                <Code2 className="w-6 h-6" />
                                            </div>
                                            <div className="flex gap-2">
                                                {proj.github && <a href={formatUrl(proj.github)} target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"><Github className="w-5 h-5"/></a>}
                                                {proj.link && <a href={formatUrl(proj.link)} target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-indigo-600 transition-colors"><ExternalLink className="w-5 h-5"/></a>}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold mb-3 text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">{proj.title}</h3>
                                        {proj.desc && <p className="text-slate-600 mb-8 text-sm md:text-base leading-relaxed flex-1">{proj.desc}</p>}

                                        {Array.isArray(proj.tech) && proj.tech.length > 0 && (
                                            <div className="mt-auto border-t border-slate-100 pt-5 flex flex-wrap gap-2">
                                                {proj.tech.map((t: string, j: number) => (
                                                    <span key={j} className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-50 border border-slate-100 px-2 py-1 rounded-lg">{t}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}

                <footer className="pt-12 pb-4 text-center">
                    <p suppressHydrationWarning className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        &copy; {new Date().getFullYear()} {data?.name}. All rights reserved.
                    </p>
                </footer>
            </div>
        </div>
    );
}

// Utility function inline for fallback
function formatUrl(url: string) {
  if (!url) return "#";
  return url.startsWith("http") ? url : `https://${url}`;
}
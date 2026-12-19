"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, Calendar, Briefcase, Layers, GraduationCap, ExternalLink } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function CollegeGridTemplate({ data }: { data: PortfolioData }) {
    const itemVariants: Variants = {
        hidden: { opacity: 0, scale: 0.96, y: 20 },
        show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 font-sans p-4 md:p-8 lg:p-12 selection:bg-blue-500/30 overflow-x-hidden">
            <motion.div
                className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-auto gap-4 md:gap-6"
                initial="hidden" animate="show" variants={containerVariants}
            >
                {/* 1. Hero / Profile Card (Spans 2 cols, 2 rows on large) */}
                <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2 lg:row-span-2 bg-white dark:bg-[#1e293b]/80 backdrop-blur-md rounded-[2.5rem] p-8 lg:p-12 shadow-sm border border-slate-200 dark:border-slate-800/80 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-[100px] -mr-40 -mt-40 transition-transform duration-1000 group-hover:scale-110 pointer-events-none"></div>
                    <div className="relative z-10">
                        <div className="inline-block px-4 py-1.5 mb-8 text-xs font-black uppercase tracking-widest bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 rounded-full shadow-sm">
                            Student / Professional
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-4 text-slate-900 dark:text-white leading-[1.05]">
                            {data?.name || "Student Name"}
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 dark:text-blue-400 mb-8">
                            {data?.role || "Undergraduate"}
                        </h2>
                        {data?.bio && (
                            <p className="text-lg md:text-xl leading-relaxed text-slate-600 dark:text-slate-300 mb-10 max-w-xl font-medium">
                                {data.bio}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-4 relative z-10 mt-auto">
                        {data?.resumeUrl && (
                            <a href={formatUrl(data.resumeUrl)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/25 active:scale-95">
                                Resume <Download className="w-5 h-5" />
                            </a>
                        )}
                        {data?.socials?.github && (
                            <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="flex items-center justify-center w-14 h-14 bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:-translate-y-1 shadow-sm">
                                <Github className="w-6 h-6" />
                            </a>
                        )}
                        {data?.socials?.linkedin && (
                            <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="flex items-center justify-center w-14 h-14 bg-slate-100 dark:bg-slate-800/80 text-[#0a66c2] dark:text-[#38bdf8] rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:-translate-y-1 shadow-sm">
                                <Linkedin className="w-6 h-6" />
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="flex items-center justify-center w-14 h-14 bg-slate-100 dark:bg-slate-800/80 text-[#ffa116] rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:-translate-y-1 shadow-sm">
                                <span className="w-6 h-6 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span>
                            </a>
                        )}
                    </div>
                </motion.div>

                {/* 2. Education Card */}
                {Array.isArray(data?.education) && data.education.length > 0 && (
                    <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-2 bg-gradient-to-br from-indigo-600 to-blue-700 dark:from-indigo-900/80 dark:to-blue-900/80 text-white rounded-[2.5rem] p-8 lg:p-10 shadow-lg flex flex-col justify-between relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
                        <div className="flex items-center gap-3 mb-8 opacity-90 relative z-10">
                            <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-md">
                                <GraduationCap className="w-6 h-6" />
                            </div>
                            <h3 className="font-black uppercase tracking-widest text-sm">Education</h3>
                        </div>
                        <div className="space-y-8 relative z-10">
                            {data.education.slice(0, 2).map((edu, i: number) => (
                                <div key={i} className={i !== 0 ? "pt-8 border-t border-white/20" : ""}>
                                    <h4 className="text-2xl lg:text-3xl font-bold mb-2 leading-tight">{edu.school}</h4>
                                    <p className="text-blue-200 font-semibold text-lg">{edu.degree}</p>
                                    <div className="flex items-center gap-2 mt-4 text-sm font-bold uppercase tracking-wider text-blue-100 bg-black/20 inline-block px-4 py-2 rounded-xl">
                                        <Calendar className="w-4 h-4 inline-block -mt-0.5 mr-1" /> {edu.duration}
                                    </div>
                                    {edu.description && <p className="mt-4 text-blue-100/80 text-sm leading-relaxed line-clamp-2">{edu.description}</p>}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* 3. Skills Array Card */}
                {Array.isArray(data?.skills) && data.skills.length > 0 && (
                    <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-2 bg-white dark:bg-[#1e293b]/80 backdrop-blur-md rounded-[2.5rem] p-8 lg:p-10 shadow-sm border border-slate-200 dark:border-slate-800/80">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
                                <Layers className="w-6 h-6" />
                            </div>
                            <h3 className="font-black uppercase tracking-widest text-sm text-slate-500 dark:text-slate-400">Core Competencies</h3>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 font-bold rounded-xl border border-slate-200 dark:border-slate-700/50 hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default shadow-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* 4. Experience Cards */}
                {Array.isArray(data?.experience) && data.experience.map((exp, i: number) => (
                    <motion.div key={`exp-${i}`} variants={itemVariants} className="md:col-span-1 lg:col-span-2 bg-white dark:bg-[#1e293b]/80 backdrop-blur-md rounded-[2.5rem] p-8 lg:p-10 shadow-sm border border-slate-200 dark:border-slate-800/80 flex flex-col group hover:shadow-lg hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
                                <Briefcase className="w-6 h-6" />
                            </div>
                            <div className="px-3 py-1 text-xs font-black uppercase tracking-wider bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-full">
                                Experience
                            </div>
                        </div>
                        <h4 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{exp.role}</h4>
                        <p className="text-lg font-bold text-slate-500 dark:text-slate-400 mb-6">{exp.company}</p>
                        {exp.description && <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-8 flex-1">{exp.description}</p>}
                        
                        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-auto pt-6 border-t border-slate-100 dark:border-slate-800/80">
                            <Calendar className="w-4 h-4" /> {exp.duration}
                        </div>
                    </motion.div>
                ))}

                {/* 5. Project Cards */}
                {Array.isArray(data?.projects) && data.projects.map((proj, i: number) => (
                    <motion.div key={`proj-${i}`} variants={itemVariants} className="md:col-span-1 lg:col-span-2 bg-white dark:bg-[#1e293b]/80 backdrop-blur-md rounded-[2.5rem] p-8 lg:p-10 shadow-sm border border-slate-200 dark:border-slate-800/80 flex flex-col group hover:shadow-lg hover:-translate-y-1 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300">
                        <div className="flex justify-between items-start mb-6">
                            <h4 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">{proj.title}</h4>
                            <div className="flex gap-2 shrink-0 ml-4">
                                {proj.github && <a href={formatUrl(proj.github)} target="_blank" rel="noreferrer" className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm"><Github className="w-5 h-5" /></a>}
                                {proj.link && <a href={formatUrl(proj.link)} target="_blank" rel="noreferrer" className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 transition-colors shadow-sm"><ExternalLink className="w-5 h-5" /></a>}
                            </div>
                        </div>
                        {proj.desc && <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-8 flex-1">{proj.desc}</p>}

                        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800/80">
                            {Array.isArray(proj.tech) && proj.tech.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {proj.tech.slice(0, 4).map((t: string, j: number) => (
                                        <span key={j} className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 rounded-lg">{t}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}

            </motion.div>
            
            <footer className="max-w-[1400px] mx-auto mt-12 py-8 text-center text-slate-500 dark:text-slate-400 font-bold text-sm">
                <p suppressHydrationWarning>© {new Date().getFullYear()} {data?.name || "Student"}. Crafted with precision.</p>
            </footer>
        </div>
    );
}
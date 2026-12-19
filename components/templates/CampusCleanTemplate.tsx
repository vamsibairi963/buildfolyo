"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, ArrowUpRight, GraduationCap, Briefcase, ChevronRight, FileCode2, Code2 } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon"; // Adjust path if needed

export default function CampusCleanTemplate({ data }: { data: PortfolioData }) {
    const slideIn: Variants = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const hasEducation = data?.education && data.education.length > 0;
    const hasExperience = data?.experience && data.experience.length > 0;
    const hasProjects = data?.projects && data.projects.length > 0;
    const hasSkills = data?.skills && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-white dark:bg-[#111111] text-zinc-900 dark:text-zinc-100 font-sans antialiased selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-zinc-900">
            {/* Minimal Top Nav */}
            <nav className="border-b border-zinc-200 dark:border-zinc-800/50 sticky top-0 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl z-50">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <span className="font-bold text-lg tracking-tight uppercase">{data?.name?.split(" ")[0] || "Student"}&apos;s Folio</span>
                    <div className="flex items-center gap-5 text-zinc-500 dark:text-zinc-400">
                        {data?.socials?.github && (
                            <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                        )}
                        {data?.socials?.linkedin && (
                            <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors">
                                <LeetCodeIcon className="w-5 h-5" />
                            </a>
                        )}
                    </div>
                </div>
            </nav>

            <main className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-16 relative">

                {/* LEFT COLUMN: Fixed Profile Info */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-8">
                    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-6">
                        <div>
                            <motion.h1 variants={slideIn} className="text-5xl md:text-6xl font-black tracking-tighter leading-[0.9] uppercase mb-4">
                                {data?.name || "John Doe"}
                            </motion.h1>
                            <motion.p variants={slideIn} className="text-xl text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest text-sm">
                                {data?.role || "Computer Science Student"}
                            </motion.p>
                        </div>
                        
                        {data?.bio && (
                            <motion.p variants={slideIn} className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                                {data.bio}
                            </motion.p>
                        )}

                        <motion.div variants={slideIn} className="pt-4 flex flex-col gap-3">
                            {(data?.resumeUrl || data?.socials?.resume) && (
                                <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between w-full p-4 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-transform rounded-xl group shadow-lg">
                                    Download Resume <Download className="w-4 h-4 ml-2 group-hover:translate-y-0.5 transition-transform" />
                                </a>
                            )}
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className="flex items-center justify-between w-full p-4 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-900 dark:hover:border-white transition-colors group rounded-xl text-sm font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
                                    Send Email <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                                </a>
                            )}
                        </motion.div>
                    </motion.div>
                </div>

                {/* RIGHT COLUMN: Scrollable Content */}
                <div className="lg:col-span-8 space-y-24 pb-20">

                    {/* Education */}
                    {hasEducation && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-8 flex items-center gap-3">
                                <GraduationCap className="w-4 h-4" /> Formal Education
                            </h2>
                            <div className="space-y-10">
                                {data.education.map((edu, i: number) => (
                                    <motion.div key={i} variants={slideIn} className="relative pl-6 border-l border-zinc-200 dark:border-zinc-800 hover:border-blue-500 transition-colors group">
                                        <div className="absolute w-2 h-2 bg-zinc-200 dark:bg-zinc-800 group-hover:bg-blue-500 transition-colors rounded-full -left-[4.5px] top-2"></div>
                                        <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">{edu.school || edu.institution}</h3>
                                        <p className="text-lg font-medium text-zinc-600 dark:text-zinc-400 mt-1">{edu.degree}</p>
                                        <div className="flex flex-wrap items-center gap-3 mt-3 text-xs font-bold uppercase tracking-widest text-zinc-400">
                                            <span className="bg-zinc-100 dark:bg-zinc-900 px-2 py-1 rounded">{edu.duration}</span>
                                            {edu.location && <span>{edu.location}</span>}
                                        </div>
                                        {edu.description && <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">{edu.description}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Experience */}
                    {hasExperience && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-8 flex items-center gap-3">
                                <Briefcase className="w-4 h-4" /> Work Experience
                            </h2>
                            <div className="space-y-12">
                                {data.experience.map((exp, i: number) => (
                                    <motion.div key={i} variants={slideIn} className="relative pl-6 border-l border-zinc-200 dark:border-zinc-800 hover:border-blue-500 transition-colors group">
                                        <div className="absolute w-2 h-2 bg-zinc-200 dark:bg-zinc-800 group-hover:bg-blue-500 transition-colors rounded-full -left-[4.5px] top-2"></div>
                                        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2 gap-2">
                                            <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">{exp.role}</h3>
                                            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest bg-zinc-100 dark:bg-zinc-900 px-2 py-1 rounded w-fit">{exp.duration}</span>
                                        </div>
                                        <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-4">{exp.company}</p>
                                        {exp.description && <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">{exp.description}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Projects Grid */}
                    {hasProjects && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-8 flex items-center gap-3">
                                <FileCode2 className="w-4 h-4" /> Selected Projects
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.projects.map((project, i: number) => (
                                    <motion.div key={i} variants={slideIn} className="flex flex-col border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl hover:shadow-xl hover:border-blue-500/50 transition-all bg-zinc-50/50 dark:bg-zinc-900/20 backdrop-blur-sm group">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold mb-3 flex items-center justify-between tracking-tight text-zinc-900 dark:text-zinc-100">
                                                {project.title}
                                                {(project.link || project.github) && <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-blue-600 dark:text-blue-400" />}
                                            </h3>
                                            {project.desc && <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed">{project.desc}</p>}
                                        </div>

                                        <div>
                                            {project.tech && project.tech.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-6">
                                                    {project.tech.map((t: string, j: number) => (
                                                        <span key={j} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded text-zinc-600 dark:text-zinc-400">{t}</span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="flex items-center gap-4 pt-4 mt-auto border-t border-zinc-200 dark:border-zinc-800/50">
                                                {project.github && (
                                                    <a href={formatUrl(project.github)} target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 transition-colors">
                                                        <Github className="w-4 h-4" /> Source
                                                    </a>
                                                )}
                                                {project.link && (
                                                    <a href={formatUrl(project.link)} target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 transition-colors">
                                                        Live Demo <ChevronRight className="w-4 h-4" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Skills Minimal */}
                    {hasSkills && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-8 flex items-center gap-3">
                                <Code2 className="w-4 h-4"/> Skills & Toolkit
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill: string, i: number) => (
                                    <motion.span key={i} variants={slideIn} className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg text-sm font-medium hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Mini Footer embedded in scroll area */}
                    <footer className="pt-12 border-t border-zinc-200 dark:border-zinc-800/50 text-xs font-bold uppercase tracking-widest text-zinc-400">
                        <p suppressHydrationWarning>&copy; {new Date().getFullYear()} {data?.name}. All rights reserved.</p>
                    </footer>
                </div>
            </main>
        </div>
    );
}
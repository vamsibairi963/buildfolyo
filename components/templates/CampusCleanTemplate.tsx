"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, ArrowUpRight, GraduationCap, Briefcase, ChevronRight, FileCode2 } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

/**
 * Category 1: Academic & Clean
 * Template 2: campus-clean
 * Vibe: White background, sharp black text, minimalistic, grid-structured.
 */

export default function CampusCleanTemplate({ data }: { data: any }) {
    const slideIn: Variants = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#111111] text-black dark:text-white font-sans antialiased selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
            {/* Minimal Top Nav */}
            <nav className="border-b border-black/10 dark:border-white/10 sticky top-0 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-md z-50">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <span className="font-bold text-xl tracking-tight">{data?.name?.split(" ")[0] || "Student"}&apos;s Folio</span>
                    <div className="flex gap-4">
                        {data?.socials?.github && (
                            <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                        )}
                        {data?.socials?.linkedin && (
                            <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        )}
                    </div>
                </div>
            </nav>

            <main className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-16">

                {/* Left Column: Fixed Profile Info */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-8">
                    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
                        <motion.h1 variants={slideIn} className="text-5xl md:text-6xl font-black tracking-tighter leading-none uppercase">
                            {data?.name || "John Doe"}
                        </motion.h1>
                        <motion.p variants={slideIn} className="text-xl text-black/60 dark:text-white/60 font-medium">
                            {data?.role || "Computer Science Student"}
                        </motion.p>
                        {data?.bio && (
                            <motion.p variants={slideIn} className="text-base text-black/80 dark:text-white/80 leading-relaxed">
                                {data.bio}
                            </motion.p>
                        )}

                        <motion.div variants={slideIn} className="pt-4 flex flex-col gap-3">
                            {data?.socials?.leetcode && (
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between w-full p-4 border border-black/10 dark:border-white/10 hover:border-black dark:hover:border-white transition-colors group rounded-md">
                                    <span className="font-semibold flex items-center gap-2"><LeetCodeIcon className="w-4 h-4" /> LeetCode Profile</span>
                                    <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                                </a>
                            )}
                            {data?.resumeUrl && (
                                <a href={formatUrl(data.resumeUrl)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full p-4 bg-black text-white dark:bg-white dark:text-black font-bold uppercase tracking-widest text-sm hover:bg-black/80 dark:hover:bg-white/80 transition-colors rounded-md group">
                                    Download Resume <Download className="w-4 h-4 ml-2 group-hover:translate-y-0.5 transition-transform" />
                                </a>
                            )}
                        </motion.div>
                    </motion.div>
                </div>

                {/* Right Column: Scrollable Content */}
                <div className="lg:col-span-8 space-y-24">

                    {/* Education */}
                    {data?.education && data.education.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-black/40 dark:text-white/40 mb-8 flex items-center gap-2">
                                <GraduationCap className="w-4 h-4" /> Education Background
                            </h2>
                            <div className="space-y-8">
                                {data.education.map((edu: any, i: number) => (
                                    <motion.div key={i} variants={slideIn} className="relative pl-6 border-l-2 border-black/10 dark:border-white/10 hover:border-black dark:hover:border-white transition-colors">
                                        <div className="absolute w-2 h-2 bg-black dark:bg-white rounded-full -left-[5px] top-2"></div>
                                        <h3 className="text-xl font-bold">{edu.school}</h3>
                                        <p className="text-lg font-medium text-black/70 dark:text-white/70 mt-1">{edu.degree}</p>
                                        <div className="flex items-center gap-4 mt-2 text-sm text-black/50 dark:text-white/50 font-medium">
                                            <span>{edu.duration}</span>
                                            {edu.location && <><span>•</span><span>{edu.location}</span></>}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Experience */}
                    {data?.experience && data.experience.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-black/40 dark:text-white/40 mb-8 flex items-center gap-2">
                                <Briefcase className="w-4 h-4" /> Professional Experience
                            </h2>
                            <div className="space-y-12">
                                {data.experience.map((exp: any, i: number) => (
                                    <motion.div key={i} variants={slideIn} className="group">
                                        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2">
                                            <h3 className="text-xl font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{exp.role}</h3>
                                            <span className="text-sm font-bold text-black/50 dark:text-white/50 uppercase tracking-wider">{exp.duration}</span>
                                        </div>
                                        <p className="text-lg font-medium text-black/80 dark:text-white/80 mb-4">{exp.company}</p>
                                        {exp.description && <p className="text-black/60 dark:text-white/60 leading-relaxed">{exp.description}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Projects Grid */}
                    {data?.projects && data.projects.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-black/40 dark:text-white/40 mb-8 flex items-center gap-2">
                                <FileCode2 className="w-4 h-4" /> Selected Projects
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.projects.map((project: any, i: number) => (
                                    <motion.div key={i} variants={slideIn} className="flex flex-col border border-black/10 dark:border-white/10 p-6 rounded-xl hover:shadow-xl hover:border-black/30 dark:hover:border-white/30 transition-all bg-black/[0.02] dark:bg-white/[0.02] group">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold mb-3 flex items-center justify-between">
                                                {project.title}
                                                {(project.link || project.github) && <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-blue-600 dark:text-blue-400" />}
                                            </h3>
                                            {project.desc && <p className="text-sm text-black/60 dark:text-white/60 line-clamp-3 mb-4">{project.desc}</p>}
                                        </div>

                                        <div>
                                            {project.tech && project.tech.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {project.tech.map((t: string, j: number) => (
                                                        <span key={j} className="text-xs font-semibold px-2 py-1 bg-black/5 dark:bg-white/10 rounded-md">{t}</span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="flex items-center gap-4 border-t border-black/10 dark:border-white/10 pt-4 mt-auto">
                                                {project.github && (
                                                    <a href={formatUrl(project.github)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 transition-colors">
                                                        <Github className="w-4 h-4" /> Source
                                                    </a>
                                                )}
                                                {project.link && (
                                                    <a href={formatUrl(project.link)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 transition-colors">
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
                    {data?.skills && data.skills.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-black/40 dark:text-white/40 mb-8">
                                Skills & Capabilities
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill: string, i: number) => (
                                    <motion.span key={i} variants={slideIn} className="px-4 py-2 border border-black/10 dark:border-white/10 rounded-full text-sm font-medium hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-default">
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.section>
                    )}
                </div>
            </main>
        </div>
    );
}

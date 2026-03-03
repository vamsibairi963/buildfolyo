"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, Calendar, MapPin, Layers, GraduationCap } from "lucide-react";
import { formatUrl } from "@/lib/utils";

/**
 * Category 1: Academic & Clean
 * Template 7: college-grid
 * Vibe: Bento-box inspired grid but with clean, academic/corporate styling. Blue and gray hues.
 */

export default function CollegeGridTemplate({ data }: { data: any }) {
    const itemVariants: Variants = {
        hidden: { opacity: 0, scale: 0.98, y: 15 },
        show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    return (
        <div className="min-h-screen bg-[#f1f5f9] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 font-sans p-4 md:p-8">
            <motion.div
                className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
                initial="hidden" animate="show" variants={containerVariants}
            >
                {/* 1. Hero / Profile Card (Spans 2 cols, 2 rows on large) */}
                <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2 lg:row-span-2 bg-white dark:bg-[#1e293b] rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                    <div className="relative z-10">
                        <div className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                            Student Profile
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-slate-900 dark:text-white">
                            {data?.name || "Student Name"}
                        </h1>
                        <h2 className="text-xl md:text-2xl font-medium text-slate-500 dark:text-slate-400 mb-6">
                            {data?.role || "Undergraduate"}
                        </h2>
                        {data?.bio && (
                            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300 mb-8 max-w-md">
                                {data.bio}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-3 relative z-10 mt-auto">
                        {data?.resumeUrl && (
                            <a href={formatUrl(data.resumeUrl)} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                                Resume <Download className="w-4 h-4" />
                            </a>
                        )}
                        {data?.socials?.github && (
                            <a href={formatUrl(data.socials.github)} target="_blank" className="flex items-center justify-center w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                        )}
                        {data?.socials?.linkedin && (
                            <a href={formatUrl(data.socials.linkedin)} target="_blank" className="flex items-center justify-center w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        )}
                    </div>
                </motion.div>

                {/* 2. Education Card */}
                {data?.education && data.education.length > 0 && (
                    <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-2 bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-3xl p-8 shadow-sm flex flex-col justify-between">
                        <div className="flex items-center gap-3 mb-6 opacity-80">
                            <GraduationCap className="w-6 h-6" />
                            <h3 className="font-bold uppercase tracking-wider text-sm">Education</h3>
                        </div>
                        <div className="space-y-6">
                            {data.education.slice(0, 2).map((edu: any, i: number) => (
                                <div key={i} className={i !== 0 ? "pt-6 border-t border-white/20" : ""}>
                                    <h4 className="text-2xl font-bold mb-1">{edu.school}</h4>
                                    <p className="text-blue-100 font-medium">{edu.degree}</p>
                                    <div className="flex items-center gap-2 mt-3 text-sm text-blue-200 font-medium">
                                        <Calendar className="w-4 h-4" /> {edu.duration}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* 3. Skills Array Card */}
                {data?.skills && data.skills.length > 0 && (
                    <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-2 bg-white dark:bg-[#1e293b] rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-3 mb-6 text-slate-400">
                            <Layers className="w-5 h-5" />
                            <h3 className="font-bold uppercase tracking-wider text-sm">Core Competencies</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-semibold rounded-lg border border-slate-200 dark:border-slate-700">
                                    {skill}
                                </span>
                            ))}
                        </div>
                        {data?.socials?.leetcode && (
                            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" className="flex items-center gap-2 text-[#ffa116] font-bold hover:underline">
                                    View LeetCode Activity &rarr;
                                </a>
                            </div>
                        )}
                    </motion.div>
                )}

                {/* 4. Experience Cards */}
                {data?.experience && data.experience.map((exp: any, i: number) => (
                    <motion.div key={`exp-${i}`} variants={itemVariants} className="md:col-span-1 lg:col-span-2 bg-white dark:bg-[#1e293b] rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800">
                        <div className="inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full">
                            Experience
                        </div>
                        <h4 className="text-xl font-bold mb-1 text-slate-900 dark:text-white">{exp.role}</h4>
                        <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-4">{exp.company}</p>
                        {exp.description && <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">{exp.description}</p>}
                        <div className="flex items-center gap-2 text-sm text-slate-400 font-medium mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                            <Calendar className="w-4 h-4" /> {exp.duration}
                        </div>
                    </motion.div>
                ))}

                {/* 5. Project Cards */}
                {data?.projects && data.projects.map((proj: any, i: number) => (
                    <motion.div key={`proj-${i}`} variants={itemVariants} className="md:col-span-1 lg:col-span-2 bg-white dark:bg-[#1e293b] rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col">
                        <div className="flex justify-between items-start mb-4">
                            <h4 className="text-xl font-bold text-slate-900 dark:text-white">{proj.title}</h4>
                            <div className="flex gap-2">
                                {proj.github && <a href={formatUrl(proj.github)} target="_blank" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"><Github className="w-4 h-4" /></a>}
                            </div>
                        </div>
                        {proj.desc && <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-1">{proj.desc}</p>}

                        <div className="mt-auto">
                            {proj.tech && proj.tech.length > 0 && (
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {proj.tech.slice(0, 4).map((t: string, j: number) => (
                                        <span key={j} className="text-xs font-bold px-2 py-1 bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 rounded-md">{t}</span>
                                    ))}
                                </div>
                            )}
                            {proj.link && (
                                <a href={formatUrl(proj.link)} target="_blank" className="inline-flex items-center font-bold text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                                    View Live Project &rarr;
                                </a>
                            )}
                        </div>
                    </motion.div>
                ))}

            </motion.div>
        </div>
    );
}

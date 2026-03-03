"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

/**
 * Category 1: Academic & Clean
 * Template 5: alumni-simple
 * Vibe: Large typography for name, simple grid for projects. Classic high-end portfolio.
 */

export default function AlumniSimpleTemplate({ data }: { data: any }) {

    return (
        <div className="min-h-screen bg-[#f3f4f6] dark:bg-[#0f1115] text-gray-900 dark:text-gray-100 font-sans">

            {/* Massive Hero Section */}
            <section className="px-6 py-24 md:py-32 max-w-7xl mx-auto flex flex-col justify-end min-h-[60vh]">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
                    <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.9] mb-8">
                        {data?.name?.toUpperCase() || "JANE DOE"}
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-end border-t border-gray-300 dark:border-gray-800 pt-8">
                        <div className="md:col-span-2">
                            <p className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-400 leading-tight">
                                {data?.bio || `${data?.role || 'Software Engineer'} passionate about building scalable applications and intuitive user interfaces.`}
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 font-semibold text-lg">
                            {data?.location && <span className="flex items-center gap-2"><MapPin className="w-5 h-5" /> {data.location}</span>}
                            {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition-colors"><Linkedin className="w-5 h-5" /> LinkedIn <ArrowUpRight className="w-4 h-4" /></a>}
                            {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition-colors"><Github className="w-5 h-5" /> GitHub <ArrowUpRight className="w-4 h-4" /></a>}
                            {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-yellow-500 transition-colors"><LeetCodeIcon className="w-5 h-5" /> LeetCode <ArrowUpRight className="w-4 h-4" /></a>}
                            {(data?.resumeUrl || data?.socials?.resume) && <a href={formatUrl(data.socials?.resume || data.resumeUrl)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition-colors">Resume <ArrowUpRight className="w-4 h-4" /></a>}
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Simple Grid Array (Projects) */}
            {data?.projects && data.projects.length > 0 && (
                <section className="px-6 py-24 bg-white dark:bg-black rounded-t-[3rem]">
                    <div className="max-w-7xl mx-auto">
                        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-4xl font-bold mb-16 px-4">Selected Work</motion.h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {data.projects.map((project: any, i: number) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ delay: i * 0.1, duration: 0.6 }}
                                    className="group block p-8 bg-[#f3f4f6] dark:bg-[#111111] rounded-3xl hover:-translate-y-2 transition-transform duration-300"
                                >
                                    <div className="h-48 mb-6 bg-gray-200 dark:bg-gray-800 rounded-2xl flex items-center justify-center overflow-hidden relative">
                                        <LeetCodeIcon className="w-16 h-16 text-gray-400 dark:text-gray-600 opacity-50 group-hover:scale-110 transition-transform duration-500" />
                                        {(project.link || project.github) && (
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                                {project.link && <a href={formatUrl(project.link)} target="_blank" className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"><ArrowUpRight className="w-5 h-5" /></a>}
                                                {project.github && <a href={formatUrl(project.github)} target="_blank" className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"><Github className="w-5 h-5" /></a>}
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                    {project.desc && <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">{project.desc}</p>}
                                    {project.tech && project.tech.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((tech: string, j: number) => (
                                                <span key={j} className="px-3 py-1 bg-white dark:bg-[#222] text-sm font-medium rounded-full">{tech}</span>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Experience & Education Flow */}
            <section className="px-6 py-24 bg-white dark:bg-black">
                <div className="max-w-4xl mx-auto space-y-24">

                    {/* Education First for Alumni layout */}
                    {data?.education && data.education.length > 0 && (
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                            <h2 className="text-4xl font-bold mb-12 flex items-center gap-4"><GraduationCap className="w-8 h-8" /> Formal Education</h2>
                            <div className="space-y-12">
                                {data.education.map((edu: any, i: number) => (
                                    <div key={i} className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 border-b border-gray-200 dark:border-gray-800 pb-8 last:border-0 last:pb-0">
                                        <div className="w-48 shrink-0 text-gray-500 dark:text-gray-400 font-medium">
                                            {edu.duration || "Present"}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
                                            <p className="text-xl text-gray-600 dark:text-gray-400">{edu.school}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Experience */}
                    {data?.experience && data.experience.length > 0 && (
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                            <h2 className="text-4xl font-bold mb-12">Professional History</h2>
                            <div className="space-y-12">
                                {data.experience.map((exp: any, i: number) => (
                                    <div key={i} className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 border-b border-gray-200 dark:border-gray-800 pb-8 last:border-0 last:pb-0">
                                        <div className="w-48 shrink-0 text-gray-500 dark:text-gray-400 font-medium">
                                            {exp.duration || "Present"}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                                            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">{exp.company}</p>
                                            {exp.description && <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{exp.description}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>
        </div>
    );
}

"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, GraduationCap, MapPin, Search } from "lucide-react";
import { formatUrl } from "@/lib/utils";

/**
 * Category 1: Academic & Clean
 * Template 9: senior-capstone
 * Vibe: Focused, sharp, research-oriented. Very prominent "Capstone" or featured project focus at the top.
 */

export default function SeniorCapstoneTemplate({ data }: { data: any }) {
    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // Find the longest/most detailed project to act as the "Capstone"
    const capstoneProject = data?.projects && data.projects.length > 0
        ? data.projects.reduce((prev: any, current: any) =>
            (prev.desc?.length || 0) > (current.desc?.length || 0) ? prev : current
        )
        : null;

    const otherProjects = data?.projects?.filter((p: any) => p !== capstoneProject) || [];

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-teal-500/30">
            <div className="max-w-5xl mx-auto px-6 py-20 pb-32">

                {/* Header Profile */}
                <motion.header initial="hidden" animate="show" variants={stagger} className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-800 pb-12 gap-8">
                    <div>
                        <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400 mb-4 tracking-tighter">
                            {data?.name || "Student Name"}
                        </motion.h1>
                        <motion.h2 variants={fadeUp} className="text-2xl text-slate-300 font-medium">
                            {data?.role || "Senior Undergraduate"}
                        </motion.h2>
                        <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-4 text-sm font-medium text-slate-400">
                            {data?.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {data.location}</span>}
                            {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" className="hover:text-teal-400 transition-colors flex items-center gap-1"><Linkedin className="w-4 h-4" /> LinkedIn</a>}
                            {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" className="hover:text-teal-400 transition-colors flex items-center gap-1"><Github className="w-4 h-4" /> GitHub</a>}
                        </motion.div>
                    </div>

                    <motion.div variants={fadeUp} className="flex flex-col gap-3">
                        {data?.resumeUrl && (
                            <a href={formatUrl(data.resumeUrl)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-teal-500 text-slate-950 px-6 py-3 rounded hover:bg-teal-400 transition-colors shadow-lg shadow-teal-500/20 font-bold">
                                Download CV <Download className="w-4 h-4" />
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border border-slate-700 text-slate-300 px-6 py-3 rounded hover:border-slate-500 transition-colors font-medium">
                                LeetCode Stats
                            </a>
                        )}
                    </motion.div>
                </motion.header>

                <main className="space-y-24">

                    {/* Featured Capstone Project */}
                    {capstoneProject && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="bg-slate-800/40 border border-slate-700/50 p-8 md:p-12 rounded-3xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none"></div>

                            <motion.div variants={fadeUp} className="flex items-center gap-2 text-teal-400 font-bold uppercase tracking-widest text-sm mb-6">
                                <Search className="w-4 h-4" /> Featured Capstone Research
                            </motion.div>

                            <motion.h3 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-6 text-white leading-tight max-w-2xl">
                                {capstoneProject.title}
                            </motion.h3>

                            {capstoneProject.desc && (
                                <motion.p variants={fadeUp} className="text-xl text-slate-300 leading-relaxed mb-8 max-w-3xl">
                                    {capstoneProject.desc}
                                </motion.p>
                            )}

                            <motion.div variants={fadeUp} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-12 pt-8 border-t border-slate-700/50">
                                {capstoneProject.tech && capstoneProject.tech.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {capstoneProject.tech.map((tech: string, i: number) => (
                                            <span key={i} className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-full text-sm font-medium text-slate-300">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <div className="flex gap-4">
                                    {capstoneProject.github && <a href={formatUrl(capstoneProject.github)} target="_blank" className="flex items-center gap-2 px-4 py-2 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors text-sm font-bold text-slate-200"><Github className="w-4 h-4" /> Source</a>}
                                    {capstoneProject.link && <a href={formatUrl(capstoneProject.link)} target="_blank" className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-900 rounded-lg hover:bg-white transition-colors text-sm font-bold">View Demo</a>}
                                </div>
                            </motion.div>
                        </motion.section>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

                        {/* Education Trace */}
                        {data?.education && data.education.length > 0 && (
                            <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
                                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3"><GraduationCap className="text-teal-400 w-6 h-6" /> Academic Timeline</h3>
                                <div className="space-y-8 pl-4 border-l-2 border-slate-800">
                                    {data.education.map((edu: any, i: number) => (
                                        <motion.div key={i} variants={fadeUp} className="relative">
                                            <div className="absolute w-3 h-3 bg-teal-500 rounded-full -left-[23px] top-2 ring-4 ring-slate-900"></div>
                                            <p className="text-sm font-bold text-teal-400 uppercase tracking-widest mb-1">{edu.duration}</p>
                                            <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                                            <p className="text-slate-400">{edu.school}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                        {/* Experience Trace */}
                        {data?.experience && data.experience.length > 0 && (
                            <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
                                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">💼 Professional Experience</h3>
                                <div className="space-y-12 pl-4 border-l-2 border-slate-800">
                                    {data.experience.map((exp: any, i: number) => (
                                        <motion.div key={i} variants={fadeUp} className="relative">
                                            <div className="absolute w-3 h-3 bg-slate-500 rounded-full -left-[23px] top-2 ring-4 ring-slate-900"></div>
                                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">{exp.duration}</p>
                                            <h4 className="text-xl font-bold text-white mb-1">{exp.role}</h4>
                                            <p className="text-lg text-slate-400 mb-4">{exp.company}</p>
                                            {exp.description && <p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                    </div>

                    {/* Secondary Projects Grid */}
                    {otherProjects.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
                            <h3 className="text-2xl font-bold mb-8">Additional Works</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {otherProjects.map((proj: any, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="p-8 border border-slate-800 bg-slate-900 hover:bg-slate-800/50 transition-colors rounded-2xl flex flex-col h-full group">
                                        <div className="flex justify-between items-start mb-4">
                                            <h4 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">{proj.title}</h4>
                                            <div className="flex gap-2">
                                                {proj.github && <a href={formatUrl(proj.github)} target="_blank" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>}
                                            </div>
                                        </div>
                                        {proj.desc && <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">{proj.desc}</p>}

                                        {proj.tech && proj.tech.length > 0 && (
                                            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-500">
                                                {proj.tech.map((t: string, j: number) => (
                                                    <span key={j}>{t}{j < proj.tech.length - 1 ? " •" : ""}</span>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                </main>
            </div>
        </div>
    );
}

"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, GraduationCap, MapPin, Search, ExternalLink, Briefcase } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon"; // Assumed path based on previous templates

export default function SeniorCapstoneTemplate({ data }: { data: PortfolioData }) {
    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // Strict boolean checks for conditional rendering
    const hasEducation = data?.education && data.education.length > 0;
    const hasExperience = data?.experience && data.experience.length > 0;
    const hasProjects = data?.projects && data.projects.length > 0;
    const hasSkills = data?.skills && data.skills.length > 0;

    // Find the longest/most detailed project to act as the "Capstone"
    const capstoneProject = hasProjects
        ? data.projects.reduce((prev, current) =>
            (prev.desc?.length || 0) > (current.desc?.length || 0) ? prev : current
        )
        : null;

    const otherProjects = data?.projects?.filter((p) => p !== capstoneProject) || [];

    return (
        <div className="min-h-screen bg-[#0B1120] text-slate-100 font-sans selection:bg-teal-500/30 overflow-x-hidden">
            <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">

                {/* Header Profile */}
                <motion.header initial="hidden" animate="show" variants={stagger} className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-800/80 pb-12 gap-8">
                    <div className="w-full md:w-auto">
                        <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400 mb-4 tracking-tighter leading-none break-words">
                            {data?.name || "Student Name"}
                        </motion.h1>
                        <motion.h2 variants={fadeUp} className="text-xl md:text-2xl text-slate-300 font-medium">
                            {data?.role || "Senior Undergraduate"}
                        </motion.h2>
                        
                        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 mt-6 text-sm font-medium text-slate-400">
                            {data?.location && <span className="flex items-center gap-1.5 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700/50"><MapPin className="w-4 h-4 text-teal-500" /> {data.location}</span>}
                            {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors flex items-center gap-1.5"><Linkedin className="w-4 h-4" /> LinkedIn</a>}
                            {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors flex items-center gap-1.5"><Github className="w-4 h-4" /> GitHub</a>}
                        </motion.div>
                    </div>

                    <motion.div variants={fadeUp} className="flex flex-wrap md:flex-col gap-3 w-full md:w-auto shrink-0 mt-4 md:mt-0">
                        {(data?.resumeUrl || data?.socials?.resume) && (
                            <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-teal-500 text-slate-950 px-6 py-3 rounded-xl hover:bg-teal-400 transition-all shadow-[0_0_20px_rgba(20,184,166,0.2)] hover:shadow-[0_0_25px_rgba(20,184,166,0.4)] font-bold text-sm uppercase tracking-widest">
                                Access CV <Download className="w-4 h-4" />
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none flex items-center justify-center gap-2 border border-slate-700 bg-slate-800/30 text-slate-300 px-6 py-3 rounded-xl hover:border-teal-500/50 hover:bg-slate-800 transition-all font-bold text-sm uppercase tracking-widest">
                                <LeetCodeIcon className="w-4 h-4 text-[#ffa116]" /> LeetCode
                            </a>
                        )}
                    </motion.div>
                </motion.header>

                <main className="space-y-20 md:space-y-32">

                    {/* Featured Capstone Project */}
                    {capstoneProject && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger} className="bg-slate-800/30 border border-slate-700/50 p-6 md:p-12 rounded-3xl relative overflow-hidden group hover:border-teal-500/30 transition-colors">
                            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none transition-opacity duration-700 group-hover:opacity-100 opacity-50"></div>

                            <motion.div variants={fadeUp} className="flex items-center gap-2 text-teal-400 font-bold uppercase tracking-widest text-xs md:text-sm mb-6">
                                <Search className="w-4 h-4" /> Featured Capstone Research
                            </motion.div>

                            <motion.h3 variants={fadeUp} className="text-2xl md:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight max-w-3xl">
                                {capstoneProject.title}
                            </motion.h3>

                            {capstoneProject.desc && (
                                <motion.p variants={fadeUp} className="text-base md:text-xl text-slate-300 leading-relaxed mb-10 max-w-4xl">
                                    {capstoneProject.desc}
                                </motion.p>
                            )}

                            <motion.div variants={fadeUp} className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mt-8 pt-8 border-t border-slate-700/50 relative z-10">
                                {capstoneProject.tech && capstoneProject.tech.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {capstoneProject.tech.map((tech: string, i: number) => (
                                            <span key={i} className="px-4 py-1.5 bg-slate-900 border border-slate-700 rounded-full text-xs font-bold uppercase tracking-widest text-slate-300">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <div className="flex flex-wrap gap-4 w-full lg:w-auto">
                                    {capstoneProject.github && <a href={formatUrl(capstoneProject.github)} target="_blank" rel="noopener noreferrer" className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 border border-slate-600 rounded-xl hover:bg-slate-700 transition-colors text-xs font-bold text-slate-200 uppercase tracking-widest"><Github className="w-4 h-4" /> Source</a>}
                                    {capstoneProject.link && <a href={formatUrl(capstoneProject.link)} target="_blank" rel="noopener noreferrer" className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 text-slate-900 rounded-xl hover:bg-white transition-colors text-xs font-bold uppercase tracking-widest">Live Demo <ExternalLink className="w-4 h-4"/></a>}
                                </div>
                            </motion.div>
                        </motion.section>
                    )}

                    {/* Timeline Grid: Triggers on lg instead of md to preserve split-screen layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">

                        {/* Education Trace */}
                        {hasEducation && (
                            <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                                <h3 className="text-xl md:text-2xl font-bold mb-10 flex items-center gap-3 text-white"><GraduationCap className="text-teal-400 w-6 h-6" /> Academic Timeline</h3>
                                <div className="space-y-10 pl-4 border-l-2 border-slate-800">
                                    {data.education.map((edu, i: number) => (
                                        <motion.div key={i} variants={fadeUp} className="relative group">
                                            <div className="absolute w-3 h-3 bg-slate-700 group-hover:bg-teal-500 transition-colors rounded-full -left-[23px] top-1.5 ring-4 ring-[#0B1120]"></div>
                                            <p className="text-xs md:text-sm font-bold text-teal-400 uppercase tracking-widest mb-2 bg-teal-500/10 w-fit px-2 py-1 rounded">{edu.duration}</p>
                                            <h4 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug">{edu.degree}</h4>
                                            <p className="text-base font-medium text-slate-400 mb-2">{edu.school || edu.institution}</p>
                                            {edu.description && <p className="text-sm text-slate-500 leading-relaxed mt-3">{edu.description}</p>}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                        {/* Experience Trace */}
                        {hasExperience && (
                            <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                                <h3 className="text-xl md:text-2xl font-bold mb-10 flex items-center gap-3 text-white"><Briefcase className="text-teal-400 w-6 h-6" /> Professional Experience</h3>
                                <div className="space-y-10 pl-4 border-l-2 border-slate-800">
                                    {data.experience.map((exp, i: number) => (
                                        <motion.div key={i} variants={fadeUp} className="relative group">
                                            <div className="absolute w-3 h-3 bg-slate-700 group-hover:bg-teal-500 transition-colors rounded-full -left-[23px] top-1.5 ring-4 ring-[#0B1120]"></div>
                                            <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2 bg-slate-800 w-fit px-2 py-1 rounded">{exp.duration}</p>
                                            <h4 className="text-lg md:text-xl font-bold text-white mb-1 leading-snug">{exp.role}</h4>
                                            <p className="text-base text-teal-500/80 mb-4 font-medium">{exp.company}</p>
                                            {exp.description && <p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                    </div>

                    {/* Secondary Projects Grid */}
                    {otherProjects.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                            <h3 className="text-xl md:text-2xl font-bold mb-10 text-white flex items-center gap-3">
                                <Search className="text-teal-400 w-6 h-6"/> Additional Works
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {otherProjects.map((proj, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="p-6 md:p-8 border border-slate-800 bg-slate-900/50 hover:bg-slate-800 transition-all rounded-3xl flex flex-col h-full group hover:border-slate-600">
                                        <div className="flex justify-between items-start mb-4 gap-4">
                                            <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-teal-400 transition-colors leading-tight">{proj.title}</h4>
                                            <div className="flex gap-2 shrink-0">
                                                {proj.github && <a href={formatUrl(proj.github)} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all"><Github className="w-4 h-4 md:w-5 md:h-5" /></a>}
                                                {proj.link && <a href={formatUrl(proj.link)} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all"><ExternalLink className="w-4 h-4 md:w-5 md:h-5" /></a>}
                                            </div>
                                        </div>
                                        {proj.desc && <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">{proj.desc}</p>}

                                        {proj.tech && proj.tech.length > 0 && (
                                            <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-800/80">
                                                {proj.tech.map((t: string, j: number) => (
                                                    <span key={j} className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-950/50 px-2 py-1 rounded">{t}</span>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Skills */}
                    {hasSkills && (
                         <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                            <h3 className="text-xl md:text-2xl font-bold mb-8 text-white">Technical Arsenal</h3>
                            <div className="flex flex-wrap gap-3">
                                {data.skills.map((skill: string, i: number) => (
                                    <motion.span key={i} variants={fadeUp} className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-xl text-sm font-medium text-slate-300 hover:bg-teal-500/10 hover:text-teal-400 hover:border-teal-500/30 transition-all cursor-default">
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.section>
                    )}

                </main>

                <footer className="mt-24 pt-8 border-t border-slate-800 text-center flex flex-col items-center justify-center">
                    <p suppressHydrationWarning className="text-xs font-bold uppercase tracking-widest text-slate-600">
                        &copy; {new Date().getFullYear()} {data?.name}. System Intact.
                    </p>
                </footer>
            </div>
        </div>
    );
}
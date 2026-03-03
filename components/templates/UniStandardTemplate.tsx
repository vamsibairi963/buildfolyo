"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, MapPin, Mail } from "lucide-react"; // Using generic icons for missing ones
import { formatUrl } from "@/lib/utils";

/**
 * Category 1: Academic & Clean
 * Template 6: uni-standard
 * Vibe: Classic, robust, high-information density standard university format. Safe and highly legible.
 */

export default function UniStandardTemplate({ data }: { data: any }) {
    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.05 } }
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 font-serif antialiased selection:bg-blue-100">
            {/* Header Area */}
            <header className="bg-slate-50 border-b border-slate-200 py-16 px-6">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 justify-between items-start md:items-end p-4">
                    <motion.div initial="hidden" animate="show" variants={stagger} className="space-y-4">
                        <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
                            {data?.name || "Student Name"}
                        </motion.h1>
                        <motion.h2 variants={fadeUp} className="text-xl md:text-2xl text-slate-600 font-medium">
                            {data?.role || "University Student"}
                        </motion.h2>
                        <motion.div variants={fadeUp} className="flex flex-wrap gap-4 text-sm font-sans text-slate-500 pt-2">
                            {data?.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {data.location}</span>}
                            {data?.email && <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {data.email}</span>}
                        </motion.div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-col gap-3 font-sans w-full md:w-auto">
                        {data?.resumeUrl && (
                            <a href={formatUrl(data.resumeUrl)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded hover:bg-slate-800 transition-colors shadow-sm font-medium">
                                <Download className="w-4 h-4" /> Curriculum Vitae
                            </a>
                        )}
                        <div className="flex gap-2 w-full">
                            {data?.socials?.linkedin && (
                                <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 border border-blue-200 rounded hover:bg-blue-100 transition-colors">
                                    <Linkedin className="w-4 h-4" /> LinkedIn
                                </a>
                            )}
                            {data?.socials?.github && (
                                <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 border border-slate-200 rounded hover:bg-slate-200 transition-colors">
                                    <Github className="w-4 h-4" /> GitHub
                                </a>
                            )}
                        </div>
                        {data?.socials?.leetcode && (
                            <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#f8f9fa] text-[#ffa116] px-4 py-2 border border-[#ffa116]/30 rounded hover:bg-[#ffa116]/10 transition-colors font-medium">
                                LeetCode Profile
                            </a>
                        )}
                    </motion.div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-12 space-y-16">

                {/* Abstract/Bio */}
                {data?.bio && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-slate-400 border-b border-slate-200 pb-2 mb-6 font-sans">Professional Summary</h3>
                        <p className="text-lg leading-relaxed text-slate-700">
                            {data.bio}
                        </p>
                    </motion.section>
                )}

                {/* Education */}
                {data?.education && data.education.length > 0 && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-slate-400 border-b border-slate-200 pb-2 mb-6 font-sans">Education</h3>
                        <div className="space-y-8">
                            {data.education.map((edu: any, i: number) => (
                                <motion.div key={i} variants={fadeUp} className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2">
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900">{edu.school}</h4>
                                        <p className="text-lg text-slate-700 italic mt-1">{edu.degree}</p>
                                    </div>
                                    <div className="text-right sm:min-w-[150px]">
                                        <p className="font-sans font-medium text-slate-600">{edu.duration}</p>
                                        {edu.location && <p className="font-sans text-sm text-slate-500 mt-1">{edu.location}</p>}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Experience */}
                {data?.experience && data.experience.length > 0 && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-slate-400 border-b border-slate-200 pb-2 mb-6 font-sans">Experience</h3>
                        <div className="space-y-10">
                            {data.experience.map((exp: any, i: number) => (
                                <motion.div key={i} variants={fadeUp} className="space-y-3">
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2">
                                        <h4 className="text-xl font-bold text-slate-900">{exp.role}</h4>
                                        <p className="font-sans font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-sm text-sm">{exp.duration}</p>
                                    </div>
                                    <h5 className="text-lg text-blue-700 font-medium">{exp.company}</h5>
                                    {exp.description && <p className="text-slate-700 leading-relaxed text-base">{exp.description}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Projects */}
                {data?.projects && data.projects.length > 0 && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-slate-400 border-b border-slate-200 pb-2 mb-6 font-sans">Selected Projects</h3>
                        <div className="space-y-10">
                            {data.projects.map((project: any, i: number) => (
                                <motion.div key={i} variants={fadeUp} className="group">
                                    <div className="flex items-center gap-4 mb-2">
                                        <h4 className="text-xl font-bold text-slate-900">{project.title}</h4>
                                        <div className="flex gap-2 ml-auto">
                                            {project.github && <a href={formatUrl(project.github)} target="_blank" className="text-slate-400 hover:text-slate-900 transition-colors"><Github className="w-5 h-5" /></a>}
                                            {project.link && <a href={formatUrl(project.link)} target="_blank" className="text-sm font-sans font-medium text-blue-600 hover:text-blue-800 transition-colors border max-w-min border-blue-200 px-2 py-0.5 rounded">Link</a>}
                                        </div>
                                    </div>
                                    {project.desc && <p className="text-slate-700 leading-relaxed mb-4">{project.desc}</p>}
                                    {project.tech && project.tech.length > 0 && (
                                        <div className="flex flex-wrap gap-2 font-sans">
                                            {project.tech.map((t: string, j: number) => (
                                                <span key={j} className="text-xs font-semibold uppercase tracking-wider text-slate-500 bg-slate-50 px-2 py-1 border border-slate-200 rounded">{t}</span>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Technical Skills */}
                {data?.skills && data.skills.length > 0 && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-slate-400 border-b border-slate-200 pb-2 mb-4 font-sans">Technical Skills</h3>
                        <p className="text-slate-800 leading-relaxed font-sans font-medium">
                            {data.skills.join(" • ")}
                        </p>
                    </motion.section>
                )}
            </main>

            <footer className="max-w-4xl mx-auto px-6 py-8 border-t border-slate-200 text-center font-sans text-sm text-slate-500 mt-12">
                <p>{data?.name} — {new Date().getFullYear()}</p>
            </footer>
        </div>
    );
}

"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, BookMarked, Code, ExternalLink, GraduationCap, Briefcase } from "lucide-react";
import { formatUrl } from "@/lib/utils";

/**
 * Category 1: Academic & Clean
 * Template 4: thesis-theme
 * Vibe: Editorial style, resembling a research paper or a printed thesis. Two-column layout on desktop.
 */

export default function ThesisThemeTemplate({ data }: { data: any }) {
    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    return (
        <div className="min-h-screen bg-[#fdfdfc] dark:bg-[#121212] text-[#2c2c2c] dark:text-[#e0e0e0] font-serif selection:bg-amber-100 dark:selection:bg-amber-900/40">
            <div className="max-w-5xl mx-auto px-6 py-20 md:py-32 grid grid-cols-1 md:grid-cols-[1fr_2.5fr] gap-16 md:gap-24">

                {/* Left Column (Metadata/Abstract) */}
                <motion.aside initial="hidden" animate="show" variants={stagger} className="space-y-12">
                    <div className="space-y-6">
                        <motion.div variants={fadeUp} className="w-16 h-1 bg-[#2c2c2c] dark:bg-[#e0e0e0] mb-8"></motion.div>
                        <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-normal leading-tight tracking-tight">
                            {data?.name || "Author Name"}
                        </motion.h1>
                        <motion.p variants={fadeUp} className="font-sans text-sm uppercase tracking-[0.2em] text-[#666] dark:text-[#a0a0a0]">
                            {data?.role || "Thesis Author"}
                        </motion.p>
                    </div>

                    <motion.div variants={fadeUp} className="space-y-4 font-sans text-sm text-[#555] dark:text-[#aaa]">
                        {data?.location && <p><strong>Location:</strong> {data.location}</p>}
                        {data?.email && <p><strong>Email:</strong> {data.email}</p>}
                        <div className="pt-4 flex flex-col gap-3">
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={formatUrl(data.socials?.resume || data.resumeUrl)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-black dark:hover:text-white transition-colors">
                                    <Download className="w-4 h-4" /> Curriculum Vitae [PDF]
                                </a>
                            )}
                            {data?.socials?.linkedin && (
                                <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-black dark:hover:text-white transition-colors">
                                    <Linkedin className="w-4 h-4" /> LinkedIn Profile
                                </a>
                            )}
                            {data?.socials?.github && (
                                <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-black dark:hover:text-white transition-colors">
                                    <Github className="w-4 h-4" /> GitHub Repository
                                </a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                                    <Code className="w-4 h-4" /> LeetCode Profile
                                </a>
                            )}
                        </div>
                    </motion.div>

                    {data?.skills && data.skills.length > 0 && (
                        <motion.div variants={fadeUp} className="space-y-4">
                            <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#888] dark:text-[#777] border-b border-[#eee] dark:border-[#333] pb-2">Keywords</h3>
                            <div className="flex flex-wrap gap-2 font-sans text-xs">
                                {data.skills.map((skill: string, i: number) => (
                                    <span key={i} className="px-2 py-1 bg-[#f0f0f0] dark:bg-[#1a1a1a] rounded-sm">{skill}</span>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </motion.aside>

                {/* Right Column (Body Content) */}
                <motion.main initial="hidden" animate="show" variants={stagger} className="space-y-20">

                    {/* Abstract (Bio) */}
                    {data?.bio && (
                        <motion.section variants={fadeUp}>
                            <h2 className="text-2xl font-normal mb-6 flex items-center gap-3"><BookMarked className="w-5 h-5 text-[#888]" /> Abstract</h2>
                            <p className="text-lg leading-relaxed text-[#444] dark:text-[#ccc] text-justify hyphens-auto">
                                {data.bio}
                            </p>
                        </motion.section>
                    )}

                    {/* Methodology (Projects) */}
                    {data?.projects && data.projects.length > 0 && (
                        <motion.section variants={fadeUp}>
                            <h2 className="text-2xl font-normal mb-8 flex items-center gap-3"><Code className="w-5 h-5 text-[#888]" /> 1. Implementation & Projects</h2>
                            <div className="space-y-12">
                                {data.projects.map((project: any, i: number) => (
                                    <div key={i} className="group">
                                        <div className="flex items-baseline justify-between mb-3 border-b border-transparent group-hover:border-[#ccc] dark:group-hover:border-[#444] transition-colors pb-1">
                                            <h3 className="text-xl font-medium">1.{i + 1} {project.title}</h3>
                                            <div className="flex gap-4 font-sans text-sm text-[#888]">
                                                {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white flex items-center gap-1"><Github className="w-3 h-3" /> src</a>}
                                                {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white flex items-center gap-1">ext <ExternalLink className="w-3 h-3" /></a>}
                                            </div>
                                        </div>
                                        {project.desc && <p className="text-[#555] dark:text-[#bbb] leading-relaxed text-justify mb-4">{project.desc}</p>}
                                        {project.tech && project.tech.length > 0 && (
                                            <p className="font-sans text-xs text-[#888] italic">Technologies utilized: {project.tech.join(", ")}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Literature Review (Experience & Education) */}
                    {((data?.experience && data.experience.length > 0) || (data?.education && data.education.length > 0)) && (
                        <motion.section variants={fadeUp}>
                            <h2 className="text-2xl font-normal mb-8 flex items-center gap-3"><Briefcase className="w-5 h-5 text-[#888]" /> 2. Academic & Professional Background</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                {data?.experience && data.experience.length > 0 && (
                                    <div>
                                        <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#888] border-b border-[#eee] dark:border-[#333] pb-2 mb-6">2.1 Experience</h3>
                                        <div className="space-y-8">
                                            {data.experience.map((exp: any, i: number) => (
                                                <div key={i}>
                                                    <p className="font-sans text-xs text-[#888] mb-1">{exp.duration}</p>
                                                    <h4 className="font-medium text-lg">{exp.role}</h4>
                                                    <p className="text-[#666] dark:text-[#aaa] mb-2">{exp.company}</p>
                                                    {exp.description && <p className="text-sm text-[#555] dark:text-[#bbb] text-justify">{exp.description}</p>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {data?.education && data.education.length > 0 && (
                                    <div>
                                        <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#888] border-b border-[#eee] dark:border-[#333] pb-2 mb-6">2.2 Education</h3>
                                        <div className="space-y-8">
                                            {data.education.map((edu: any, i: number) => (
                                                <div key={i}>
                                                    <p className="font-sans text-xs text-[#888] mb-1">{edu.duration}</p>
                                                    <h4 className="font-medium text-lg">{edu.degree}</h4>
                                                    <p className="text-[#666] dark:text-[#aaa]">{edu.school}</p>
                                                    {edu.location && <p className="text-sm text-[#888] italic mt-1">{edu.location}</p>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.section>
                    )}

                </motion.main>
            </div>
            {/* Page Numbering Simulation */}
            <div className="fixed bottom-6 w-full text-center font-sans text-xs text-[#999] pointer-events-none">
                — 1 —
            </div>
        </div>
    );
}

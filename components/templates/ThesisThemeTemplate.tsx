"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, BookMarked, Code, ExternalLink, GraduationCap, Briefcase, Mail, MapPin } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function ThesisThemeTemplate({ data }: { data: PortfolioData }) {
    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    return (
        <div className="min-h-screen bg-[#fcfcfb] dark:bg-[#0f0f0f] text-[#2c2c2c] dark:text-[#e0e0e0] font-serif selection:bg-amber-100 dark:selection:bg-amber-900/40">
            {/* Top Border indicating publication header */}
            <div className="w-full h-2 bg-[#2c2c2c] dark:bg-[#e0e0e0]"></div>
            
            <div className="max-w-6xl mx-auto px-6 py-20 md:py-32 grid grid-cols-1 md:grid-cols-[1fr_2.5fr] gap-16 md:gap-24">

                {/* Left Column (Metadata/Abstract Sidebar) */}
                <motion.aside initial="hidden" animate="show" variants={stagger} className="space-y-12 md:sticky md:top-32 self-start">
                    <div className="space-y-4">
                        <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-normal leading-tight tracking-tight">
                            {data?.name || "Author Name"}
                        </motion.h1>
                        <motion.p variants={fadeUp} className="font-sans text-xs uppercase tracking-[0.2em] text-[#666] dark:text-[#a0a0a0] border-t border-[#eee] dark:border-[#333] pt-4">
                            {data?.role || "Thesis Author"}
                        </motion.p>
                    </div>

                    <motion.div variants={fadeUp} className="space-y-5 font-sans text-sm text-[#555] dark:text-[#aaa]">
                        {data?.location && (
                            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#888]" /> {data.location}</p>
                        )}
                        {data?.email && (
                            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#888]" /> {data.email}</p>
                        )}
                        
                        <div className="pt-4 flex flex-col gap-4 border-t border-[#eee] dark:border-[#333]">
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-black dark:hover:text-white transition-colors">
                                    <Download className="w-4 h-4" /> Curriculum Vitae [PDF]
                                </a>
                            )}
                            {data?.socials?.linkedin && (
                                <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-black dark:hover:text-white transition-colors">
                                    <Linkedin className="w-4 h-4" /> LinkedIn Profile
                                </a>
                            )}
                            {data?.socials?.github && (
                                <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-black dark:hover:text-white transition-colors">
                                    <Github className="w-4 h-4" /> GitHub Repository
                                </a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-black dark:hover:text-white transition-colors">
                                    <span className="w-4 h-4 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span> LeetCode Profile
                                </a>
                            )}
                        </div>
                    </motion.div>

                    {Array.isArray(data?.skills) && data.skills.length > 0 && (
                        <motion.div variants={fadeUp} className="space-y-4">
                            <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#888] dark:text-[#777] border-b border-[#eee] dark:border-[#333] pb-2">Keywords</h3>
                            <div className="flex flex-wrap gap-2 font-sans text-xs">
                                {data.skills.map((skill: string, i: number) => (
                                    <span key={i} className="px-2 py-1 bg-[#f5f5f5] dark:bg-[#1a1a1a] text-[#444] dark:text-[#ccc] border border-[#eee] dark:border-[#333] rounded-sm shadow-sm">{skill}</span>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </motion.aside>

                {/* Right Column (Body Content) */}
                <motion.main initial="hidden" animate="show" variants={stagger} className="space-y-24">

                    {/* Abstract (Bio) */}
                    {data?.bio && (
                        <motion.section variants={fadeUp} className="bg-[#f5f5f5] dark:bg-[#1a1a1a] p-8 md:p-12 border-l-4 border-[#2c2c2c] dark:border-[#e0e0e0]">
                            <h2 className="font-sans text-sm uppercase tracking-[0.2em] font-bold mb-6 flex items-center gap-3 text-[#2c2c2c] dark:text-[#e0e0e0]">
                                <BookMarked className="w-4 h-4" /> Abstract
                            </h2>
                            <p className="text-lg md:text-xl leading-relaxed text-[#444] dark:text-[#ccc] text-justify hyphens-auto font-medium">
                                {data.bio}
                            </p>
                        </motion.section>
                    )}

                    {/* Implementation & Projects */}
                    {Array.isArray(data?.projects) && data.projects.length > 0 && (
                        <motion.section variants={fadeUp}>
                            <h2 className="text-3xl font-normal mb-8 flex items-center gap-3 border-b border-[#eee] dark:border-[#333] pb-4">
                                <Code className="w-6 h-6 text-[#888]" /> 1. Implementations
                            </h2>
                            <div className="space-y-16">
                                {data.projects.map((project, i: number) => (
                                    <div key={i} className="group">
                                        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4 gap-2">
                                            <h3 className="text-2xl font-medium text-[#2c2c2c] dark:text-white">1.{i + 1} {project.title}</h3>
                                            <div className="flex gap-4 font-sans text-sm text-[#888] font-bold uppercase tracking-wider">
                                                {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white flex items-center gap-1"><Github className="w-4 h-4" /> Source</a>}
                                                {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white flex items-center gap-1">Live <ExternalLink className="w-4 h-4" /></a>}
                                            </div>
                                        </div>
                                        {project.desc && <p className="text-[#555] dark:text-[#bbb] text-lg leading-relaxed text-justify mb-4">{project.desc}</p>}
                                        {Array.isArray(project.tech) && project.tech.length > 0 && (
                                            <p className="font-sans text-sm text-[#888] italic bg-[#f9f9f9] dark:bg-[#111] p-3 border border-[#eee] dark:border-[#222]">
                                                <strong>Technologies utilized:</strong> {project.tech.join(", ")}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Professional Experience */}
                    {Array.isArray(data?.experience) && data.experience.length > 0 && (
                        <motion.section variants={fadeUp}>
                            <h2 className="text-3xl font-normal mb-8 flex items-center gap-3 border-b border-[#eee] dark:border-[#333] pb-4">
                                <Briefcase className="w-6 h-6 text-[#888]" /> 2. Professional Background
                            </h2>
                            <div className="space-y-12">
                                {data.experience.map((exp, i: number) => (
                                    <div key={i} className="relative pl-6 md:pl-8 border-l border-[#ccc] dark:border-[#444]">
                                        <div className="absolute w-2 h-2 bg-[#2c2c2c] dark:bg-[#e0e0e0] rounded-full -left-[4.5px] top-2"></div>
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                            <h4 className="font-medium text-xl text-[#2c2c2c] dark:text-white">{exp.role}</h4>
                                            <p className="font-sans text-sm font-bold uppercase tracking-widest text-[#888]">{exp.duration}</p>
                                        </div>
                                        <p className="text-[#666] dark:text-[#aaa] font-sans font-medium mb-3">{exp.company}</p>
                                        {exp.description && <p className="text-base text-[#555] dark:text-[#bbb] leading-relaxed text-justify">{exp.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Academic Education */}
                    {Array.isArray(data?.education) && data.education.length > 0 && (
                        <motion.section variants={fadeUp}>
                            <h2 className="text-3xl font-normal mb-8 flex items-center gap-3 border-b border-[#eee] dark:border-[#333] pb-4">
                                <GraduationCap className="w-6 h-6 text-[#888]" /> 3. Academic Credentials
                            </h2>
                            <div className="space-y-10">
                                {data.education.map((edu, i: number) => (
                                    <div key={i} className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                                        <div className="w-full md:w-1/3 shrink-0">
                                            <p className="font-sans text-sm font-bold uppercase tracking-widest text-[#888]">{edu.duration}</p>
                                            <p className="text-[#666] dark:text-[#aaa] font-sans mt-1">{edu.school || edu.institution}</p>
                                        </div>
                                        <div className="w-full">
                                            <h4 className="font-medium text-xl text-[#2c2c2c] dark:text-white mb-2">{edu.degree}</h4>
                                            {edu.description && <p className="text-[#555] dark:text-[#bbb] leading-relaxed text-justify">{edu.description}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                </motion.main>
            </div>

            {/* Published / Page Numbering Simulation */}
            <div className="border-t border-[#eee] dark:border-[#333] py-8 text-center font-sans text-xs text-[#999] tracking-[0.2em] uppercase">
                <span suppressHydrationWarning>Published: {new Date().getFullYear()}</span> <span className="mx-4">|</span> Page 1
            </div>
        </div>
    );
}
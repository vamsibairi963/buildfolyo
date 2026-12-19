"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, MapPin, Mail, ExternalLink } from "lucide-react"; 
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function UniStandardTemplate({ data }: { data: PortfolioData }) {
    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const stagger: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // Strict, bulletproof checks to prevent .map() crashes
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-[#FAF9F6] text-stone-900 font-serif antialiased selection:bg-stone-200 overflow-x-hidden">
            
            {/* Elegant Academic Header */}
            <header className="bg-white border-b border-stone-200 py-16 md:py-24 px-6 shadow-[0_4px_20px_-15px_rgba(0,0,0,0.05)]">
                <div className="max-w-4xl mx-auto flex flex-col gap-8 md:gap-10">
                    <motion.div initial="hidden" animate="show" variants={stagger} className="text-center md:text-left space-y-4">
                        <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 leading-tight">
                            {data?.name || "Student Name"}
                        </motion.h1>
                        <motion.h2 variants={fadeUp} className="text-xl md:text-2xl text-stone-500 font-medium italic">
                            {data?.role || "University Student"}
                        </motion.h2>
                        
                        <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 text-sm font-sans text-stone-600 pt-4">
                            {data?.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-stone-400" /> {data.location}</span>}
                            {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 hover:text-stone-900 transition-colors"><Mail className="w-4 h-4 text-stone-400" /> {data.email}</a>}
                        </motion.div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 font-sans border-t border-stone-200 pt-8">
                        {(data?.resumeUrl || data?.socials?.resume) && (
                            <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto flex items-center justify-center gap-2 bg-stone-900 text-white px-6 py-2.5 rounded hover:bg-stone-800 transition-colors font-medium text-sm shadow-sm">
                                <Download className="w-4 h-4" /> Curriculum Vitae
                            </a>
                        )}
                        <div className="flex flex-wrap justify-center gap-3 w-full md:w-auto">
                            {data?.socials?.linkedin && (
                                <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#FAF9F6] text-stone-700 px-4 py-2.5 border border-stone-200 rounded hover:bg-stone-100 hover:border-stone-300 transition-all text-sm font-medium">
                                    <Linkedin className="w-4 h-4 text-[#0077b5]" /> LinkedIn
                                </a>
                            )}
                            {data?.socials?.github && (
                                <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#FAF9F6] text-stone-700 px-4 py-2.5 border border-stone-200 rounded hover:bg-stone-100 hover:border-stone-300 transition-all text-sm font-medium">
                                    <Github className="w-4 h-4" /> GitHub
                                </a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#FFFAF0] text-[#D97706] px-4 py-2.5 border border-[#FDE68A] rounded hover:bg-[#FEF3C7] transition-all text-sm font-medium">
                                    <LeetCodeIcon className="w-4 h-4" /> LeetCode
                                </a>
                            )}
                        </div>
                    </motion.div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-16 md:py-20 space-y-20 md:space-y-24">

                {/* Abstract/Bio */}
                {data?.bio && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
                        <h3 className="uppercase tracking-[0.15em] text-xs font-bold text-stone-400 border-b border-stone-200 pb-3 mb-8 font-sans">Professional Summary</h3>
                        <p className="text-base md:text-lg leading-relaxed text-stone-700">
                            {data.bio}
                        </p>
                    </motion.section>
                )}

                {/* Education */}
                {hasEducation && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                        <h3 className="uppercase tracking-[0.15em] text-xs font-bold text-stone-400 border-b border-stone-200 pb-3 mb-8 font-sans">Education</h3>
                        <div className="space-y-10">
                            {data.education.map((edu, i: number) => (
                                <motion.div key={i} variants={fadeUp} className="flex flex-col md:flex-row justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <h4 className="text-xl font-bold text-stone-900 leading-snug">{edu.school || edu.institution}</h4>
                                        <p className="text-lg text-stone-600 italic mt-1">{edu.degree}</p>
                                        {edu.description && <p className="text-sm text-stone-500 font-sans mt-3 leading-relaxed">{edu.description}</p>}
                                    </div>
                                    <div className="md:text-right md:min-w-[180px] shrink-0">
                                        <p className="font-sans font-medium text-stone-800 text-sm md:text-base">{edu.duration}</p>
                                        {edu.location && <p className="font-sans text-xs text-stone-400 mt-1 uppercase tracking-widest">{edu.location}</p>}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Experience */}
                {hasExperience && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                        <h3 className="uppercase tracking-[0.15em] text-xs font-bold text-stone-400 border-b border-stone-200 pb-3 mb-8 font-sans">Experience</h3>
                        <div className="space-y-12">
                            {data.experience.map((exp, i: number) => (
                                <motion.div key={i} variants={fadeUp} className="space-y-3">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline gap-2 mb-1">
                                        <h4 className="text-xl font-bold text-stone-900 leading-snug">{exp.role}</h4>
                                        <p className="font-sans font-medium text-stone-600 text-sm">{exp.duration}</p>
                                    </div>
                                    <h5 className="text-lg text-stone-600 font-medium italic">{exp.company}</h5>
                                    {exp.description && <p className="text-stone-700 leading-relaxed text-sm md:text-base pt-2">{exp.description}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Projects */}
                {hasProjects && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                        <h3 className="uppercase tracking-[0.15em] text-xs font-bold text-stone-400 border-b border-stone-200 pb-3 mb-8 font-sans">Selected Works</h3>
                        <div className="space-y-12">
                            {data.projects.map((project, i: number) => (
                                <motion.div key={i} variants={fadeUp} className="group flex flex-col">
                                    <div className="flex flex-wrap items-baseline gap-4 mb-3">
                                        <h4 className="text-xl font-bold text-stone-900">{project.title}</h4>
                                        <div className="flex items-center gap-3 md:ml-auto">
                                            {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-stone-900 transition-colors flex items-center gap-1.5 text-sm font-sans font-medium"><Github className="w-4 h-4" /> Code</a>}
                                            {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-blue-700 transition-colors flex items-center gap-1.5 text-sm font-sans font-medium"><ExternalLink className="w-4 h-4" /> Live</a>}
                                        </div>
                                    </div>
                                    {project.desc && <p className="text-stone-700 leading-relaxed text-sm md:text-base mb-5">{project.desc}</p>}
                                    {Array.isArray(project.tech) && project.tech.length > 0 && (
                                        <div className="flex flex-wrap gap-2 font-sans mt-auto">
                                            {project.tech.map((t: string, j: number) => (
                                                <span key={j} className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-stone-500 bg-white px-2.5 py-1 rounded-sm border border-stone-200 shadow-sm">{t}</span>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Technical Skills */}
                {hasSkills && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
                        <h3 className="uppercase tracking-[0.15em] text-xs font-bold text-stone-400 border-b border-stone-200 pb-3 mb-6 font-sans">Technical Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="font-sans text-sm font-medium text-stone-700 bg-white border border-stone-200 px-3 py-1.5 rounded shadow-sm hover:border-stone-300 transition-colors cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.section>
                )}
            </main>

            <footer className="max-w-4xl mx-auto px-6 py-12 border-t border-stone-200 text-center font-sans text-xs uppercase tracking-widest text-stone-400 font-bold mb-8">
                <p suppressHydrationWarning>{data?.name} &copy; {new Date().getFullYear()}</p>
            </footer>
        </div>
    );
}
"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowUpRight, MapPin, Mail, ExternalLink } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon"; // Adjust path if needed

export default function AlumniSimpleTemplate({ data }: { data: PortfolioData }) {
    const hasEducation = data?.education && data.education.length > 0;
    const hasExperience = data?.experience && data.experience.length > 0;
    const hasProjects = data?.projects && data.projects.length > 0;
    const hasSkills = data?.skills && data.skills.length > 0;

    // Generates a sleek, static gradient based on index for project placeholders
    const getGradient = (index: number) => {
        const gradients = [
            "bg-gradient-to-br from-gray-200 to-gray-400 dark:from-gray-800 dark:to-gray-900",
            "bg-gradient-to-tr from-gray-300 to-gray-100 dark:from-gray-700 dark:to-gray-900",
            "bg-gradient-to-bl from-gray-200 to-gray-300 dark:from-gray-900 dark:to-gray-800",
        ];
        return gradients[index % gradients.length];
    };

    return (
        <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#0A0A0A] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-black">

            {/* MASSIVE HERO SECTION */}
            <section className="px-6 py-24 md:py-32 max-w-7xl mx-auto flex flex-col justify-end min-h-[70vh]">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                    <h1 className="text-[12vw] md:text-[8rem] lg:text-[11rem] font-black tracking-tighter leading-[0.85] mb-12 uppercase break-words">
                        {data?.name || "ALUMNI"}
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t-2 border-zinc-200 dark:border-zinc-800 pt-8">
                        <div className="md:col-span-8 lg:col-span-9">
                            <p className="text-2xl md:text-4xl font-medium text-zinc-500 dark:text-zinc-400 leading-tight tracking-tight max-w-4xl">
                                {data?.bio || `${data?.role || 'System Engineer'} architecting scalable structures and elegant digital experiences.`}
                            </p>
                        </div>
                        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-4 font-semibold text-sm md:text-base uppercase tracking-widest">
                            {data?.location && <span className="flex items-center gap-3 text-zinc-500"><MapPin className="w-4 h-4" /> {data.location}</span>}
                            {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><Mail className="w-4 h-4" /> Email <ArrowUpRight className="w-4 h-4" /></a>}
                            {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><Linkedin className="w-4 h-4" /> LinkedIn <ArrowUpRight className="w-4 h-4" /></a>}
                            {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><Github className="w-4 h-4" /> GitHub <ArrowUpRight className="w-4 h-4" /></a>}
                            {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors"><LeetCodeIcon className="w-4 h-4" /> LeetCode <ArrowUpRight className="w-4 h-4" /></a>}
                            {(data?.resumeUrl || data?.socials?.resume) && <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Resume <ArrowUpRight className="w-4 h-4" /></a>}
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* PROJECTS GRID */}
            {hasProjects && (
                <section className="px-6 py-32 bg-white dark:bg-[#111] rounded-t-[3rem] border-t border-zinc-200 dark:border-zinc-800">
                    <div className="max-w-7xl mx-auto">
                        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-16">Selected Works</motion.h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                            {data.projects.map((project, i: number) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ delay: i * 0.1, duration: 0.6 }}
                                    className="group flex flex-col h-full"
                                >
                                    <div className={`h-64 w-full mb-6 rounded-2xl ${getGradient(i)} relative overflow-hidden`}>
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-4">
                                            {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noopener noreferrer" className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform"><ExternalLink className="w-5 h-5" /></a>}
                                            {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noopener noreferrer" className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform"><Github className="w-5 h-5" /></a>}
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{project.title}</h3>
                                    <p className="text-zinc-500 dark:text-zinc-400 mb-6 line-clamp-3 text-sm md:text-base">{project.desc}</p>
                                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                                        {project.tech?.map((tech: string, j: number) => (
                                            <span key={j} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-900 text-xs font-bold uppercase tracking-widest rounded-full text-zinc-600 dark:text-zinc-400">{tech}</span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* SKILLS */}
            {hasSkills && (
                <section className="px-6 py-24 bg-[#F9F9F9] dark:bg-[#0A0A0A]">
                    <div className="max-w-7xl mx-auto">
                         <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-12">Capabilities</motion.h2>
                         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap gap-3">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="px-5 py-3 border border-zinc-200 dark:border-zinc-800 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-default">
                                    {skill}
                                </span>
                            ))}
                         </motion.div>
                    </div>
                </section>
            )}

            {/* EXPERIENCE & EDUCATION (Editorial Flow) */}
            {(hasExperience || hasEducation) && (
                <section className="px-6 py-32 bg-white dark:bg-[#111] rounded-t-[3rem] border-t border-zinc-200 dark:border-zinc-800">
                    <div className="max-w-7xl mx-auto space-y-32">

                        {/* Experience */}
                        {hasExperience && (
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                                <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-16 border-b-2 border-zinc-900 dark:border-white pb-6">Professional History</h2>
                                <div className="space-y-16">
                                    {data.experience.map((exp, i: number) => (
                                        <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12 group">
                                            <div className="md:col-span-3 text-sm font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mt-1 border-l-2 border-transparent group-hover:border-zinc-900 dark:group-hover:border-white pl-4 transition-all">
                                                {exp.duration || "Present"}
                                            </div>
                                            <div className="md:col-span-9">
                                                <h3 className="text-3xl font-bold mb-2 tracking-tight">{exp.role}</h3>
                                                <p className="text-xl text-blue-600 dark:text-blue-400 mb-6 font-medium">{exp.company}</p>
                                                {exp.description && <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl text-lg">{exp.description}</p>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Education */}
                        {hasEducation && (
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                                <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-16 border-b-2 border-zinc-900 dark:border-white pb-6">Formal Education</h2>
                                <div className="space-y-16">
                                    {data.education.map((edu, i: number) => (
                                        <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12 group">
                                            <div className="md:col-span-3 text-sm font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mt-1 border-l-2 border-transparent group-hover:border-zinc-900 dark:group-hover:border-white pl-4 transition-all">
                                                {edu.duration || "Present"}
                                            </div>
                                            <div className="md:col-span-9">
                                                <h3 className="text-3xl font-bold mb-2 tracking-tight">{edu.degree}</h3>
                                                <p className="text-xl text-blue-600 dark:text-blue-400 font-medium mb-4">{edu.school || edu.institution}</p>
                                                {edu.description && <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl text-lg">{edu.description}</p>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                    </div>
                </section>
            )}

            {/* MINIMAL FOOTER */}
            <footer className="px-6 py-12 bg-[#F9F9F9] dark:bg-[#0A0A0A] border-t border-zinc-200 dark:border-zinc-800 text-center flex flex-col items-center justify-center">
                <p suppressHydrationWarning className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                    &copy; {new Date().getFullYear()} {data?.name}. System Intact.
                </p>
            </footer>
        </div>
    );
}
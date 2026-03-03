"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin, ArrowUpRight } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function AppleEsqueTemplate({ data }: { data: any }) {
    return (
        <div className="min-h-screen bg-white dark:bg-[#000000] text-gray-900 dark:text-white font-sans selection:bg-blue-100 dark:selection:bg-blue-900/40">
            {/* SF-style nav */}
            <nav className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-2xl border-b border-gray-200/50 dark:border-white/5 px-6 py-4 flex items-center justify-between">
                <span className="font-semibold text-sm text-gray-900 dark:text-white">{data?.name || "Developer"}</span>
                <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-white/40">
                    <a href="#about" className="hover:text-gray-900 dark:hover:text-white transition-colors">About</a>
                    <a href="#work" className="hover:text-gray-900 dark:hover:text-white transition-colors">Work</a>
                    <a href="#projects" className="hover:text-gray-900 dark:hover:text-white transition-colors">Projects</a>
                    {data?.email && (
                        <a href={`mailto:${data.email}`} className="bg-gray-900 dark:bg-white text-white dark:text-black text-xs font-bold px-4 py-2 rounded-full hover:opacity-80 transition-opacity">
                            Contact
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-3xl mx-auto px-6 pb-32">
                {/* Hero */}
                <section id="about" className="py-32 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
                        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-400 to-purple-500 mx-auto mb-8 flex items-center justify-center text-white text-3xl font-black shadow-xl">
                            {data?.name?.charAt(0) || "D"}
                        </div>
                        <h1 className="text-6xl md:text-7xl font-black tracking-tight mb-4 text-gray-900 dark:text-white">
                            {data?.name || "Developer"}
                        </h1>
                        <p className="text-2xl text-gray-400 dark:text-white/40 font-medium mb-6">{data?.role || "Software Engineer"}</p>
                        {data?.location && <p className="flex items-center justify-center gap-1.5 text-sm text-gray-400 dark:text-white/30 mb-8"><MapPin className="w-3.5 h-3.5" /> {data.location}</p>}
                        {data?.bio && <p className="text-xl text-gray-500 dark:text-white/50 leading-relaxed max-w-2xl mx-auto mb-10">{data.bio}</p>}
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            {data?.socials?.github && (
                                <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm border border-gray-200 dark:border-white/10 px-5 py-2.5 rounded-full hover:border-gray-400 dark:hover:border-white/30 transition-colors font-medium text-gray-700 dark:text-white/60">
                                    <Github className="w-4 h-4" /> GitHub
                                </a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm border border-yellow-200 dark:border-yellow-500/20 px-5 py-2.5 rounded-full hover:bg-yellow-50 dark:hover:bg-yellow-500/10 transition-colors font-medium text-yellow-700 dark:text-yellow-400">
                                    <LeetCodeIcon className="w-4 h-4" /> LeetCode
                                </a>
                            )}
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm bg-gray-900 dark:bg-white text-white dark:text-black px-5 py-2.5 rounded-full hover:opacity-80 transition-opacity font-bold">
                                    <Download className="w-4 h-4" /> Resume
                                </a>
                            )}
                        </div>
                    </motion.div>
                </section>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="py-16 border-t border-gray-100 dark:border-white/5">
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 dark:text-white/20 mb-8 text-center">Technologies</h2>
                        <div className="flex flex-wrap justify-center gap-3">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="text-sm border border-gray-200 dark:border-white/8 px-4 py-2 rounded-full text-gray-600 dark:text-white/50 hover:border-gray-400 dark:hover:border-white/20 hover:text-gray-900 dark:hover:text-white transition-all cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <motion.section id="work" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="py-16 border-t border-gray-100 dark:border-white/5">
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 dark:text-white/20 mb-10 text-center">Work</h2>
                        <div className="space-y-10">
                            {data.experience.map((job: any, i: number) => (
                                <div key={i} className="flex flex-col md:flex-row md:gap-12">
                                    <div className="md:w-36 flex-shrink-0 text-sm text-gray-400 dark:text-white/25 font-medium mb-2 md:mb-0 md:text-right">
                                        {job.duration}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{job.role}</h3>
                                        <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">{job.company}</p>
                                        {job.description && <p className="text-gray-500 dark:text-white/40 text-sm leading-relaxed">{job.description}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="py-16 border-t border-gray-100 dark:border-white/5">
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 dark:text-white/20 mb-10 text-center">Education</h2>
                        <div className="space-y-8">
                            {data.education.map((edu: any, i: number) => (
                                <div key={i} className="flex flex-col md:flex-row md:gap-12">
                                    <div className="md:w-36 flex-shrink-0 text-sm text-gray-400 dark:text-white/25 font-medium mb-2 md:mb-0 md:text-right">
                                        {edu.duration}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{edu.school}</h3>
                                        <p className="text-sm text-gray-500 dark:text-white/40 mt-0.5">{edu.degree}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.section id="projects" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="py-16 border-t border-gray-100 dark:border-white/5">
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 dark:text-white/20 mb-10 text-center">Selected Work</h2>
                        <div className="space-y-6">
                            {data.projects.map((project: any, i: number) => (
                                <motion.div key={i} whileHover={{ x: 4 }}
                                    className="will-change-transform flex items-center justify-between gap-4 py-6 border-b border-gray-100 dark:border-white/5 group cursor-default"
                                >
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{project.title}</h3>
                                        <p className="text-sm text-gray-400 dark:text-white/30 leading-relaxed line-clamp-2">{project.desc}</p>
                                        {project.tech?.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-3">
                                                {project.tech.slice(0, 3).map((t: string, j: number) => (
                                                    <span key={j} className="text-xs text-gray-400 dark:text-white/30">{t}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-400 dark:text-white/30 hover:text-gray-900 dark:hover:text-white"><Github className="w-4 h-4" /></a>}
                                        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-400 dark:text-white/30 hover:text-gray-900 dark:hover:text-white"><ArrowUpRight className="w-4 h-4" /></a>}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}
            </main>
        </div>
    );
}

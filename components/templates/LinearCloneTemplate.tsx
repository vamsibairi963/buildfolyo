"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function LinearCloneTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#08070B] text-white font-sans selection:bg-purple-500/30 overflow-hidden relative">
            {/* Glow effects */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Nav */}
            <nav className="sticky top-0 z-20 bg-[#08070B]/90 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-gradient-to-br from-purple-500 to-blue-500" />
                    <span className="font-black tracking-tight text-sm">{data?.name || "Developer"}</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && (
                        <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
                            <Github className="w-4 h-4" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/50 hover:text-yellow-400 transition-colors">
                            <LeetCodeIcon className="w-4 h-4" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs border border-white/15 px-4 py-1.5 rounded-lg hover:border-purple-500/50 hover:bg-purple-500/10 transition-all flex items-center gap-1.5 font-medium">
                            <Download className="w-3 h-3" /> Resume
                        </a>
                    )}
                    {data?.email && (
                        <a href={`mailto:${data.email}`} className="text-xs bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-1.5 rounded-lg font-bold hover:opacity-90 transition-opacity">
                            Contact
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-20 space-y-20">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
                        <span className="text-xs text-purple-400 border border-purple-500/30 px-3 py-1 rounded-full bg-purple-500/10 font-medium">Available for hire</span>
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 bg-gradient-to-br from-white via-white to-white/50 bg-clip-text text-transparent">
                        {data?.name || "Developer"}
                    </h1>
                    <p className="text-xl text-white/60 mb-6 font-medium">{data?.role || "Software Engineer"}</p>
                    {data?.location && <p className="flex items-center gap-1.5 text-sm text-white/30 mb-6"><MapPin className="w-3 h-3" /> {data.location}</p>}
                    {data?.bio && <p className="text-white/50 leading-relaxed max-w-2xl text-lg">{data.bio}</p>}
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-6">Stack</h2>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="text-sm border border-white/10 px-4 py-2 rounded-full text-white/70 hover:border-purple-500/40 hover:text-white hover:bg-purple-500/10 transition-all cursor-default font-medium">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-8">Experience</h2>
                        <div className="space-y-8">
                            {data.experience.map((job, i: number) => (
                                <div key={i} className="group relative pl-6 border-l border-white/10 hover:border-purple-500/40 transition-colors">
                                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#08070B] border-2 border-white/20 group-hover:border-purple-500 transition-colors" />
                                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                                        <h3 className="font-bold text-white">{job.role}</h3>
                                        <span className="text-xs text-white/30 font-mono">{job.duration}</span>
                                    </div>
                                    <p className="text-sm text-purple-400/80 mb-2 font-medium">{job.company}</p>
                                    {job.description && <p className="text-sm text-white/40 leading-relaxed">{job.description}</p>}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-8">Education</h2>
                        <div className="space-y-6">
                            {data.education.map((edu, i: number) => (
                                <div key={i} className="flex justify-between items-start border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors bg-white/2">
                                    <div>
                                        <p className="font-bold text-white">{edu.school}</p>
                                        <p className="text-sm text-white/40 mt-1">{edu.degree}</p>
                                    </div>
                                    <span className="text-xs text-white/25 font-mono">{edu.duration}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-8">Projects</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.projects.map((project, i: number) => (
                                <motion.div key={i} whileHover={{ y: -2 }}
                                    className="will-change-transform border border-white/8 rounded-xl p-6 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all bg-white/[0.02] group"
                                >
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">{project.title}</h3>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white"><Github className="w-4 h-4" /></a>}
                                            {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-sm text-white/40 leading-relaxed mb-4">{project.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech?.map((t: string, j: number) => (
                                            <span key={j} className="text-xs text-purple-300/60 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded font-mono">{t}</span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </main>
        </div>
    );
}

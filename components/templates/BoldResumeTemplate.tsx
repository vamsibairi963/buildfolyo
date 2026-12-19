"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function BoldResumeTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black overflow-hidden">
            {/* Side accent line */}
            <div className="fixed left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-white via-gray-500 to-transparent z-10" />

            {/* Nav */}
            <nav className="sticky top-0 z-20 bg-black/90 backdrop-blur-sm border-b border-white/10 px-8 md:px-16 py-5 flex items-center justify-between">
                <span className="font-black text-2xl tracking-tighter uppercase">{data?.name?.split(" ")[0] || "DEV"}</span>
                <div className="flex items-center gap-4">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white"><Github className="w-5 h-5" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/50 hover:text-yellow-400"><LeetCodeIcon className="w-5 h-5" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="border border-white text-white px-5 py-2 text-sm font-bold hover:bg-white hover:text-black transition-colors flex items-center gap-2">
                            <Download className="w-4 h-4" /> Resume
                        </a>
                    )}
                </div>
            </nav>

            {/* Hero */}
            <section className="px-8 md:px-16 py-20 md:py-32 border-b border-white/10">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
                    <h1 className="text-[clamp(4rem,15vw,14rem)] font-black tracking-tighter leading-none uppercase mb-4">
                        {data?.name?.split(" ")[0] || "Dev"}
                    </h1>
                    <h2 className="text-[clamp(2rem,6vw,5rem)] font-black tracking-tighter leading-none text-white/30 uppercase mb-8">
                        {data?.name?.split(" ").slice(1).join(" ") || "Eloper"}
                    </h2>
                    <div className="flex flex-wrap items-center gap-6 mt-8">
                        <span className="text-2xl font-bold text-white/60">{data?.role || "Software Engineer"}</span>
                        {data?.location && <span className="flex items-center gap-1.5 text-white/30 font-medium"><MapPin className="w-4 h-4" /> {data.location}</span>}
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-2 bg-white text-black px-6 py-3 font-black text-sm hover:bg-white/80 transition-colors"><Mail className="w-4 h-4" /> Contact</a>}
                    </div>
                </motion.div>
            </section>

            <div className="px-8 md:px-16">
                {/* Bio */}
                {data?.bio && (
                    <section className="py-16 border-b border-white/10">
                        <p className="text-3xl md:text-4xl font-bold leading-tight text-white/70 max-w-4xl">{data.bio}</p>
                    </section>
                )}

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <section className="py-16 border-b border-white/10">
                        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-white/25 mb-10">Stack</h2>
                        <div className="flex flex-wrap gap-4">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="text-2xl md:text-3xl font-black uppercase text-white/20 hover:text-white transition-colors cursor-default">{skill}</span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <section className="py-16 border-b border-white/10">
                        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-white/25 mb-10">Experience</h2>
                        <div className="space-y-12">
                            {data.experience.map((job, i: number) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                                    <div className="flex flex-wrap items-baseline justify-between gap-4 mb-2">
                                        <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">{job.role}</h3>
                                        <span className="text-white/30 font-bold font-mono text-sm">{job.duration}</span>
                                    </div>
                                    <p className="text-xl font-bold text-white/50 mb-3">{job.company}</p>
                                    {job.description && <p className="text-white/40 leading-relaxed max-w-3xl">{job.description}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <section className="py-16 border-b border-white/10">
                        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-white/25 mb-10">Education</h2>
                        <div className="space-y-8">
                            {data.education.map((edu, i: number) => (
                                <div key={i} className="flex flex-wrap items-baseline justify-between gap-4">
                                    <div>
                                        <h3 className="text-2xl font-black">{edu.school}</h3>
                                        <p className="text-white/50 font-bold mt-1">{edu.degree}</p>
                                    </div>
                                    <span className="text-white/25 font-mono text-sm">{edu.duration}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <section className="py-16">
                        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-white/25 mb-10">Projects</h2>
                        <div className="space-y-10">
                            {data.projects.map((project, i: number) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                                    className="flex flex-wrap justify-between items-start gap-6 py-8 border-b border-white/5"
                                >
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-2xl md:text-3xl font-black uppercase mb-2">{project.title}</h3>
                                        <p className="text-white/40 mb-4 leading-relaxed max-w-2xl">{project.desc}</p>
                                        <div className="flex flex-wrap gap-3">
                                            {project.tech?.map((t: string, j: number) => (
                                                <span key={j} className="text-xs text-white/30 border border-white/10 px-3 py-1 uppercase font-bold tracking-wider">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="border border-white/20 p-3 hover:bg-white hover:text-black transition-colors"><Github className="w-4 h-4" /></a>}
                                        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="border border-white p-3 bg-white text-black hover:bg-white/80 transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}

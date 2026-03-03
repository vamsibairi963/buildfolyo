"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, Globe } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { useState, useEffect } from "react";

function BrowserFrame({ children }: { children: React.ReactNode }) {
    const [url, setUrl] = useState("localhost:3000");
    return (
        <div className="min-h-screen bg-[#1C1C1E] flex flex-col">
            {/* Browser chrome */}
            <div className="bg-[#3A3A3C] border-b border-black/30 px-4 py-2 flex items-center gap-3 sticky top-0 z-20">
                <div className="flex gap-1.5 shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <div className="flex-1 flex items-center gap-2 bg-[#2C2C2E] rounded-lg px-3 py-1.5">
                    <Globe className="w-3 h-3 text-[#6B6B6B] flex-shrink-0" />
                    <span className="text-[#EBEBF5]/60 text-xs font-mono">{url}</span>
                </div>
            </div>
            {children}
        </div>
    );
}

export default function LocalhostPortTemplate({ data }: { data: any }) {
    return (
        <BrowserFrame>
            {/* Webpage content inside */}
            <div className="flex-1 bg-gradient-to-br from-slate-900 to-gray-900 text-white min-h-screen">
                {/* Navbar */}
                <nav className="border-b border-white/10 px-6 py-3 flex items-center justify-between bg-black/30 backdrop-blur-sm">
                    <span className="font-black text-lg">{data?.name || "Dev"}.me</span>
                    <div className="flex gap-3">
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white"><Github className="w-4 h-4" /></a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/50 hover:text-yellow-400"><LeetCodeIcon className="w-4 h-4" /></a>}
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="text-xs border border-white/20 px-4 py-1.5 rounded-full hover:bg-white/10 transition-colors flex items-center gap-1.5 font-medium">
                                <Download className="w-3 h-3" /> Resume
                            </a>
                        )}
                    </div>
                </nav>

                {/* Hero section */}
                <section className="px-8 py-24 text-center max-w-4xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs px-4 py-1.5 rounded-full mb-6 font-mono">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Running on localhost:3000
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">{data?.name || "Developer"}</h1>
                        <p className="text-xl text-white/50 mb-8">{data?.role || "Full Stack Engineer"}</p>
                        {data?.bio && <p className="text-white/40 max-w-2xl mx-auto text-lg leading-relaxed mb-10">{data.bio}</p>}
                        <div className="flex flex-wrap justify-center gap-3">
                            {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity text-sm"><Mail className="w-4 h-4" /> Contact</a>}
                            {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-white/20 px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors text-sm"><Github className="w-4 h-4" /> GitHub</a>}
                        </div>
                    </motion.div>
                </section>

                {/* Console-style info */}
                <div className="bg-black/40 border-y border-white/5 px-8 py-6 font-mono text-sm">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-green-400 mb-1">$ npm run portfolio --info</div>
                        {data?.location && <div className="text-white/50"><span className="text-blue-400">location:</span> {data.location}</div>}
                        {data?.email && <div className="text-white/50"><span className="text-blue-400">contact:</span> {data.email}</div>}
                        {data?.skills?.length > 0 && <div className="text-white/50"><span className="text-blue-400">stack:</span> [{data.skills.slice(0, 5).join(", ")}{data.skills.length > 5 ? "..." : ""}]</div>}
                        <div className="text-white/30 mt-1">✓ Ready in 0.3ms</div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto px-8 py-16 space-y-16">
                    {/* Experience */}
                    {data?.experience?.length > 0 && (
                        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-8">Experience</h2>
                            <div className="space-y-6">
                                {data.experience.map((job: any, i: number) => (
                                    <div key={i} className="border border-white/10 rounded-xl p-5 hover:border-white/20 transition-colors bg-white/2">
                                        <div className="flex flex-wrap justify-between gap-2 mb-1">
                                            <h3 className="font-bold">{job.role}</h3>
                                            <span className="text-xs text-white/30 font-mono">{job.duration}</span>
                                        </div>
                                        <p className="text-sm text-blue-400 font-medium mb-2">{job.company}</p>
                                        {job.description && <p className="text-sm text-white/40 leading-relaxed">{job.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Education */}
                    {data?.education?.length > 0 && (
                        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-8">Education</h2>
                            <div className="space-y-4">
                                {data.education.map((edu: any, i: number) => (
                                    <div key={i} className="border border-white/10 rounded-xl p-5 bg-white/2">
                                        <div className="flex justify-between">
                                            <div>
                                                <p className="font-bold">{edu.school}</p>
                                                <p className="text-sm text-white/40 mt-0.5">{edu.degree}</p>
                                            </div>
                                            <span className="text-xs text-white/25 font-mono">{edu.duration}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Projects */}
                    {data?.projects?.length > 0 && (
                        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-8">Projects</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {data.projects.map((project: any, i: number) => (
                                    <motion.div key={i} whileHover={{ y: -4 }}
                                        className="will-change-transform border border-white/10 rounded-xl p-6 hover:border-white/20 bg-white/2 group"
                                    >
                                        <div className="flex items-start justify-between gap-2 mb-3">
                                            <h3 className="font-bold group-hover:text-blue-400 transition-colors">{project.title}</h3>
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white"><Github className="w-4 h-4" /></a>}
                                                {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white"><ExternalLink className="w-4 h-4" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-sm text-white/40 leading-relaxed mb-4">{project.desc}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech?.map((t: string, j: number) => (
                                                <span key={j} className="text-xs text-white/40 border border-white/10 px-2 py-0.5 rounded-md font-mono">{t}</span>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Skills */}
                    {data?.skills?.length > 0 && (
                        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-6">Stack</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((s: string, i: number) => (
                                    <span key={i} className="text-sm border border-white/10 px-4 py-2 rounded-full text-white/50 hover:text-white hover:border-white/30 transition-all cursor-default">{s}</span>
                                ))}
                            </div>
                        </motion.section>
                    )}
                </div>
            </div>
        </BrowserFrame>
    );
}

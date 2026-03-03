"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Wifi, Battery, Signal, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { useState, useEffect } from "react";

function TopBar({ name }: { name: string }) {
    const [time, setTime] = useState("");
    useEffect(() => {
        const update = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        update();
        const t = setInterval(update, 1000);
        return () => clearInterval(t);
    }, []);
    return (
        <div className="h-8 bg-[#2E3440] flex items-center justify-between px-4 text-xs text-white select-none">
            <span className="font-bold">{name || "Developer"}&apos;s Portfolio</span>
            <div className="flex items-center gap-3">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-3 h-3" />
                <span suppressHydrationWarning>{time}</span>
            </div>
        </div>
    );
}

export default function GlassCampusTemplate({ data }: { data: any }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white selection:bg-white/30 overflow-hidden relative">
            {/* Floating blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 py-16 space-y-8">

                {/* Hero glass card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl"
                >
                    <div className="flex flex-col md:flex-row items-start gap-8">
                        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-4xl font-black text-white shadow-xl flex-shrink-0">
                            {data?.name?.charAt(0) || "D"}
                        </div>
                        <div className="flex-1">
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">{data?.name || "Developer"}</h1>
                            <p className="text-xl text-white/70 mb-4">{data?.role || "Software Engineer"}</p>
                            {data?.bio && <p className="text-white/60 leading-relaxed mb-6 max-w-2xl">{data.bio}</p>}
                            <div className="flex flex-wrap gap-3">
                                {data?.email && (
                                    <a href={`mailto:${data.email}`} className="flex items-center gap-2 bg-white/20 hover:bg-white/30 border border-white/30 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all backdrop-blur-sm">
                                        <Mail className="w-4 h-4" /> Connect
                                    </a>
                                )}
                                {data?.socials?.github && (
                                    <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all">
                                        <Github className="w-4 h-4" /> GitHub
                                    </a>
                                )}
                                {data?.socials?.leetcode && (
                                    <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-yellow-400/20 hover:bg-yellow-400/30 border border-yellow-400/30 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all text-yellow-300">
                                        <LeetCodeIcon className="w-4 h-4" /> LeetCode
                                    </a>
                                )}
                                {(data?.socials?.resume || data?.resumeUrl) && (
                                    <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white text-purple-900 hover:bg-white/90 px-5 py-2.5 rounded-xl font-black text-sm transition-all">
                                        <Download className="w-4 h-4" /> Resume
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-xl"
                    >
                        <h2 className="text-2xl font-black mb-6">⚡ Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill: string, i: number) => (
                                <span key={i} className="bg-white/15 border border-white/20 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-white/25 transition-colors cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* 2-col grid: Experience + Education */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {data?.experience?.length > 0 && (
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-xl"
                        >
                            <h2 className="text-2xl font-black mb-6">💼 Experience</h2>
                            <div className="space-y-6">
                                {data.experience.map((job: any, i: number) => (
                                    <div key={i} className="border-l-2 border-white/30 pl-4">
                                        <p className="font-black text-white">{job.role}</p>
                                        <p className="text-white/60 text-sm">{job.company} · {job.duration}</p>
                                        {job.description && <p className="text-white/50 text-xs mt-1 leading-relaxed">{job.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                    {data?.education?.length > 0 && (
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-xl"
                        >
                            <h2 className="text-2xl font-black mb-6">🎓 Education</h2>
                            <div className="space-y-6">
                                {data.education.map((edu: any, i: number) => (
                                    <div key={i} className="border-l-2 border-white/30 pl-4">
                                        <p className="font-black text-white">{edu.school}</p>
                                        <p className="text-white/60 text-sm">{edu.degree}</p>
                                        <p className="text-white/40 text-xs mt-0.5">{edu.duration}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black mb-6">🚀 Projects</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.projects.map((project: any, i: number) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -4 }}
                                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl hover:bg-white/15 transition-all will-change-transform"
                                >
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <h3 className="font-black text-lg">{project.title}</h3>
                                        <div className="flex gap-2">
                                            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white"><Github className="w-4 h-4" /></a>}
                                            {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-white/60 text-sm leading-relaxed mb-4">{project.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech?.map((t: string, j: number) => (
                                            <span key={j} className="text-xs bg-white/15 border border-white/20 px-2 py-1 rounded-lg font-semibold">{t}</span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

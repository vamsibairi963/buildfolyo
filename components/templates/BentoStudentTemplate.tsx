"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const cell = "rounded-2xl bg-white p-5 border border-gray-200/70 shadow-sm";

export default function BentoStudentTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#EFEFEC] font-sans selection:bg-black selection:text-white">
            {/* ── Minimal sticky nav ── */}
            <nav className="sticky top-0 z-20 bg-[#EFEFEC]/90 backdrop-blur-xl border-b border-black/5 px-5 py-3 flex items-center justify-between">
                <span className="text-sm font-bold text-gray-500 tracking-tight">{data?.name || "Developer"}</span>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && (
                        <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/80 hover:text-yellow-600 transition-colors">
                            <LeetCodeIcon className="w-5 h-5" />
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-4 py-6 pb-20">
                {/* ── Row 1: Hero (wide) + CTA card ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    {/* Hero black card — takes 2/3 width, fixed tall height */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:col-span-2 rounded-2xl bg-black text-white p-7 flex flex-col justify-between min-h-[220px] border border-black shadow-lg"
                    >
                        <div>
                            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">{data?.role || "CS Student"}</p>
                            <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-none">
                                {data?.name || "Student"}
                            </h1>
                        </div>
                        {data?.bio && (
                            <p className="text-white/55 text-sm leading-relaxed mt-4 max-w-prose line-clamp-3">
                                {data.bio}
                            </p>
                        )}
                        {!data?.bio && (
                            <p className="text-white/30 text-sm mt-4 italic">No bio added yet.</p>
                        )}
                    </motion.div>

                    {/* CTA purple card — 1/3 width */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.07 }}
                        className="rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 text-white p-6 flex flex-col justify-between min-h-[220px] border border-violet-500 shadow-lg"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-black flex-shrink-0">
                            {data?.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>
                        <div className="space-y-2.5">
                            {data?.location && (
                                <p className="flex items-center gap-1.5 text-xs text-white/60 font-medium">
                                    <MapPin className="w-3 h-3" /> {data.location}
                                </p>
                            )}
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a
                                    href={data.socials?.resume || data.resumeUrl || ""}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-center gap-2 bg-white text-purple-700 text-sm font-black px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity w-full"
                                >
                                    <Download className="w-4 h-4" /> Resume
                                </a>
                            )}
                            {data?.email && (
                                <a
                                    href={`mailto:${data.email}`}
                                    className="flex items-center justify-center gap-2 border border-white/30 text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:bg-white/10 transition-colors w-full"
                                >
                                    <Mail className="w-4 h-4" /> Contact
                                </a>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* ── Row 2: Skills + LeetCode + GitHub ── */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {/* Skills — 2 cols */}
                    {data?.skills?.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className={`${cell} col-span-2`}
                        >
                            <p className="text-[11px] font-black uppercase tracking-[0.15em] text-gray-400 mb-3">⚡ Skills</p>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill: string, i: number) => (
                                    <span
                                        key={i}
                                        className="text-xs font-semibold bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-black hover:text-white transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* LeetCode cell */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-2xl bg-yellow-400 p-5 border border-yellow-500/30 shadow-sm flex flex-col justify-between min-h-[130px]"
                    >
                        <p className="text-base font-black text-gray-900 leading-tight">LeetCode</p>
                        {data?.socials?.leetcode ? (
                            <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 group mt-2">
                                <LeetCodeIcon className="w-8 h-8 flex-shrink-0" />
                                <span className="text-xs font-bold text-gray-800 group-hover:underline">Profile →</span>
                            </a>
                        ) : (
                            <LeetCodeIcon className="w-8 h-8 opacity-25 mt-2" />
                        )}
                    </motion.div>

                    {/* GitHub cell */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`${cell} flex flex-col justify-between min-h-[130px]`}
                    >
                        <p className="text-base font-black text-gray-900 leading-tight">GitHub</p>
                        {data?.socials?.github ? (
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mt-2">
                                <Github className="w-8 h-8 flex-shrink-0" />
                                <span className="text-xs font-bold">Profile →</span>
                            </a>
                        ) : (
                            <Github className="w-8 h-8 text-gray-200 mt-2" />
                        )}
                    </motion.div>
                </div>

                {/* ── Row 3: Education + empty space (for balance) ── */}
                {data?.education?.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className={cell}
                        >
                            <p className="text-[11px] font-black uppercase tracking-[0.15em] text-gray-400 mb-4">🎓 Education</p>
                            <div className="space-y-4">
                                {data.education.map((edu, i: number) => (
                                    <div key={i} className="border-l-2 border-gray-200 pl-3">
                                        <p className="font-black text-gray-900 text-sm">{edu.school}</p>
                                        <p className="text-xs text-gray-400 font-medium mt-0.5">
                                            {edu.degree}{edu.duration ? ` · ${edu.duration}` : ""}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                        {/* Filler accent tile */}
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="rounded-2xl bg-gray-900 text-white p-5 border border-gray-800 flex flex-col justify-end"
                        >
                            <p className="text-white/25 text-xs uppercase tracking-widest font-bold mb-1">Open to</p>
                            <p className="text-2xl font-black leading-tight">Full-time &<br />Internships</p>
                        </motion.div>
                    </div>
                )}

                {/* ── Experience full-width dark card ── */}
                {data?.experience?.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-2xl bg-gray-900 text-white p-6 border border-gray-800 shadow-lg mb-4"
                    >
                        <p className="text-[11px] font-black uppercase tracking-[0.15em] text-gray-500 mb-5">💼 Experience</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {data.experience.map((job, i: number) => (
                                <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/8 hover:border-white/20 transition-colors">
                                    <p className="font-black text-white text-sm mb-0.5">{job.role}</p>
                                    <p className="text-xs text-purple-400 font-semibold mb-0.5">{job.company}</p>
                                    <p className="text-xs text-gray-500 mb-2">{job.duration}</p>
                                    {job.description && (
                                        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{job.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* ── Projects masonry-style ── */}
                {data?.projects?.length > 0 && (
                    <>
                        <p className="text-[11px] font-black uppercase tracking-[0.15em] text-gray-400 mb-3 px-1">🚀 Projects</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {data.projects.map((project, i: number) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
                                    className={`${cell} will-change-transform transition-all ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                                >
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <h3 className="font-black text-gray-900 text-base leading-snug">{project.title}</h3>
                                        <div className="flex gap-1.5 flex-shrink-0">
                                            {project.github && (
                                                <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-900 transition-colors">
                                                    <Github className="w-4 h-4" />
                                                </a>
                                            )}
                                            {project.link && (
                                                <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-900 transition-colors">
                                                    <ExternalLink className="w-4 h-4" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 leading-relaxed mb-3">{project.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.tech?.map((t: string, j: number) => (
                                            <span key={j} className="text-[11px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md font-semibold">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}

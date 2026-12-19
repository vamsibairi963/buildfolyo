"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function PastelCodeTemplate({ data }: { data: PortfolioData }) {
    const cardClass = "rounded-3xl bg-white shadow-sm border border-gray-100 p-6 md:p-8";

    return (
        <div className="min-h-screen bg-[#F8F4FF] text-gray-800 font-sans selection:bg-purple-200">
            {/* Soft nav */}
            <nav className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-purple-100 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-black text-sm">
                        {data?.name?.charAt(0) || "D"}
                    </div>
                    <span className="font-bold text-gray-700">{data?.name?.split(" ")[0] || "Developer"}</span>
                </div>
                <div className="flex items-center gap-2">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-700 transition-colors"><Github className="w-5 h-5" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/70 hover:text-yellow-600 transition-colors"><LeetCodeIcon className="w-5 h-5" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-purple-500 text-white px-4 py-2 rounded-xl font-bold hover:bg-purple-600 transition-colors flex items-center gap-1.5">
                            <Download className="w-3 h-3" /> Resume
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-4 md:px-6 py-10 space-y-6">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                    className={`${cardClass} bg-gradient-to-br from-purple-50 to-pink-50 border-purple-100`}
                >
                    <div className="flex flex-col md:flex-row items-start gap-6">
                        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-3xl font-black flex-shrink-0 shadow-lg shadow-purple-200">
                            {data?.name?.charAt(0) || "D"}
                        </div>
                        <div className="flex-1">
                            <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-1">{data?.name || "Developer"}</h1>
                            <p className="text-lg font-semibold text-purple-500 mb-3">{data?.role || "Software Engineer"}</p>
                            {data?.location && <p className="flex items-center gap-1.5 text-sm text-gray-400 mb-4"><MapPin className="w-3.5 h-3.5" /> {data.location}</p>}
                            {data?.bio && <p className="text-gray-600 leading-relaxed mb-5">{data.bio}</p>}
                            <div className="flex flex-wrap gap-2">
                                {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 text-sm bg-pink-100 text-pink-600 hover:bg-pink-200 px-4 py-2 rounded-xl font-semibold transition-colors"><Mail className="w-3.5 h-3.5" /> Email</a>}
                                {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 px-4 py-2 rounded-xl font-semibold transition-colors"><Github className="w-3.5 h-3.5" /> GitHub</a>}
                                {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm bg-yellow-50 text-yellow-600 hover:bg-yellow-100 px-4 py-2 rounded-xl font-semibold transition-colors"><LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode</a>}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={cardClass}>
                        <h2 className="text-sm font-black uppercase tracking-wider text-purple-400 mb-5">✨ Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill: string, i: number) => {
                                const palettes = ["bg-purple-100 text-purple-700", "bg-pink-100 text-pink-700", "bg-blue-100 text-blue-700", "bg-amber-100 text-amber-700", "bg-teal-100 text-teal-700"];
                                return <span key={i} className={`text-sm px-3 py-1.5 rounded-xl font-semibold ${palettes[i % palettes.length]}`}>{skill}</span>;
                            })}
                        </div>
                    </motion.div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={cardClass}>
                        <h2 className="text-sm font-black uppercase tracking-wider text-purple-400 mb-5">💼 Experience</h2>
                        <div className="space-y-6">
                            {data.experience.map((job, i: number) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex-shrink-0 flex items-center justify-center font-black text-purple-500 text-sm">
                                        {job.company?.charAt(0) || "C"}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-baseline justify-between gap-1 mb-0.5">
                                            <p className="font-bold text-gray-900">{job.role}</p>
                                            <span className="text-xs text-gray-400 font-medium">{job.duration}</span>
                                        </div>
                                        <p className="text-sm font-semibold text-purple-500 mb-1">{job.company}</p>
                                        {job.description && <p className="text-sm text-gray-500 leading-relaxed">{job.description}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Education + Projects grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data?.education?.length > 0 && (
                        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={cardClass}>
                            <h2 className="text-sm font-black uppercase tracking-wider text-pink-400 mb-5">🎓 Education</h2>
                            <div className="space-y-5">
                                {data.education.map((edu, i: number) => (
                                    <div key={i} className="border-l-2 border-pink-200 pl-3">
                                        <p className="font-bold text-gray-900">{edu.school}</p>
                                        <p className="text-sm text-gray-500">{edu.degree}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">{edu.duration}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    <div className="space-y-6">
                        {data?.projects?.slice(0, 2).map((project, i: number) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -3 }}
                                className={`${cardClass} will-change-transform bg-gradient-to-br ${i === 0 ? "from-purple-50 to-blue-50 border-purple-100" : "from-pink-50 to-amber-50 border-pink-100"}`}
                            >
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="font-bold text-gray-900">{project.title}</h3>
                                    <div className="flex gap-1">
                                        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-600"><Github className="w-4 h-4" /></a>}
                                        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-600"><ExternalLink className="w-4 h-4" /></a>}
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed mb-3">{project.desc}</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.tech?.map((t: string, j: number) => (
                                        <span key={j} className="text-xs bg-white border border-gray-200 px-2 py-0.5 rounded-lg text-gray-500 font-medium">{t}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Remaining projects */}
                {data?.projects?.length > 2 && (
                    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {data.projects.slice(2).map((project, i: number) => (
                            <motion.div key={i} whileHover={{ y: -2 }} className={`${cardClass} will-change-transform`}>
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="font-bold text-gray-900 text-sm">{project.title}</h3>
                                    <div className="flex gap-1">
                                        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-600"><Github className="w-3.5 h-3.5" /></a>}
                                        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-600"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-3">{project.desc}</p>
                                <div className="flex flex-wrap gap-1">
                                    {project.tech?.slice(0, 3).map((t: string, j: number) => (
                                        <span key={j} className="text-[10px] bg-purple-50 text-purple-500 px-2 py-0.5 rounded-lg font-medium border border-purple-100">{t}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </main>
        </div>
    );
}

"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, BookOpen, Star } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function TheInternTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white font-sans text-gray-900">
            <div className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-sky-100 px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-sky-500" />
                    <span className="font-black text-sm">{data?.name || "Student"}</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-sky-500 text-white px-4 py-1.5 rounded-full font-bold hover:bg-sky-600 flex items-center gap-1"><Download className="w-3 h-3" /> Resume</a>}
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 py-10">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-8 text-white mb-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-black mx-auto mb-4">{data?.name?.charAt(0) || "I"}</div>
                    <h1 className="text-3xl font-black mb-1">{data?.name || "Intern"}</h1>
                    <p className="text-sky-100 mb-1">{data?.role || "Seeking Internship"}</p>
                    {data?.location && <p className="text-sky-200 text-xs">📍 {data.location}</p>}
                    {data?.bio && <p className="text-sky-100/80 mt-4 text-sm leading-relaxed">{data.bio}</p>}
                    <div className="flex flex-wrap justify-center gap-3 mt-6">
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 bg-white text-sky-600 font-black px-5 py-2 rounded-full text-sm hover:bg-sky-50"><Mail className="w-4 h-4" /> Contact</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 bg-yellow-400 text-gray-900 font-black px-5 py-2 rounded-full text-sm hover:bg-yellow-300"><LeetCodeIcon className="w-4 h-4" /> LeetCode</a>}
                    </div>
                </motion.div>

                {/* Education FIRST (highlighted for interns) */}
                {data?.education?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-8">
                        <div className="flex items-center gap-2 mb-4"><Star className="w-4 h-4 text-sky-500" /><h2 className="font-black uppercase tracking-widest text-xs text-gray-400">Education</h2></div>
                        {data.education.map((e, i: number) => (
                            <div key={i} className="bg-white border-2 border-sky-100 rounded-2xl p-5 mb-3">
                                <p className="font-black text-gray-900">{e.school}</p>
                                <p className="text-sky-600 font-semibold text-sm">{e.degree}</p>
                                <p className="text-gray-400 text-xs mt-0.5">{e.duration}</p>
                            </div>
                        ))}
                    </motion.div>
                )}

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-8">
                        <div className="flex items-center gap-2 mb-4"><Star className="w-4 h-4 text-sky-500" /><h2 className="font-black uppercase tracking-widest text-xs text-gray-400">Skills & Technologies</h2></div>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((s: string, i: number) => <span key={`${s}-${i}`} className="bg-sky-50 border border-sky-200 text-sky-700 font-semibold text-sm px-3 py-1.5 rounded-xl hover:bg-sky-100 transition-colors cursor-default">{s}</span>)}
                        </div>
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-8">
                        <div className="flex items-center gap-2 mb-4"><Star className="w-4 h-4 text-sky-500" /><h2 className="font-black uppercase tracking-widest text-xs text-gray-400">Projects</h2></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.projects.map((p, i: number) => (
                                <div key={i} className="bg-white border-2 border-gray-100 rounded-2xl p-5 hover:border-sky-200 transition-colors group">
                                    <div className="flex justify-between items-start gap-2 mb-2">
                                        <h3 className="font-black text-gray-900">{p.title}</h3>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><Github className="w-4 h-4" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-blue-600"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-3">{p.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-lg font-medium">{t}</span>)}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                        <div className="flex items-center gap-2 mb-4"><Star className="w-4 h-4 text-sky-500" /><h2 className="font-black uppercase tracking-widest text-xs text-gray-400">Experience</h2></div>
                        {data.experience.map((j, i: number) => (
                            <div key={i} className="bg-white border-2 border-gray-100 rounded-2xl p-5 mb-3">
                                <div className="flex justify-between flex-wrap gap-2"><p className="font-black">{j.role}</p><span className="text-xs text-gray-400">{j.duration}</span></div>
                                <p className="text-sky-600 font-semibold text-sm">{j.company}</p>
                                {j.description && <p className="text-gray-500 text-sm mt-2 leading-relaxed">{j.description}</p>}
                            </div>
                        ))}
                    </motion.div>
                )}
            </div>
        </div>
    );
}

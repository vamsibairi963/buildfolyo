"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function FreelanceJuniorTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#FFFDF7] font-sans text-gray-900">
            {/* Sticky availability banner */}
            <div className="bg-green-500 text-white text-center text-xs font-bold py-2 px-4 tracking-widest uppercase">
                🟢 Available for Freelance & Full-time Opportunities
            </div>

            <div className="max-w-4xl mx-auto px-6 py-12">
                {/* Hero with big CTA */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-3xl font-black text-white mx-auto mb-5">
                        {data?.name?.charAt(0) || "H"}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-2">{data?.name || "Developer"}</h1>
                    <p className="text-xl text-gray-400 mb-2">{data?.role || "Freelance Developer"}</p>
                    {data?.location && <p className="text-gray-400 text-sm mb-6">📍 {data.location}</p>}
                    {data?.bio && <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">{data.bio}</p>}

                    {/* Big hire me CTAs */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {data?.email && <motion.a whileHover={{ scale: 1.03 }} href={`mailto:${data.email}`} className="will-change-transform flex items-center gap-2 bg-orange-500 text-white font-black px-8 py-4 rounded-2xl text-lg shadow-xl shadow-orange-200 hover:bg-orange-600 transition-colors"><Mail className="w-5 h-5" /> Hire Me</motion.a>}
                        {(data?.socials?.resume || data?.resumeUrl) && <motion.a whileHover={{ scale: 1.03 }} href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="will-change-transform flex items-center gap-2 border-2 border-gray-900 text-gray-900 font-black px-8 py-4 rounded-2xl text-lg hover:bg-gray-900 hover:text-white transition-colors"><Download className="w-5 h-5" /> My Resume</motion.a>}
                    </div>
                    <div className="flex justify-center gap-4 mt-4">
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 flex items-center gap-1 text-sm"><Github className="w-4 h-4" /> GitHub</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500 hover:text-yellow-600 flex items-center gap-1 text-sm"><LeetCodeIcon className="w-4 h-4" /> LeetCode</a>}
                    </div>
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-14">
                        <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 text-center mb-6">What I Do</h2>
                        <div className="flex flex-wrap justify-center gap-2">
                            {data.skills.map((s: string, i: number) => <span key={`${s}-${i}`} className="bg-white border-2 border-gray-200 text-gray-700 font-bold px-4 py-2 rounded-xl text-sm hover:border-orange-400 hover:text-orange-600 transition-colors cursor-default">{s}</span>)}
                        </div>
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <div className="mb-14">
                        <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 text-center mb-6">Recent Work</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.projects.map((p, i: number) => (
                                <motion.div key={i} whileHover={{ y: -4 }} className="will-change-transform bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-orange-200 hover:shadow-lg transition-all group">
                                    <div className="flex justify-between items-start gap-2 mb-2">
                                        <h3 className="font-black text-gray-900">{p.title}</h3>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><Github className="w-4 h-4" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-3">{p.desc}</p>
                                    <div className="flex flex-wrap gap-2">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-xs bg-orange-50 text-orange-600 font-semibold px-2.5 py-1 rounded-lg">{t}</span>)}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Experience / Education */}
                <div className="grid md:grid-cols-2 gap-8">
                    {data?.experience?.length > 0 && (
                        <div>
                            <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Experience</h2>
                            {data.experience.map((j, i: number) => (
                                <div key={i} className="mb-4 border-l-2 border-orange-200 pl-4">
                                    <p className="font-black text-gray-900">{j.role}</p>
                                    <p className="text-orange-500 text-sm font-semibold">{j.company}</p>
                                    <p className="text-gray-400 text-xs">{j.duration}</p>
                                    {j.description && <p className="text-gray-500 text-sm mt-1">{j.description}</p>}
                                </div>
                            ))}
                        </div>
                    )}
                    {data?.education?.length > 0 && (
                        <div>
                            <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Education</h2>
                            {data.education.map((e, i: number) => (
                                <div key={i} className="mb-4 border-l-2 border-pink-200 pl-4">
                                    <p className="font-black text-gray-900">{e.school}</p>
                                    <p className="text-pink-500 text-sm">{e.degree}</p>
                                    <p className="text-gray-400 text-xs">{e.duration}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin, Briefcase } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function FirstJobTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-900">
            <div className="sticky top-0 z-20 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm">
                <span className="font-black text-gray-900">{data?.name || "Developer"}</span>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 flex items-center gap-1.5"><Download className="w-3 h-3" /> Resume</a>}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-10">
                {/* Card hero */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-6 items-start">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-2xl font-black text-white flex-shrink-0">
                        {data?.name?.charAt(0) || "D"}
                    </div>
                    <div className="flex-1">
                        <h1 className="text-2xl font-black mb-0.5">{data?.name || "Developer"}</h1>
                        <p className="text-blue-600 font-semibold mb-1">{data?.role || "Junior Developer"}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-3">
                            {data?.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {data.location}</span>}
                            {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1 hover:text-blue-600"><Mail className="w-3 h-3" /> {data.email}</a>}
                        </div>
                        {data?.bio && <p className="text-gray-600 leading-relaxed text-sm">{data.bio}</p>}
                    </div>
                    <div className="flex flex-col gap-2 flex-shrink-0">
                        {data?.email && <a href={`mailto:${data.email}`} className="text-xs bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700 flex items-center gap-1.5 justify-center"><Mail className="w-3 h-3" /> Hire Me</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-xs bg-yellow-400 text-gray-900 px-4 py-2 rounded-xl font-bold hover:bg-yellow-300 flex items-center gap-1.5 justify-center"><LeetCodeIcon className="w-3 h-3" /> LeetCode</a>}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left col */}
                    <div className="space-y-5">
                        {data?.skills?.length > 0 && (
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                                <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Skills</h2>
                                <div className="flex flex-wrap gap-1.5">
                                    {data.skills.map((s: string, i: number) => <span key={`${s}-${i}`} className="text-xs bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-lg">{s}</span>)}
                                </div>
                            </motion.div>
                        )}
                        {data?.education?.length > 0 && (
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                                <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Education</h2>
                                {data.education.map((e, i: number) => (
                                    <div key={i} className="mb-3 last:mb-0">
                                        <p className="font-bold text-sm">{e.school}</p>
                                        <p className="text-xs text-gray-500 mt-0.5">{e.degree}</p>
                                        <p className="text-xs text-gray-400">{e.duration}</p>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </div>

                    {/* Right 2 cols */}
                    <div className="md:col-span-2 space-y-5">
                        {data?.experience?.length > 0 && (
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                                <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2"><Briefcase className="w-3.5 h-3.5" />Experience</h2>
                                {data.experience.map((j, i: number) => (
                                    <div key={i} className="py-3 border-b border-gray-100 last:border-0">
                                        <div className="flex justify-between items-baseline flex-wrap gap-2">
                                            <p className="font-bold text-sm">{j.role}</p>
                                            <span className="text-xs text-gray-400">{j.duration}</span>
                                        </div>
                                        <p className="text-blue-600 text-sm font-medium">{j.company}</p>
                                        {j.description && <p className="text-gray-500 text-sm mt-1 leading-relaxed">{j.description}</p>}
                                    </div>
                                ))}
                            </motion.div>
                        )}
                        {data?.projects?.length > 0 && (
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                                <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Projects</h2>
                                <div className="space-y-4">
                                    {data.projects.map((p, i: number) => (
                                        <div key={i} className="group">
                                            <div className="flex justify-between items-start gap-2 mb-1">
                                                <h3 className="font-bold text-sm">{p.title}</h3>
                                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><Github className="w-3.5 h-3.5" /></a>}
                                                    {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                                </div>
                                            </div>
                                            <p className="text-gray-500 text-xs leading-relaxed mb-1.5">{p.desc}</p>
                                            <div className="flex flex-wrap gap-1.5">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-medium">{t}</span>)}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

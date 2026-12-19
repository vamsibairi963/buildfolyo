"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Mail, MapPin, Download } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { Github } from "lucide-react";

export default function CVBuilderTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 print:text-sm">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row">
                    {/* Left sidebar */}
                    <div className="bg-gray-900 text-white md:w-64 flex-shrink-0 p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            {/* Avatar / Initial */}
                            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-black mb-4 mx-auto">
                                {data?.name?.charAt(0) || "C"}
                            </div>
                            <h1 className="text-lg font-black text-center mb-0.5">{data?.name || "Name Surname"}</h1>
                            <p className="text-gray-400 text-xs text-center mb-6">{data?.role || "Position"}</p>

                            {/* Contact */}
                            <div className="mb-6">
                                <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3 border-b border-gray-700 pb-1">Contact</h2>
                                <div className="space-y-2 text-xs text-gray-300">
                                    {data?.email && <div className="flex items-center gap-2"><Mail className="w-3 h-3 text-gray-500 flex-shrink-0" /><a href={`mailto:${data.email}`} className="hover:text-white break-all">{data.email}</a></div>}
                                    {data?.location && <div className="flex items-start gap-2"><MapPin className="w-3 h-3 text-gray-500 flex-shrink-0 mt-0.5" /><span>{data.location}</span></div>}
                                    {data?.socials?.github && <div className="flex items-center gap-2"><Github className="w-3 h-3 text-gray-500 flex-shrink-0" /><a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:text-white break-all">{data.socials.github.replace("https://github.com/", "")}</a></div>}
                                    {data?.socials?.leetcode && <div className="flex items-center gap-2"><LeetCodeIcon className="w-3 h-3 text-yellow-500 flex-shrink-0" /><a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-yellow-400 text-yellow-500">LeetCode Profile</a></div>}
                                </div>
                            </div>

                            {/* Resume download */}
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                                    className="flex items-center justify-center gap-2 w-full text-xs bg-white text-gray-900 font-black py-2.5 rounded hover:bg-gray-100 transition-colors mb-6">
                                    <Download className="w-3 h-3" /> Download CV
                                </a>
                            )}

                            {/* Skills */}
                            {data?.skills?.length > 0 && (
                                <div className="mb-6">
                                    <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3 border-b border-gray-700 pb-1">Skills</h2>
                                    <div className="space-y-2">
                                        {data.skills.map((s: string, i: number) => (
                                            <div key={i}>
                                                <div className="flex justify-between text-xs text-gray-300 mb-1"><span>{s}</span></div>
                                                <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                                                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${Math.max(60, 100 - i * 7)}%` }} viewport={{ once: true }}
                                                        transition={{ duration: 0.6, delay: i * 0.04 }} className="h-full bg-white rounded-full" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Education */}
                            {data?.education?.length > 0 && (
                                <div>
                                    <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3 border-b border-gray-700 pb-1">Education</h2>
                                    {data.education.map((e, i: number) => (
                                        <div key={i} className="mb-3 text-xs">
                                            <p className="font-bold text-white">{e.school}</p>
                                            <p className="text-gray-400">{e.degree}</p>
                                            <p className="text-gray-500 text-[10px]">{e.duration}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    </div>

                    {/* Right main content */}
                    <div className="flex-1 p-8">
                        {/* Bio */}
                        {data?.bio && (
                            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
                                <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-2">
                                    <span className="w-4 h-px bg-gray-900 inline-block" /> Profile
                                </h2>
                                <p className="text-sm text-gray-600 leading-relaxed">{data.bio}</p>
                            </motion.div>
                        )}

                        {/* Experience */}
                        {data?.experience?.length > 0 && (
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-7">
                                <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                    <span className="w-4 h-px bg-gray-900 inline-block" /> Work Experience
                                </h2>
                                {data.experience.map((j, i: number) => (
                                    <div key={i} className="mb-5 relative pl-4 border-l-2 border-gray-200">
                                        <div className="absolute -left-1.5 top-1 w-2.5 h-2.5 rounded-full bg-gray-900" />
                                        <div className="flex justify-between flex-wrap gap-1 mb-0.5">
                                            <p className="font-black text-sm">{j.role}</p>
                                            <span className="text-xs text-gray-400 font-mono">{j.duration}</span>
                                        </div>
                                        <p className="text-xs text-gray-500 font-semibold mb-1">{j.company}{j.location ? ` — ${j.location}` : ""}</p>
                                        {j.description && <p className="text-xs text-gray-600 leading-relaxed">{j.description}</p>}
                                    </div>
                                ))}
                            </motion.div>
                        )}

                        {/* Projects */}
                        {data?.projects?.length > 0 && (
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                                <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                    <span className="w-4 h-px bg-gray-900 inline-block" /> Projects
                                </h2>
                                {data.projects.map((p, i: number) => (
                                    <div key={i} className="mb-4 pb-4 border-b border-gray-100 last:border-0">
                                        <div className="flex justify-between items-baseline flex-wrap gap-1 mb-0.5">
                                            <p className="font-black text-sm">{p.title}</p>
                                            <div className="flex gap-3">
                                                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">Source</a>}
                                                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">Demo</a>}
                                            </div>
                                        </div>
                                        {p.tech?.length > 0 && <p className="text-xs text-gray-400 italic mb-0.5">{p.tech.join(" · ")}</p>}
                                        <p className="text-xs text-gray-600 leading-relaxed">{p.desc}</p>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

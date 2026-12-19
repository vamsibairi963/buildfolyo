"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Terminal, Server, Database } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="grid grid-cols-[160px_1fr] gap-4 py-3 border-b border-slate-800 text-sm hover:bg-slate-800/30 transition-colors">
        <span className="text-slate-500 font-mono uppercase tracking-wider text-xs self-center">{label}</span>
        <span className="text-slate-200 font-mono">{value}</span>
    </div>
);

export default function BackendSlateTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#0A0C10] text-slate-200 font-mono">
            {/* Top bar */}
            <div className="sticky top-0 z-20 bg-[#0D1117] border-b border-slate-800 px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Server className="w-4 h-4 text-slate-500" />
                    <span className="text-slate-400 text-xs uppercase tracking-widest">sys.profile —</span>
                    <span className="text-slate-200 text-sm font-bold">{data?.name || "Backend Engineer"}</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-200 transition-colors"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-600/60 hover:text-yellow-400 transition-colors"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs border border-slate-700 px-3 py-1 hover:bg-slate-800 transition-colors flex items-center gap-1.5"><Download className="w-3 h-3" /> cv.pdf</a>}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-10">
                {/* Identity block */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-10">
                    <div className="flex items-center gap-2 text-slate-600 text-xs mb-4">
                        <Terminal className="w-3 h-3" />
                        <span>$ cat profile.json</span>
                    </div>
                    <div className="border border-slate-800 rounded bg-[#0D1117]">
                        <div className="px-4 py-1 border-b border-slate-800 flex items-center gap-2">
                            <span className="text-slate-600 text-xs">profile.json</span>
                        </div>
                        <div className="p-4">
                            <Row label="name" value={<span className="text-green-400">&quot;{data?.name || "Dev"}&quot;</span>} />
                            <Row label="role" value={<span className="text-blue-400">&quot;{data?.role || "Backend Engineer"}&quot;</span>} />
                            {data?.location && <Row label="location" value={<span className="text-slate-300">&quot;{data.location}&quot;</span>} />}
                            {data?.email && <Row label="email" value={<a href={`mailto:${data.email}`} className="text-cyan-400 hover:underline">{data.email}</a>} />}
                            {data?.bio && <Row label="bio" value={<span className="text-slate-400 text-xs leading-relaxed">{data.bio}</span>} />}
                        </div>
                    </div>
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-10">
                        <div className="flex items-center gap-2 text-slate-600 text-xs mb-4">
                            <Database className="w-3 h-3" />
                            <span>$ cat skills.txt | sort -u</span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                            {data.skills.map((s: string, i: number) => (
                                <div key={i} className="border border-slate-800 bg-slate-900/50 px-3 py-2 text-xs text-slate-300 hover:border-slate-600 hover:text-slate-100 transition-all cursor-default">
                                    <span className="text-slate-600 mr-1">{String(i).padStart(2, "0")}.</span> {s}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-10">
                        <div className="flex items-center gap-2 text-slate-600 text-xs mb-4"><Terminal className="w-3 h-3" /><span>$ history | grep work</span></div>
                        <div className="border border-slate-800 rounded bg-[#0D1117] divide-y divide-slate-800">
                            {data.experience.map((j, i: number) => (
                                <div key={i} className="p-4 hover:bg-slate-800/30 transition-colors">
                                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                                        <span className="text-green-400 font-bold text-sm">{j.role}</span>
                                        <span className="text-slate-600 text-xs font-mono">{j.duration}</span>
                                    </div>
                                    <span className="text-blue-400 text-xs">{j.company}</span>
                                    {j.description && <p className="text-slate-500 text-xs mt-2 leading-relaxed">{j.description}</p>}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-10">
                        <div className="flex items-center gap-2 text-slate-600 text-xs mb-4"><Terminal className="w-3 h-3" /><span>$ cat education.log</span></div>
                        {data.education.map((e, i: number) => (
                            <div key={i} className="border border-slate-800 rounded p-4 mb-2 bg-[#0D1117] hover:border-slate-700 transition-colors">
                                <p className="text-slate-200 font-bold text-sm">{e.school}</p>
                                <p className="text-slate-400 text-xs mt-0.5">{e.degree} <span className="text-slate-600">({e.duration})</span></p>
                            </div>
                        ))}
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                        <div className="flex items-center gap-2 text-slate-600 text-xs mb-4"><Terminal className="w-3 h-3" /><span>$ ls -la ./projects/</span></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {data.projects.map((p, i: number) => (
                                <motion.div key={i} whileHover={{ borderColor: "#475569" }} className="will-change-transform border border-slate-800 rounded p-4 bg-[#0D1117] transition-colors group">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <span className="text-cyan-400 font-bold text-sm">{p.title}/</span>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-200"><Github className="w-3.5 h-3.5" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-200"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-slate-500 text-xs mb-3 leading-relaxed">{p.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] border border-slate-700 px-2 py-0.5 text-slate-400 font-mono">{t}</span>)}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

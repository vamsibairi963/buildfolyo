"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, Zap } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const NeonText = ({ children, color = "text-[#00FFFF]" }: { children: React.ReactNode; color?: string }) => (
    <span className={`${color} font-black`} style={{ textShadow: `0 0 10px currentColor, 0 0 30px currentColor` }}>{children}</span>
);

export default function Web3ScholarTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#050510] text-white font-sans overflow-hidden">
            {/* Animated grid bg */}
            <div className="fixed inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

            {/* Header */}
            <div className="sticky top-0 z-20 bg-[#050510]/90 backdrop-blur-sm border-b border-[#00FFFF]/20 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Zap className="w-4 h-4 text-[#00FFFF]" style={{ filter: "drop-shadow(0 0 6px #00FFFF)" }} />
                    <NeonText>{data?.name || "Web3"}</NeonText>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-[#00FFFF] transition-colors"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-400/60 hover:text-yellow-400 transition-colors"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs border border-[#00FFFF]/40 px-3 py-1.5 text-[#00FFFF] hover:bg-[#00FFFF]/10 transition-colors flex items-center gap-1"><Download className="w-3 h-3" /> Resume</a>}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-12">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 border border-[#00FFFF]/30 bg-[#00FFFF]/5 text-[#00FFFF] text-xs px-4 py-1.5 rounded-full mb-6">
                        <span className="w-2 h-2 rounded-full bg-[#00FFFF] animate-pulse" /> {data?.role || "Web3 Developer"}
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-4" style={{ background: "linear-gradient(135deg, #00FFFF, #BF5FFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        {data?.name || "Blockchain Dev"}
                    </h1>
                    {data?.bio && <p className="text-white/40 max-w-2xl mx-auto leading-relaxed">{data.bio}</p>}
                    <div className="flex flex-wrap justify-center gap-3 mt-8">
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-2 border border-white/10 px-5 py-2.5 rounded-full text-sm hover:border-[#00FFFF]/40 hover:text-[#00FFFF] transition-all"><Mail className="w-4 h-4" /> Contact</a>}
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-white/10 px-5 py-2.5 rounded-full text-sm hover:border-[#00FFFF]/40 hover:text-[#00FFFF] transition-all"><Github className="w-4 h-4" /> GitHub</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-yellow-400/20 bg-yellow-400/5 px-5 py-2.5 rounded-full text-sm text-yellow-300 hover:border-yellow-400/40 transition-all"><LeetCodeIcon className="w-4 h-4" /> LeetCode</a>}
                    </div>
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#00FFFF]/40 text-center mb-6">Stack</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {data.skills.map((s: string, i: number) => (
                                <motion.span key={i} whileHover={{ borderColor: "#00FFFF", color: "#00FFFF" }}
                                    className="will-change-transform text-sm border border-white/10 px-4 py-1.5 rounded-full text-white/50 transition-all cursor-default">
                                    {s}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Education + Experience side by side */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {data?.education?.length > 0 && (
                        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#BF5FFF]/60 mb-4">Education</p>
                            {data.education.map((e, i: number) => (
                                <div key={i} className="border border-[#BF5FFF]/20 rounded-xl p-4 mb-3 hover:border-[#BF5FFF]/40 transition-colors">
                                    <p className="font-black text-[#BF5FFF]">{e.school}</p>
                                    <p className="text-white/40 text-xs mt-0.5">{e.degree} · {e.duration}</p>
                                </div>
                            ))}
                        </motion.div>
                    )}
                    {data?.experience?.length > 0 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#00FFFF]/60 mb-4">Experience</p>
                            {data.experience.map((j, i: number) => (
                                <div key={i} className="border border-[#00FFFF]/20 rounded-xl p-4 mb-3 hover:border-[#00FFFF]/40 transition-colors">
                                    <div className="flex justify-between"><p className="font-black text-[#00FFFF]">{j.role}</p><span className="text-white/25 text-xs">{j.duration}</span></div>
                                    <p className="text-white/50 text-xs mt-0.5">{j.company}</p>
                                    {j.description && <p className="text-white/30 text-xs mt-2 leading-relaxed">{j.description}</p>}
                                </div>
                            ))}
                        </motion.div>
                    )}
                </div>

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/30 text-center mb-6">Projects</p>
                        <div className="grid md:grid-cols-2 gap-4">
                            {data.projects.map((p, i: number) => (
                                <motion.div key={i} whileHover={{ y: -4, borderColor: "rgba(0,255,255,0.4)" }}
                                    className="will-change-transform border border-white/10 rounded-2xl p-5 hover:bg-[#00FFFF]/5 transition-all group">
                                    <div className="flex justify-between items-start gap-2 mb-2">
                                        <h3 className="font-black text-white">{p.title}</h3>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-white/30 hover:text-[#00FFFF]"><Github className="w-4 h-4" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-white/30 hover:text-[#00FFFF]"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-white/35 text-xs leading-relaxed mb-3">{p.desc}</p>
                                    <div className="flex flex-wrap gap-2">{p.tech?.map((t: string, j: number) => <span key={t || j} className="text-[10px] border border-[#00FFFF]/20 text-[#00FFFF]/50 px-2 py-0.5 rounded-full">{t}</span>)}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

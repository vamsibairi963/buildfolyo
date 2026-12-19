"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, Cloud, Cpu, Activity, CheckCircle } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const Metric = ({ label, value, sub, color = "text-blue-400" }: { label: string; value: string | number; sub: string; color?: string }) => (
    <div className="bg-[#1B2230] border border-[#2D3748] rounded-lg p-4 hover:border-blue-500/30 transition-colors">
        <p className="text-[#8892A4] text-xs uppercase tracking-wider mb-1">{label}</p>
        <p className={`text-2xl font-black ${color}`}>{value}</p>
        {sub && <p className="text-[#8892A4] text-xs mt-1">{sub}</p>}
    </div>
);

export default function CloudNativeTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#111827] text-white font-sans">
            {/* AWS-style top nav */}
            <div className="sticky top-0 z-20 bg-[#161D2C] border-b border-[#2D3748] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Cloud className="w-5 h-5 text-[#FF9900]" />
                    <span className="text-[#FF9900] font-black text-sm">☁ Cloud Console</span>
                    <span className="text-[#8892A4] text-xs ml-2">/ {data?.name?.replace(/ /g, "_") || "profile"} / overview</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#8892A4] hover:text-white"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/60 hover:text-yellow-400"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-[#FF9900] text-black px-3 py-1.5 rounded font-bold hover:bg-[#FF9900]/80 flex items-center gap-1"><Download className="w-3 h-3" />Resume</a>}
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-8">
                {/* Identity panel */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-[#1B2230] border border-[#2D3748] rounded-xl p-6 mb-6 flex flex-col md:flex-row items-start gap-6">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-green-400 text-xs font-bold uppercase">Status: Active</span>
                        </div>
                        <h1 className="text-3xl font-black mb-1">{data?.name || "Cloud Engineer"}</h1>
                        <p className="text-[#FF9900] font-semibold">{data?.role || "Cloud Native Engineer"}</p>
                        {data?.location && <p className="text-[#8892A4] text-sm mt-1">📍 {data.location}</p>}
                        {data?.bio && <p className="text-[#8892A4] leading-relaxed mt-3 text-sm max-w-2xl">{data.bio}</p>}
                    </div>
                    <div className="flex flex-col gap-2 min-w-[160px]">
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-2 text-xs border border-[#2D3748] px-4 py-2 rounded hover:bg-[#2D3748] transition-colors"><Mail className="w-3.5 h-3.5 text-[#FF9900]" />{data.email.split("@")[0]}</a>}
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs border border-[#2D3748] px-4 py-2 rounded hover:bg-[#2D3748] transition-colors"><Github className="w-3.5 h-3.5" /> GitHub</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs border border-yellow-500/30 px-4 py-2 rounded hover:bg-yellow-500/10 text-yellow-400 transition-colors"><LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode</a>}
                    </div>
                </motion.div>

                {/* Metric tiles */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <Metric label="Years Exp" value={data?.experience?.length ? `${data.experience.length}+` : "—"} sub="Positions" color="text-[#FF9900]" />
                    <Metric label="Tech Stack" value={data?.skills?.length || 0} sub="Technologies" color="text-blue-400" />
                    <Metric label="Projects" value={data?.projects?.length || 0} sub="Deployed" color="text-green-400" />
                    <Metric label="Education" value={data?.education?.length || 0} sub="Institutions" color="text-purple-400" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Skills panel */}
                    {data?.skills?.length > 0 && (
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="bg-[#1B2230] border border-[#2D3748] rounded-xl p-5">
                            <div className="flex items-center gap-2 mb-4"><Cpu className="w-4 h-4 text-[#FF9900]" /><span className="text-sm font-bold text-[#8892A4] uppercase tracking-wider">Tech Stack</span></div>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((s: string, i: number) => (
                                    <span key={i} className="text-xs border border-blue-500/20 bg-blue-500/10 text-blue-300 px-2.5 py-1 rounded font-mono">{s}</span>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Education panel */}
                    {data?.education?.length > 0 && (
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="bg-[#1B2230] border border-[#2D3748] rounded-xl p-5">
                            <div className="flex items-center gap-2 mb-4"><Activity className="w-4 h-4 text-[#FF9900]" /><span className="text-sm font-bold text-[#8892A4] uppercase tracking-wider">Education</span></div>
                            {data.education.map((e, i: number) => (
                                <div key={i} className="flex justify-between items-start py-2 border-b border-[#2D3748] last:border-0">
                                    <div><p className="font-bold text-sm">{e.school}</p><p className="text-[#8892A4] text-xs">{e.degree}</p></div>
                                    <span className="text-[#8892A4] text-xs font-mono">{e.duration}</span>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </div>

                {/* Experience timeline */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="bg-[#1B2230] border border-[#2D3748] rounded-xl p-6 mb-6">
                        <h2 className="text-sm font-bold text-[#8892A4] uppercase tracking-wider mb-5">Deployment History</h2>
                        <div className="space-y-4">
                            {data.experience.map((j, i: number) => (
                                <div key={i} className="flex gap-4 items-start border-b border-[#2D3748] pb-4 last:border-0">
                                    <div className="w-2 h-2 rounded-full bg-green-400 mt-1.5 flex-shrink-0 ring-4 ring-green-400/10" />
                                    <div className="flex-1">
                                        <div className="flex flex-wrap justify-between gap-2"><p className="font-bold">{j.role}</p><span className="text-[#8892A4] text-xs font-mono">{j.duration}</span></div>
                                        <p className="text-[#FF9900]/80 text-sm">{j.company}</p>
                                        {j.description && <p className="text-[#8892A4] text-xs mt-1 leading-relaxed">{j.description}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {data.projects.map((p, i: number) => (
                            <motion.div key={i} whileHover={{ y: -2 }} className="will-change-transform bg-[#1B2230] border border-[#2D3748] rounded-xl p-5 hover:border-[#FF9900]/30 transition-all group">
                                <div className="flex justify-between items-start gap-2 mb-2">
                                    <h3 className="font-bold text-sm">{p.title}</h3>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-[#8892A4] hover:text-white"><Github className="w-4 h-4" /></a>}
                                        {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-[#8892A4] hover:text-white"><ExternalLink className="w-4 h-4" /></a>}
                                    </div>
                                </div>
                                <p className="text-[#8892A4] text-xs leading-relaxed mb-3">{p.desc}</p>
                                <div className="flex flex-wrap gap-1.5">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] bg-[#FF9900]/10 border border-[#FF9900]/20 text-[#FF9900] px-2 py-0.5 rounded font-mono">{t}</span>)}</div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

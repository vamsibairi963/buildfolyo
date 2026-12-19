"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, Cpu, HardDrive, Zap, MemoryStick } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const GaugeBar = ({ label, value, max, color = "bg-green-400" }: { label: string; value: number; max: number; color?: string }) => {
    const pct = Math.min((value / max) * 100, 100);
    return (
        <div className="mb-3">
            <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-400 font-mono">{label}</span>
                <span className="text-xs text-gray-300 font-mono font-bold">{pct.toFixed(0)}%</span>
            </div>
            <div className="h-3 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full ${color} rounded-full`} />
            </div>
        </div>
    );
};

export default function SystemAdminTemplate({ data }: { data: PortfolioData }) {
    const skills = data?.skills || [];
    const maxSkills = Math.max(skills.length, 1);

    return (
        <div className="min-h-screen bg-[#0F1117] text-white font-mono">
            {/* Top bar */}
            <div className="sticky top-0 z-20 bg-[#1A1D25] border-b border-[#2D3244] px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Cpu className="w-4 h-4 text-green-400" />
                    <span className="text-xs text-gray-400">sysmon — </span>
                    <span className="text-xs text-white font-bold">{data?.name?.replace(/ /g, "_")?.toLowerCase() || "admin"}@server:~$</span>
                    <span className="animate-pulse text-green-400 text-xs">|</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/60 hover:text-yellow-400"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs border border-green-400/30 text-green-400 px-3 py-1 hover:bg-green-400/10 flex items-center gap-1"><Download className="w-3 h-3" /> cv.txt</a>}
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Identity panel */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="md:col-span-2 border border-[#2D3244] bg-[#1A1D25] rounded p-5">
                        <p className="text-green-400 text-xs mb-1">uid=1000({data?.name?.split(" ")[0]?.toLowerCase() || "user"})</p>
                        <h1 className="text-2xl font-black text-white mb-0.5">{data?.name || "SysAdmin"}</h1>
                        <p className="text-blue-400 text-sm">{data?.role || "System Administrator"}</p>
                        {data?.location && <p className="text-gray-500 text-xs mt-1">hostname: {data.location.replace(/ /g, "-").toLowerCase()}</p>}
                        {data?.bio && <p className="text-gray-400 text-xs mt-3 leading-relaxed bg-black/30 p-2 rounded"># {data.bio}</p>}
                        <div className="flex flex-wrap gap-2 mt-3">
                            {data?.email && <a href={`mailto:${data.email}`} className="text-xs text-green-400/70 hover:text-green-400 border border-green-400/20 px-2 py-1 hover:border-green-400/50 transition-colors"><Mail className="inline w-3 h-3 mr-1" />{data.email}</a>}
                        </div>
                    </div>
                    {/* System info */}
                    <div className="border border-[#2D3244] bg-[#1A1D25] rounded p-5">
                        <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">System Info</p>
                        <div className="space-y-1.5 text-xs">
                            <div className="flex items-center gap-2"><Cpu className="w-3 h-3 text-blue-400" /><span className="text-gray-400">ROLES:</span><span className="text-white">{data?.experience?.length || 0}</span></div>
                            <div className="flex items-center gap-2"><MemoryStick className="w-3 h-3 text-purple-400" /><span className="text-gray-400">SKILLS:</span><span className="text-white">{skills.length}</span></div>
                            <div className="flex items-center gap-2"><HardDrive className="w-3 h-3 text-yellow-400" /><span className="text-gray-400">PROJECTS:</span><span className="text-white">{data?.projects?.length || 0}</span></div>
                            <div className="flex items-center gap-2"><Zap className="w-3 h-3 text-green-400" /><span className="text-gray-400">STATUS:</span><span className="text-green-400">ONLINE</span></div>
                        </div>
                    </div>
                </motion.div>

                {/* Skill gauges */}
                {skills.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="border border-[#2D3244] bg-[#1A1D25] rounded p-5 mb-6">
                        <div className="flex items-center gap-2 mb-4"><Cpu className="w-3.5 h-3.5 text-green-400" /><span className="text-xs text-gray-400 uppercase tracking-wider">Resource Monitor (Skills)</span></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                            {skills.map((s: string, i: number) => (
                                <GaugeBar key={i} label={s} value={maxSkills - i} max={maxSkills}
                                    color={i % 4 === 0 ? "bg-green-400" : i % 4 === 1 ? "bg-blue-400" : i % 4 === 2 ? "bg-purple-400" : "bg-yellow-400"} />
                            ))}
                        </div>
                    </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Experience */}
                    {data?.experience?.length > 0 && (
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="border border-[#2D3244] bg-[#1A1D25] rounded p-5">
                            <p className="text-xs text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2"><HardDrive className="w-3.5 h-3.5 text-yellow-400" /> Process List (Experience)</p>
                            {data.experience.map((j, i: number) => (
                                <div key={i} className="py-2.5 border-b border-[#2D3244] last:border-0">
                                    <div className="flex justify-between text-xs mb-0.5"><span className="text-white font-bold">{j.role}</span><span className="text-gray-600 font-mono">{j.duration}</span></div>
                                    <p className="text-green-400/70 text-xs">{j.company}</p>
                                    {j.description && <p className="text-gray-600 text-xs mt-1 leading-relaxed">{j.description}</p>}
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {/* Education */}
                    {data?.education?.length > 0 && (
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="border border-[#2D3244] bg-[#1A1D25] rounded p-5">
                            <p className="text-xs text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2"><MemoryStick className="w-3.5 h-3.5 text-purple-400" /> Boot Log (Education)</p>
                            {data.education.map((e, i: number) => (
                                <div key={i} className="py-2.5 border-b border-[#2D3244] last:border-0">
                                    <p className="text-purple-400 font-bold text-xs">[OK] {e.school}</p>
                                    <p className="text-gray-500 text-xs pl-5">{e.degree} · {e.duration}</p>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </div>

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Zap className="w-3.5 h-3.5 text-blue-400" /> Active Daemons (Projects)</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {data.projects.map((p, i: number) => (
                                <motion.div key={i} whileHover={{ borderColor: "#3D4464" }} className="will-change-transform border border-[#2D3244] bg-[#1A1D25] rounded p-4 group transition-colors">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                                            <span className="font-bold text-sm text-white">{p.title}</span>
                                        </div>
                                        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-white"><Github className="w-3.5 h-3.5" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-white"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-gray-500 text-xs leading-relaxed mb-2">{p.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] border border-[#2D3244] text-gray-400 px-1.5 py-0.5">{t}</span>)}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

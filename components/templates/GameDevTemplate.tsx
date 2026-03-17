"use client";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, Gamepad2 } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const PixelBadge = ({ text }: { text: string }) => (
    <span className="inline-block text-[10px] font-bold px-2 py-0.5 border-2 border-[#00FF41] text-[#00FF41] bg-black tracking-wider" style={{ fontFamily: "'Courier New', monospace", imageRendering: "pixelated" }}>
        {text}
    </span>
);

export default function GameDevTemplate({ data }: { data: any }) {
    return (
        <div className="min-h-screen bg-[#0A0E14] text-white" style={{ fontFamily: "'Courier New', monospace" }}>
            {/* Pixel-style scanline overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-10" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.3) 2px, rgba(0,255,65,0.3) 4px)" }} />

            {/* Header */}
            <div className="sticky top-0 z-20 bg-black border-b-2 border-[#00FF41] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Gamepad2 className="w-5 h-5 text-[#00FF41]" />
                    <span className="text-[#00FF41] font-black text-sm tracking-widest uppercase">PLAYER_1</span>
                    <span className="text-white/50 text-xs">&gt; {data?.name || "GameDev"}</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer"><PixelBadge text="GH" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer"><PixelBadge text="LC" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer"><PixelBadge text="[RESUME]" /></a>}
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Hero */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-2 border-[#00FF41] p-6 mb-6 bg-black relative">
                    <div className="absolute -top-3 left-4 bg-[#0A0E14] px-2 text-[#00FF41] text-xs">CHARACTER SELECT</div>
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                            <p className="text-[#00FF41] text-xs mb-2 tracking-widest">CLASS: {data?.role || "Game Developer"}</p>
                            <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">{data?.name || "Developer"}</h1>
                            {data?.location && <p className="text-[#00FF41]/60 text-xs mb-3">📍 {data.location}</p>}
                            {data?.bio && <p className="text-white/50 text-sm leading-relaxed">{data.bio}</p>}
                        </div>
                        <div className="flex flex-col gap-2 min-w-[160px]">
                            <div className="border border-[#00FF41]/30 p-3 text-xs space-y-1">
                                <p className="text-[#00FF41]/60">STATS</p>
                                <p>EXP: {data?.experience?.length || 0} roles</p>
                                <p>PROJECTS: {data?.projects?.length || 0} shipped</p>
                                <p>SKILLS: {data?.skills?.length || 0} unlocked</p>
                            </div>
                            {data?.email && <a href={`mailto:${data.email}`} className="text-center text-xs border border-[#00FF41]/30 py-2 hover:bg-[#00FF41]/10 transition-colors text-[#00FF41]">[ CONTACT ]</a>}
                        </div>
                    </div>
                </motion.div>

                {/* Skills as skill tree */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="border-2 border-[#00FF41]/30 p-5 mb-6 relative">
                        <div className="absolute -top-3 left-4 bg-[#0A0E14] px-2 text-[#00FF41]/60 text-xs">SKILL TREE</div>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((s: string, i: number) => (
                                <motion.span key={i} whileHover={{ backgroundColor: "#00FF41", color: "#000" }}
                                    className="will-change-transform text-xs border border-[#00FF41]/40 px-3 py-1.5 text-[#00FF41]/80 transition-colors cursor-default tracking-wider">
                                    [{s}]
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Projects as game cards */}
                {data?.projects?.length > 0 && (
                    <div className="mb-6">
                        <div className="text-[#00FF41]/60 text-xs mb-4 tracking-widest">── PORTFOLIO ─────────────────</div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.projects.map((p: any, i: number) => (
                                <motion.div key={i} whileHover={{ borderColor: "#00FF41" }} className="will-change-transform border-2 border-[#00FF41]/20 p-5 hover:bg-[#00FF41]/5 transition-all group">
                                    <div className="flex items-start justify-between mb-2">
                                        <h3 className="font-black text-[#00FF41] tracking-wider">{p.title}</h3>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-[#00FF41]/60 hover:text-[#00FF41]"><Github className="w-4 h-4" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-[#00FF41]/60 hover:text-[#00FF41]"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-white/40 text-xs leading-relaxed mb-3">{p.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] text-[#00FF41]/50 border border-[#00FF41]/20 px-1.5 py-0.5">{t}</span>)}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <div className="mb-6">
                        <div className="text-[#00FF41]/60 text-xs mb-4 tracking-widest">── QUEST LOG ─────────────────</div>
                        {data.experience.map((j: any, i: number) => (
                            <div key={i} className="border border-[#00FF41]/20 p-4 mb-3 hover:border-[#00FF41]/50 transition-colors">
                                <div className="flex flex-wrap justify-between gap-2">
                                    <p className="font-black text-white tracking-wide">{j.role}</p>
                                    <span className="text-[#00FF41]/50 text-xs">{j.duration}</span>
                                </div>
                                <p className="text-[#00FF41]/70 text-sm">{j.company}</p>
                                {j.description && <p className="text-white/35 text-xs mt-2 leading-relaxed">{j.description}</p>}
                            </div>
                        ))}
                    </div>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <div>
                        <div className="text-[#00FF41]/60 text-xs mb-4 tracking-widest">── BACKSTORY ─────────────────</div>
                        {data.education.map((e: any, i: number) => (
                            <div key={i} className="border border-[#00FF41]/20 p-4 mb-3">
                                <p className="font-black text-[#00FF41]">{e.school}</p>
                                <p className="text-white/40 text-xs mt-0.5">{e.degree} · {e.duration}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

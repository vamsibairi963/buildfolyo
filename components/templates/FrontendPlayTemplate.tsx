"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink, Download, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { useState, useRef } from "react";

const COLORS = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#C77DFF", "#FF9F43", "#00D2FF", "#FF6EC7"];

const TiltCard = ({ children, className }: { children: React.ReactNode; className: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const reset = () => { x.set(0); y.set(0); };

    return (
        <motion.div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={reset}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
            className={`will-change-transform ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default function FrontendPlayTemplate({ data }: { data: PortfolioData }) {
    const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-[#F0F4FF] font-sans overflow-x-hidden">
            {/* Bouncy header */}
            <motion.nav initial={{ y: -60 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-5 py-3 flex items-center justify-between shadow-sm">
                <motion.span whileHover={{ scale: 1.05 }} className="font-black text-lg bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">{data?.name || "Frontend"}</motion.span>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <motion.a whileHover={{ scale: 1.1, rotate: 5 }} href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-5 h-5" /></motion.a>}
                    {data?.socials?.leetcode && <motion.a whileHover={{ scale: 1.1, rotate: -5 }} href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500"><LeetCodeIcon className="w-5 h-5" /></motion.a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <motion.a whileHover={{ scale: 1.05 }} href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-gradient-to-r from-violet-600 to-blue-500 text-white px-4 py-2 rounded-full font-bold shadow-md hover:shadow-violet-200 flex items-center gap-1"><Download className="w-3 h-3" /> Resume</motion.a>}
                </div>
            </motion.nav>

            <div className="max-w-5xl mx-auto px-4 py-10">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 100 }} className="text-center mb-16">
                    <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        className="inline-flex w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500 to-blue-500 items-center justify-center text-5xl font-black text-white shadow-xl mb-6">
                        {data?.name?.charAt(0) || "D"}
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-2 bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">{data?.name || "Developer"}</h1>
                    <p className="text-xl text-gray-400 font-medium mb-4">{data?.role || "Frontend Engineer"}</p>
                    {data?.bio && <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">{data.bio}</p>}
                    <div className="flex flex-wrap justify-center gap-3 mt-8">
                        {data?.email && <motion.a whileHover={{ scale: 1.05, y: -2 }} href={`mailto:${data.email}`} className="will-change-transform flex items-center gap-2 bg-white text-gray-700 px-5 py-2.5 rounded-full shadow-md hover:shadow-lg text-sm font-bold border border-gray-100"><Mail className="w-4 h-4 text-violet-500" /> Email</motion.a>}
                        {data?.socials?.leetcode && <motion.a whileHover={{ scale: 1.05, y: -2 }} href={data.socials.leetcode} target="_blank" rel="noreferrer" className="will-change-transform flex items-center gap-2 bg-yellow-400 text-gray-900 px-5 py-2.5 rounded-full shadow-md hover:shadow-yellow-200 text-sm font-black"><LeetCodeIcon className="w-4 h-4" /> LeetCode</motion.a>}
                    </div>
                </motion.div>

                {/* Skills as interactive bubbles */}
                {data?.skills?.length > 0 && (
                    <div className="mb-14">
                        <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Skills</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {data.skills.map((s: string, i: number) => (
                                <motion.span key={i}
                                    onHoverStart={() => setHoveredSkill(i)} onHoverEnd={() => setHoveredSkill(null)}
                                    animate={{ scale: hoveredSkill === i ? 1.15 : 1, backgroundColor: hoveredSkill === i ? COLORS[i % COLORS.length] : "#FFFFFF", color: hoveredSkill === i ? "#FFFFFF" : "#374151" }}
                                    className="will-change-transform text-sm font-bold px-4 py-2 rounded-full shadow-sm border border-gray-100 cursor-default"
                                    style={{ boxShadow: hoveredSkill === i ? `0 8px 24px ${COLORS[i % COLORS.length]}60` : undefined }}
                                >
                                    {s}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Projects as 3D tilt cards */}
                {data?.projects?.length > 0 && (
                    <div className="mb-14">
                        <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Projects</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {data.projects.map((p, i: number) => (
                                <TiltCard key={i} className="bg-white rounded-2xl p-5 shadow-md hover:shadow-2xl transition-shadow border border-gray-100 group">
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg flex-shrink-0"
                                            style={{ background: `linear-gradient(135deg, ${COLORS[i % COLORS.length]}, ${COLORS[(i + 1) % COLORS.length]})` }}>
                                            {p.title?.charAt(0)}
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><Github className="w-4 h-4" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <h3 className="font-black text-gray-900 mb-1">{p.title}</h3>
                                    <p className="text-gray-500 text-xs leading-relaxed mb-3">{p.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${COLORS[(i + j) % COLORS.length]}20`, color: COLORS[(i + j) % COLORS.length] }}>{t}</span>)}
                                    </div>
                                </TiltCard>
                            ))}
                        </div>
                    </div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <div className="mb-14">
                        <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Experience</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.experience.map((j, i: number) => (
                                <motion.div key={i} whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.1)" }}
                                    className="will-change-transform bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                                    <div className="flex justify-between items-baseline gap-2 mb-1">
                                        <p className="font-black text-gray-900">{j.role}</p>
                                        <span className="text-xs text-gray-400">{j.duration}</span>
                                    </div>
                                    <p className="text-sm font-bold mb-2" style={{ color: COLORS[i % COLORS.length] }}>{j.company}</p>
                                    {j.description && <p className="text-xs text-gray-500 leading-relaxed">{j.description}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <div>
                        <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Education</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.education.map((e, i: number) => (
                                <motion.div key={i} whileHover={{ y: -2 }} className="will-change-transform bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                                    <p className="font-black text-gray-900">{e.school}</p>
                                    <p className="text-sm text-gray-400 mt-0.5">{e.degree} · {e.duration}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

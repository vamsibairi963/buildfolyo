"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion, useInView, useDragControls } from "framer-motion";
import { useRef, useState } from "react";
import { Download, Mail, Github, ExternalLink, MapPin, Linkedin, Twitter, GripHorizontal } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
            {children}
        </motion.div>
    );
}

// Horizontal drag-to-scroll gallery
function DragGallery({ projects }: { projects: PortfolioData["projects"] }) {
    const [isDragging, setIsDragging] = useState(false);
    const dragControls = useDragControls();

    return (
        <div className="relative">
            {/* Drag hint */}
            <div className="flex items-center gap-2 text-black/30 text-xs font-bold uppercase tracking-widest mb-6">
                <GripHorizontal className="w-4 h-4" />
                Drag to explore
            </div>
            {/* Overflow container */}
            <div className="overflow-hidden cursor-grab active:cursor-grabbing select-none">
                <motion.div
                    drag="x"
                    dragControls={dragControls}
                    dragConstraints={{ right: 0, left: -((projects.length - 1) * 420) }}
                    dragElastic={0.08}
                    dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
                    onDragStart={() => setIsDragging(true)}
                    onDragEnd={() => setIsDragging(false)}
                    className="flex gap-6 will-change-transform"
                    style={{ width: `${projects.length * 400 + (projects.length - 1) * 24}px` }}>
                    {projects.map((p, i: number) => (
                        <div key={i}
                            className="w-[380px] flex-shrink-0 border border-black/15 bg-[#FAFAF8] p-8 rounded-none group"
                            style={{ pointerEvents: isDragging ? "none" : "auto" }}>
                            {/* Issue number (magazine style) */}
                            <p className="font-black text-black/10 text-5xl mb-4 tabular-nums leading-none">
                                {String(i + 1).padStart(2, "0")}
                            </p>
                            <h3 className="font-black text-2xl text-black leading-tight mb-3 group-hover:italic transition-all"
                                style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}>
                                {p.title}
                            </h3>
                            <p className="text-black/55 text-sm leading-relaxed mb-6 font-light">{p.desc}</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {p.tech?.map((t: string, j: number) => (
                                    <span key={j} className="text-[10px] font-black uppercase tracking-widest border border-black/20 px-3 py-1.5 text-black/50">{t}</span>
                                ))}
                            </div>
                            <div className="flex gap-3 border-t border-black/10 pt-5">
                                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-black/30 hover:text-black transition-colors flex items-center gap-1.5 text-xs font-bold"><Github className="w-3.5 h-3.5" /> Code</a>}
                                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-black/30 hover:text-black transition-colors flex items-center gap-1.5 text-xs font-bold"><ExternalLink className="w-3.5 h-3.5" /> Live</a>}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
            {/* Progress track */}
            <div className="h-[1px] bg-black/10 mt-8 relative overflow-hidden">
                <motion.div className="absolute left-0 top-0 h-full bg-black"
                    style={{ width: `${(1 / Math.max(projects.length, 1)) * 100}%` }} />
            </div>
        </div>
    );
}

export default function BrutalEleganceTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="bg-[#F5F4EF] text-black font-sans overflow-x-hidden" style={{ fontFamily: '"Inter", sans-serif' }}>

            {/* ── HERO ── */}
            <section className="min-h-screen flex flex-col justify-between px-8 md:px-16 py-16 max-w-7xl mx-auto">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-[0.4em] text-black/30">{data?.role || "Developer"}</span>
                    <div className="flex items-center gap-5">
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                                className="text-xs font-black uppercase tracking-widest text-black/50 hover:text-black transition-colors flex items-center gap-1.5">
                                <Download className="w-3.5 h-3.5" /> Resume
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                                className="text-xs font-black uppercase tracking-widest bg-yellow-400 text-black px-3 py-1.5 hover:bg-yellow-300 transition-colors flex items-center gap-1.5">
                                <LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode
                            </a>
                        )}
                    </div>
                </div>

                <div className="py-16">
                    {/* Massive serif name */}
                    <div className="overflow-hidden mb-4">
                        <motion.h1
                            initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="font-black leading-none tracking-tighter text-black"
                            style={{ fontFamily: '"Georgia", "Times New Roman", serif', fontSize: "clamp(4rem, 12vw, 11rem)" }}>
                            {data?.name || "Editorial"}
                        </motion.h1>
                    </div>
                    {/* Italic subtitle */}
                    <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
                        className="text-black/40 text-xl md:text-3xl font-light tracking-tight leading-snug max-w-2xl"
                        style={{ fontFamily: '"Georgia", "Times New Roman", serif', fontStyle: "italic" }}>
                        {data?.bio || "Building beautiful things."}
                    </motion.p>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-black/10 pt-8">
                    <div className="flex flex-wrap gap-4">
                        {data?.email && (
                            <a href={`mailto:${data.email}`} className="flex items-center gap-2 text-sm font-bold border border-black/20 px-5 py-2.5 hover:bg-black hover:text-[#F5F4EF] transition-all">
                                <Mail className="w-4 h-4" /> Contact
                            </a>
                        )}
                        {data?.socials?.github && (
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold border border-black/20 px-5 py-2.5 hover:bg-black hover:text-[#F5F4EF] transition-all">
                                <Github className="w-4 h-4" /> GitHub
                            </a>
                        )}
                    </div>
                    {data?.location && <span className="text-black/30 text-sm flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{data.location}</span>}
                </div>
            </section>

            {/* ── SKILLS — editorial tag cloud ── */}
            {data?.skills?.length > 0 && (
                <section className="py-20 px-8 md:px-16 max-w-7xl mx-auto border-t border-black/8">
                    <Reveal>
                        <p className="text-[10px] font-black uppercase tracking-[0.45em] text-black/30 mb-12">Stack</p>
                    </Reveal>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((s: string, i: number) => (
                            <Reveal key={i} delay={i * 0.025}>
                                <motion.span
                                    whileHover={{ backgroundColor: "#000", color: "#F5F4EF", scale: 1.04 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                    className="will-change-transform inline-block font-black text-base md:text-lg border border-black/20 px-4 py-2 cursor-default transition-colors"
                                    style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}>
                                    {s}
                                </motion.span>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── EXPERIENCE — editorial numbered list ── */}
            {data?.experience?.length > 0 && (
                <section className="py-20 px-8 md:px-16 max-w-7xl mx-auto border-t border-black/8">
                    <Reveal>
                        <p className="text-[10px] font-black uppercase tracking-[0.45em] text-black/30 mb-16">Experience</p>
                    </Reveal>
                    {data.experience.map((j, i: number) => (
                        <Reveal key={i} delay={i * 0.08}>
                            <div className="flex gap-8 py-10 border-b border-black/8 group">
                                <span className="text-4xl font-black text-black/8 tabular-nums w-12 flex-shrink-0"
                                    style={{ fontFamily: '"Georgia", serif' }}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <div className="flex-1">
                                    <div className="flex flex-wrap justify-between items-baseline gap-3 mb-1">
                                        <h3 className="text-xl font-black text-black group-hover:italic transition-all"
                                            style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}>{j.role}</h3>
                                        <span className="text-black/30 text-sm font-mono">{j.duration}</span>
                                    </div>
                                    <p className="text-black/50 font-bold text-sm mb-2">{j.company}</p>
                                    {j.description && <p className="text-black/45 text-sm leading-relaxed">{j.description}</p>}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </section>
            )}

            {/* ── EDUCATION ── */}
            {data?.education?.length > 0 && (
                <section className="py-20 px-8 md:px-16 max-w-7xl mx-auto border-t border-black/8">
                    <Reveal>
                        <p className="text-[10px] font-black uppercase tracking-[0.45em] text-black/30 mb-12">Education</p>
                    </Reveal>
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.education.map((e, i: number) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="border border-black/12 bg-white p-7 group hover:border-black transition-colors">
                                    <p className="font-black text-lg text-black mb-0.5"
                                        style={{ fontFamily: '"Georgia", serif' }}>{e.school}</p>
                                    <p className="text-black/50 text-sm font-semibold italic">{e.degree}</p>
                                    <p className="text-black/25 text-xs mt-2 font-mono">{e.duration}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── PROJECTS — horizontal drag gallery ── */}
            {data?.projects?.length > 0 && (
                <section className="py-20 px-8 md:px-16 max-w-7xl mx-auto border-t border-black/8">
                    <Reveal>
                        <p className="text-[10px] font-black uppercase tracking-[0.45em] text-black/30 mb-12">Work</p>
                    </Reveal>
                    <DragGallery projects={data.projects} />
                </section>
            )}

            {/* ── FOOTER ── */}
            <footer className="border-t border-black bg-black text-[#F5F4EF] py-16 px-8 md:px-16">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div>
                        <h2 className="font-black text-3xl mb-2" style={{ fontFamily: '"Georgia", serif', fontStyle: "italic" }}>
                            Let&apos;s create.
                        </h2>
                        {data?.email && <a href={`mailto:${data.email}`} className="text-white/50 hover:text-white text-sm font-bold transition-colors">{data.email}</a>}
                    </div>
                    <div className="flex gap-5">
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/30 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>}
                        {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-white/30 hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>}
                        {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-white/30 hover:text-sky-400 transition-colors"><Twitter className="w-5 h-5" /></a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-400/70 hover:text-yellow-400 transition-colors"><LeetCodeIcon className="w-5 h-5" /></a>}
                    </div>
                </div>
                <div className="max-w-7xl mx-auto border-t border-white/10 mt-8 pt-6 text-white/20 text-xs">
                    {data?.name || "Portfolio"} · {data?.role}
                </div>
            </footer>
        </div>
    );
}

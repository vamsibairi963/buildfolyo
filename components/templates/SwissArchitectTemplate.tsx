"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Download, Mail, Github, ExternalLink, MapPin, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// Custom expanding cursor
function CustomCursor({ isExpanded }: { isExpanded: boolean }) {
    const [pos, setPos] = useState({ x: -100, y: -100 });
    useEffect(() => {
        const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, []);
    return (
        <motion.div className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border-2 border-black mix-blend-difference will-change-transform"
            animate={{ x: pos.x - (isExpanded ? 24 : 8), y: pos.y - (isExpanded ? 24 : 8), width: isExpanded ? 48 : 16, height: isExpanded ? 48 : 16 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
    );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
            {children}
        </motion.div>
    );
}

// Grid cell that "breaks" on hover
function GridCell({ children, breakAmount = 8, className = "" }: { children: React.ReactNode; breakAmount?: number; className?: string }) {
    return (
        <motion.div whileHover={{ x: breakAmount, y: -breakAmount }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className={`will-change-transform ${className}`}>
            {children}
        </motion.div>
    );
}

export default function SwissArchitectTemplate({ data }: { data: PortfolioData }) {
    const [cursorExpanded, setCursorExpanded] = useState(false);

    return (
        <div className="bg-white text-black font-sans overflow-x-hidden" onMouseLeave={() => setCursorExpanded(false)}>
            <CustomCursor isExpanded={cursorExpanded} />

            {/* ── GRID HERO ── */}
            <section className="min-h-screen grid grid-cols-12 border-b border-black">
                {/* Left — number column */}
                <div className="col-span-1 border-r border-black flex items-start justify-center pt-8 hidden md:flex">
                    <span className="text-[10px] font-black uppercase tracking-widest text-black/20 writing-mode-vertical" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
                        {new Date().getFullYear()}
                    </span>
                </div>

                {/* Center — hero content */}
                <div className="col-span-12 md:col-span-8 flex flex-col justify-between p-8 md:p-12">
                    <div className="flex items-center justify-between border-b border-black/10 pb-6 mb-12">
                        <span className="text-xs font-black uppercase tracking-[0.4em] text-black/30">{data?.role || "Developer"}</span>
                        <div className="flex gap-4">
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                                    onMouseEnter={() => setCursorExpanded(true)} onMouseLeave={() => setCursorExpanded(false)}
                                    className="flex items-center gap-1.5 text-xs font-black uppercase px-4 py-2 border border-black hover:bg-black hover:text-white transition-all">
                                    <Download className="w-3 h-3" /> Resume ↗
                                </a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                                    onMouseEnter={() => setCursorExpanded(true)} onMouseLeave={() => setCursorExpanded(false)}
                                    className="flex items-center gap-1.5 text-xs font-black uppercase px-4 py-2 border border-black bg-yellow-400 hover:bg-yellow-300 transition-colors">
                                    <LeetCodeIcon className="w-3 h-3" /> LeetCode ↗
                                </a>
                            )}
                        </div>
                    </div>

                    <div>
                        <motion.h1 initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="font-black leading-none tracking-tighter mb-6"
                            style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}>
                            {data?.name || "Architect"}
                        </motion.h1>
                        {data?.bio && (
                            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                                className="text-black/50 text-lg leading-relaxed max-w-xl font-light">
                                {data.bio}
                            </motion.p>
                        )}
                    </div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                        className="flex flex-wrap gap-3 pt-8 border-t border-black/10">
                        {data?.email && (
                            <a href={`mailto:${data.email}`}
                                onMouseEnter={() => setCursorExpanded(true)} onMouseLeave={() => setCursorExpanded(false)}
                                className="flex items-center gap-2 text-sm font-bold border border-black px-5 py-2.5 hover:bg-black hover:text-white transition-all">
                                <Mail className="w-4 h-4" /> Contact
                            </a>
                        )}
                        {data?.socials?.github && (
                            <a href={data.socials.github} target="_blank" rel="noreferrer"
                                className="flex items-center gap-2 text-sm font-bold border border-black/20 px-5 py-2.5 hover:bg-black hover:text-white transition-all">
                                <Github className="w-4 h-4" /> GitHub
                            </a>
                        )}
                    </motion.div>
                </div>

                {/* Right sidebar */}
                <div className="col-span-12 md:col-span-3 border-t md:border-t-0 md:border-l border-black p-6 flex flex-col justify-between">
                    <div>
                        {data?.location && <p className="text-xs text-black/40 flex items-center gap-1 mb-4"><MapPin className="w-3 h-3" />{data.location}</p>}
                        {data?.skills?.slice(0, 8).map((s: string, i: number) => (
                            <GridCell key={i} breakAmount={6}>
                                <p className="text-sm font-bold text-black/60 py-1.5 border-b border-black/5">{s}</p>
                            </GridCell>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SKILLS — full grid ── */}
            {data?.skills?.length > 0 && (
                <section className="border-b border-black">
                    <div className="grid grid-cols-2 md:grid-cols-4">
                        {data.skills.map((s: string, i: number) => (
                            <Reveal key={i} delay={i * 0.025}>
                                <GridCell breakAmount={4} className="border-r border-b border-black/8 px-5 py-5">
                                    <span className="font-black text-black/70 text-sm">{s}</span>
                                </GridCell>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── EXPERIENCE ── */}
            {data?.experience?.length > 0 && (
                <section className="py-20 px-6 md:px-16 max-w-6xl mx-auto border-b border-black/8">
                    <Reveal><span className="block text-[10px] font-black uppercase tracking-[0.45em] text-black/30 mb-14">Career</span></Reveal>
                    {data.experience.map((j, i: number) => (
                        <Reveal key={i} delay={i * 0.08}>
                            <GridCell breakAmount={i % 2 === 0 ? 8 : -8} className="flex gap-6 py-9 border-b border-black/8 group">
                                <span className="text-black/10 font-black text-4xl tabular-nums w-12 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                                <div className="flex-1">
                                    <div className="flex flex-wrap justify-between gap-3 mb-1">
                                        <h3 className="font-black text-xl text-black group-hover:underline decoration-2 underline-offset-4">{j.role}</h3>
                                        <span className="text-black/30 text-sm font-mono">{j.duration}</span>
                                    </div>
                                    <p className="text-black/50 font-bold text-sm mb-1.5">{j.company}</p>
                                    {j.description && <p className="text-black/40 text-sm leading-relaxed">{j.description}</p>}
                                </div>
                            </GridCell>
                        </Reveal>
                    ))}
                </section>
            )}

            {/* ── EDUCATION ── */}
            {data?.education?.length > 0 && (
                <section className="py-20 px-6 md:px-16 max-w-6xl mx-auto border-b border-black/8">
                    <Reveal><span className="block text-[10px] font-black uppercase tracking-[0.45em] text-black/30 mb-12">Education</span></Reveal>
                    <div className="grid md:grid-cols-2 gap-0 border border-black/10">
                        {data.education.map((e, i: number) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <GridCell breakAmount={5} className={`p-7 ${i % 2 === 0 ? "border-r border-black/10" : ""} border-b border-black/10`}>
                                    <p className="font-black text-black text-lg">{e.school}</p>
                                    <p className="text-black/50 font-semibold text-sm mt-0.5">{e.degree}</p>
                                    <p className="text-black/25 text-xs mt-2 font-mono">{e.duration}</p>
                                </GridCell>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── PROJECTS ── */}
            {data?.projects?.length > 0 && (
                <section className="py-20 px-6 md:px-16 max-w-6xl mx-auto border-b border-black/8">
                    <Reveal><span className="block text-[10px] font-black uppercase tracking-[0.45em] text-black/30 mb-14">Projects</span></Reveal>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border border-black/10">
                        {data.projects.map((p, i: number) => (
                            <Reveal key={i} delay={i * 0.07}>
                                <GridCell breakAmount={i % 3 === 0 ? 6 : i % 3 === 1 ? -4 : 5}
                                    className={`p-6 border-b border-black/10 ${i % 3 !== 2 ? "md:border-r" : ""} group`}>
                                    <div className="flex justify-between items-start gap-3 mb-3">
                                        <h3 className="font-black text-black group-hover:underline">{p.title}</h3>
                                        <div className="flex gap-2">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-black/25 hover:text-black transition-colors"><Github className="w-4 h-4" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-black/25 hover:text-black transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-black/45 text-sm leading-relaxed mb-4">{p.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] font-black uppercase tracking-wider border border-black/15 px-2.5 py-1 text-black/50">{t}</span>)}
                                    </div>
                                </GridCell>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── FOOTER ── */}
            <footer className="border-t border-black py-14 px-6 md:px-16">
                <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-6">
                    <div>
                        <h2 className="font-black text-3xl mb-1">Commission work.</h2>
                        {data?.email && (
                            <a href={`mailto:${data.email}`}
                                onMouseEnter={() => setCursorExpanded(true)} onMouseLeave={() => setCursorExpanded(false)}
                                className="text-black/40 hover:text-black text-sm font-bold transition-colors">{data.email}</a>
                        )}
                    </div>
                    <div className="flex gap-4">
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-black/25 hover:text-black transition-colors"><Github className="w-5 h-5" /></a>}
                        {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-black/25 hover:text-blue-600 transition-colors"><Linkedin className="w-5 h-5" /></a>}
                        {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-black/25 hover:text-sky-500 transition-colors"><Twitter className="w-5 h-5" /></a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500 opacity-60 hover:opacity-100 transition-opacity"><LeetCodeIcon className="w-5 h-5" /></a>}
                    </div>
                </div>
            </footer>
        </div>
    );
}

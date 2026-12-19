"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import { useRef, useCallback } from "react";
import { Download, Mail, Github, ExternalLink, MapPin, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// Magnetic element — every child pulls toward cursor
function Magnet({ children, strength = 0.3, className = "" }: {
    children: React.ReactNode; strength?: number; className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const x = useSpring(rawX, { stiffness: 200, damping: 20 });
    const y = useSpring(rawY, { stiffness: 200, damping: 20 });

    const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        rawX.set((e.clientX - cx) * strength);
        rawY.set((e.clientY - cy) * strength);
    }, [rawX, rawY, strength]);

    const onLeave = useCallback(() => {
        rawX.set(0);
        rawY.set(0);
    }, [rawX, rawY]);

    return (
        <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`inline-block ${className}`}>
            <motion.div style={{ x, y }} className="will-change-transform">
                {children}
            </motion.div>
        </div>
    );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
            {children}
        </motion.div>
    );
}

export default function MagneticFlowTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="bg-[#08080F] text-white font-sans overflow-x-hidden">

            {/* Gradient mesh bg */}
            <div className="fixed inset-0 z-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse 80% 50% at 20% 20%, rgba(139,92,246,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(236,72,153,0.08) 0%, transparent 60%)" }} />

            {/* ── HERO ── */}
            <section className="relative z-10 min-h-screen flex flex-col justify-center items-start px-6 md:px-16 max-w-6xl mx-auto py-24">
                <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="text-white/25 text-xs font-black uppercase tracking-[0.5em] mb-10">
                    {data?.role || "Software Engineer"}
                </motion.p>

                <div className="overflow-hidden mb-6">
                    <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                        className="font-black tracking-tighter leading-none text-white"
                        style={{ fontSize: "clamp(3rem, 11vw, 9rem)" }}>
                        {data?.name || "Developer"}
                    </motion.h1>
                </div>

                {data?.bio && (
                    <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
                        className="text-white/45 text-base md:text-xl max-w-2xl leading-relaxed mb-12 font-light">
                        {data.bio}
                    </motion.p>
                )}

                {/* MAGNETIC CTA row */}
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                    className="flex flex-wrap gap-4">
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <Magnet strength={0.4}>
                            <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                                className="flex items-center gap-2 bg-white text-gray-900 font-black text-sm px-7 py-3.5 rounded-2xl shadow-xl hover:bg-gray-100 transition-colors">
                                <Download className="w-4 h-4" /> Resume
                            </a>
                        </Magnet>
                    )}
                    {data?.socials?.leetcode && (
                        <Magnet strength={0.4}>
                            <a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                                className="flex items-center gap-2 bg-yellow-400 text-gray-900 font-black text-sm px-7 py-3.5 rounded-2xl hover:bg-yellow-300 transition-colors">
                                <LeetCodeIcon className="w-4 h-4" /> LeetCode
                            </a>
                        </Magnet>
                    )}
                    {data?.email && (
                        <Magnet strength={0.3}>
                            <a href={`mailto:${data.email}`}
                                className="flex items-center gap-2 border border-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                                <Mail className="w-4 h-4" /> Contact
                            </a>
                        </Magnet>
                    )}
                    {data?.socials?.github && (
                        <Magnet strength={0.3}>
                            <a href={data.socials.github} target="_blank" rel="noreferrer"
                                className="flex items-center gap-2 border border-white/15 text-white font-bold text-sm px-7 py-3.5 rounded-2xl hover:bg-white/8 transition-colors">
                                <Github className="w-4 h-4" /> GitHub
                            </a>
                        </Magnet>
                    )}
                </motion.div>

                {data?.location && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
                        className="text-white/20 text-sm mt-8 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {data.location}
                    </motion.p>
                )}
            </section>

            {/* ── SKILLS — magnetic pills ── */}
            {data?.skills?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <Reveal><p className="text-white/15 text-[10px] font-black uppercase tracking-[0.45em] mb-10">Stack</p></Reveal>
                    <div className="flex flex-wrap gap-3">
                        {data.skills.map((s: string, i: number) => (
                            <Reveal key={i} delay={i * 0.025}>
                                <Magnet strength={0.25}>
                                    <span className="inline-block border border-white/12 bg-white/[0.04] text-white/65 font-bold text-sm px-5 py-2.5 rounded-2xl cursor-default hover:border-violet-400/50 hover:bg-violet-400/10 hover:text-violet-200 transition-all">
                                        {s}
                                    </span>
                                </Magnet>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── EXPERIENCE ── */}
            {data?.experience?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <Reveal><p className="text-white/15 text-[10px] font-black uppercase tracking-[0.45em] mb-14">Experience</p></Reveal>
                    {data.experience.map((j, i: number) => (
                        <Reveal key={i} delay={i * 0.1}>
                            <div className="py-9 border-b border-white/5 group flex gap-6 items-start">
                                <span className="text-white/8 font-black text-3xl tabular-nums w-10 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                                <div className="flex-1">
                                    <div className="flex flex-wrap justify-between gap-3 mb-1">
                                        <h3 className="font-black text-white text-xl group-hover:text-violet-300 transition-colors">{j.role}</h3>
                                        <span className="text-white/25 text-xs font-mono">{j.duration}</span>
                                    </div>
                                    <p className="text-violet-400 font-bold text-sm mb-2">{j.company}</p>
                                    {j.description && <p className="text-white/40 text-sm leading-relaxed">{j.description}</p>}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </section>
            )}

            {/* ── EDUCATION ── */}
            {data?.education?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <Reveal><p className="text-white/15 text-[10px] font-black uppercase tracking-[0.45em] mb-12">Education</p></Reveal>
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.education.map((e, i: number) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="border border-white/8 bg-white/[0.03] rounded-2xl p-6 hover:border-violet-500/30 transition-colors">
                                    <p className="font-black text-white">{e.school}</p>
                                    <p className="text-violet-400 text-sm font-semibold mt-0.5">{e.degree}</p>
                                    <p className="text-white/20 text-xs mt-2 font-mono">{e.duration}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── PROJECTS — magnetic cards ── */}
            {data?.projects?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <Reveal><p className="text-white/15 text-[10px] font-black uppercase tracking-[0.45em] mb-12">Projects</p></Reveal>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {data.projects.map((p, i: number) => (
                            <Reveal key={i} delay={i * 0.07}>
                                <Magnet strength={0.12} className="h-full w-full">
                                    <div className="w-full h-full border border-white/10 bg-white/[0.04] rounded-2xl p-6 flex flex-col hover:border-violet-500/30 hover:bg-violet-500/5 transition-all group">
                                        <div className="flex justify-between items-start gap-3 mb-3">
                                            <h3 className="font-black text-white text-base group-hover:text-violet-300 transition-colors">{p.title}</h3>
                                            <div className="flex gap-2 flex-shrink-0">
                                                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-white/20 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>}
                                                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-white/20 hover:text-violet-400 transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-white/40 text-sm leading-relaxed flex-1 mb-4">{p.desc}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {p.tech?.map((t: string, j: number) => (
                                                <Magnet key={j} strength={0.2}>
                                                    <span className="inline-block text-[11px] font-bold bg-violet-500/10 text-violet-300/70 border border-violet-500/20 px-2.5 py-1 rounded-lg">{t}</span>
                                                </Magnet>
                                            ))}
                                        </div>
                                    </div>
                                </Magnet>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── FOOTER ── */}
            <footer className="relative z-10 border-t border-white/5 py-16 px-6 md:px-16 max-w-6xl mx-auto">
                <Reveal>
                    <div className="flex flex-col md:flex-row justify-between gap-8">
                        <div>
                            <h2 className="font-black text-4xl text-white mb-2">Let&apos;s connect.</h2>
                            {data?.email && <a href={`mailto:${data.email}`} className="text-white/35 hover:text-white text-sm font-bold transition-colors">{data.email}</a>}
                        </div>
                        <div className="flex gap-3 flex-wrap">
                            {[
                                data?.socials?.github && { href: data.socials.github, label: "GitHub", icon: <Github className="w-4 h-4" /> },
                                data?.socials?.linkedin && { href: data.socials.linkedin, label: "LinkedIn", icon: <Linkedin className="w-4 h-4" /> },
                                data?.socials?.twitter && { href: data.socials.twitter, label: "Twitter", icon: <Twitter className="w-4 h-4" /> },
                                data?.socials?.leetcode && { href: data.socials.leetcode, label: "LeetCode", icon: <LeetCodeIcon className="w-4 h-4" /> },
                            ].filter(link => !!link).map((link, i: number) => (
                                <Magnet key={i} strength={0.4}>
                                    <a href={link.href} target="_blank" rel="noreferrer"
                                        className="flex items-center gap-2 border border-white/12 bg-white/[0.04] text-white/50 hover:text-white hover:border-white/25 font-bold text-xs px-4 py-2.5 rounded-xl transition-all">
                                        {link.icon} {link.label}
                                    </a>
                                </Magnet>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </footer>
        </div>
    );
}

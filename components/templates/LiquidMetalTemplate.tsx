"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Mail, Github, ExternalLink, MapPin, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// Chrome metallic gradient for buttons/cards
const metal = "linear-gradient(135deg, #e8e8e8 0%, #c0c0c0 25%, #f8f8f8 50%, #a0a0a0 75%, #d0d0d0 100%)";
const goldMetal = "linear-gradient(135deg, #f9f295 0%, #e0aa3e 30%, #f9f295 50%, #c87941 70%, #f9f295 100%)";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
            {children}
        </motion.div>
    );
}

// SVG Morphing blob background
function LiquidBg() {
    return (
        <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
            <defs>
                <radialGradient id="lm-g1" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#b0b0b0" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#606060" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="lm-g2" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#c8c8c8" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#808080" stopOpacity="0" />
                </radialGradient>
                <filter id="lm-blur">
                    <feGaussianBlur stdDeviation="20" />
                </filter>
            </defs>
            <motion.ellipse cx="200" cy="200" rx="250" ry="180" fill="url(#lm-g1)" filter="url(#lm-blur)"
                animate={{ cx: [200, 350, 180, 200], cy: [200, 150, 320, 200], rx: [250, 200, 300, 250], ry: [180, 220, 160, 180] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />
            <motion.ellipse cx="600" cy="400" rx="200" ry="160" fill="url(#lm-g2)" filter="url(#lm-blur)"
                animate={{ cx: [600, 500, 650, 600], cy: [400, 300, 450, 400], rx: [200, 250, 180, 200], ry: [160, 140, 200, 160] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }} />
        </svg>
    );
}

// Chrome card
function MetalCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <motion.div whileHover={{ scale: 1.02, y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className={`will-change-transform relative overflow-hidden rounded-2xl border border-white/30 shadow-xl ${className}`}
            style={{ background: "linear-gradient(145deg, rgba(255,255,255,0.15), rgba(200,200,200,0.05))", backdropFilter: "blur(20px)" }}>
            {/* Chrome sheen */}
            <div className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%, rgba(255,255,255,0.08) 100%)" }} />
            {children}
        </motion.div>
    );
}

export default function LiquidMetalTemplate({ data }: { data: PortfolioData }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();
    const smoothY = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
    const bgShift = useTransform(smoothY, [0, 1], [0, -60]);

    return (
        <div ref={containerRef} className="relative min-h-screen overflow-x-hidden"
            style={{ background: "linear-gradient(160deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #1a1a2e 100%)" }}>

            {/* Scrolling SVG blob layer */}
            <motion.div className="fixed inset-0 z-0 pointer-events-none" style={{ y: bgShift }}>
                <LiquidBg />
            </motion.div>

            {/* Noise texture overlay */}
            <div className="fixed inset-0 z-0 opacity-[0.04] pointer-events-none"
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

            {/* ── HERO ── */}
            <section className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-16 max-w-6xl mx-auto py-20">
                <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="text-white/30 text-xs font-black uppercase tracking-[0.5em] mb-8">
                    {data?.role || "Software Engineer"}
                </motion.p>

                <div className="overflow-hidden mb-6">
                    <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="font-black leading-none tracking-tighter"
                        style={{ fontSize: "clamp(3rem, 10vw, 8.5rem)", background: metal, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        {data?.name || "Developer"}
                    </motion.h1>
                </div>

                {data?.bio && (
                    <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                        className="text-white/50 text-base md:text-xl max-w-2xl leading-relaxed mb-10 font-light">
                        {data.bio}
                    </motion.p>
                )}

                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
                    className="flex flex-wrap gap-3">
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <motion.a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                            whileHover={{ scale: 1.06, boxShadow: "0 0 30px rgba(200,200,200,0.4)" }} whileTap={{ scale: 0.97 }}
                            className="will-change-transform flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-2xl text-gray-900"
                            style={{ background: metal }}>
                            <Download className="w-4 h-4" /> Resume
                        </motion.a>
                    )}
                    {data?.socials?.leetcode && (
                        <motion.a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                            whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
                            className="will-change-transform flex items-center gap-2 font-black text-sm px-7 py-3.5 rounded-2xl text-gray-900"
                            style={{ background: goldMetal }}>
                            <LeetCodeIcon className="w-4 h-4" /> LeetCode
                        </motion.a>
                    )}
                    {data?.email && (
                        <motion.a href={`mailto:${data.email}`}
                            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            className="will-change-transform flex items-center gap-2 border border-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                            <Mail className="w-4 h-4" /> Contact
                        </motion.a>
                    )}
                    {data?.socials?.github && (
                        <motion.a href={data.socials.github} target="_blank" rel="noreferrer"
                            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            className="will-change-transform flex items-center gap-2 border border-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                            <Github className="w-4 h-4" /> GitHub
                        </motion.a>
                    )}
                </motion.div>

                {data?.location && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                        className="text-white/20 text-sm mt-8 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {data.location}
                    </motion.p>
                )}
            </section>

            {/* ── SKILLS — chrome pills ── */}
            {data?.skills?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <Reveal><p className="text-white/20 text-[10px] font-black uppercase tracking-[0.45em] mb-10">Stack</p></Reveal>
                    <div className="flex flex-wrap gap-3">
                        {data.skills.map((s: string, i: number) => (
                            <Reveal key={i} delay={i * 0.03}>
                                <motion.span
                                    whileHover={{ scale: 1.08, boxShadow: "0 8px 20px rgba(200,200,200,0.25)" }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                    className="will-change-transform inline-block font-bold text-sm px-5 py-2.5 rounded-2xl text-gray-900 cursor-default shadow-lg"
                                    style={{ background: metal }}>
                                    {s}
                                </motion.span>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── EXPERIENCE — chrome cards ── */}
            {data?.experience?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <Reveal><p className="text-white/20 text-[10px] font-black uppercase tracking-[0.45em] mb-12">Career</p></Reveal>
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.experience.map((j, i: number) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <MetalCard className="p-6">
                                    <div className="flex justify-between items-start gap-3 mb-2">
                                        <h3 className="font-black text-white text-lg">{j.role}</h3>
                                        <span className="text-white/30 text-xs font-mono flex-shrink-0">{j.duration}</span>
                                    </div>
                                    <p className="font-bold text-sm mb-2" style={{ background: metal, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{j.company}</p>
                                    {j.description && <p className="text-white/45 text-sm leading-relaxed">{j.description}</p>}
                                </MetalCard>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── EDUCATION ── */}
            {data?.education?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <Reveal><p className="text-white/20 text-[10px] font-black uppercase tracking-[0.45em] mb-12">Education</p></Reveal>
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.education.map((e, i: number) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <MetalCard className="p-6">
                                    <p className="font-black text-white mb-1">{e.school}</p>
                                    <p className="text-sm font-semibold" style={{ background: metal, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{e.degree}</p>
                                    <p className="text-white/25 text-xs mt-2 font-mono">{e.duration}</p>
                                </MetalCard>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── PROJECTS — chrome cards ── */}
            {data?.projects?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <Reveal><p className="text-white/20 text-[10px] font-black uppercase tracking-[0.45em] mb-12">Projects</p></Reveal>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {data.projects.map((p, i: number) => (
                            <Reveal key={i} delay={i * 0.07}>
                                <MetalCard className="p-6 h-full flex flex-col">
                                    <div className="flex justify-between items-start gap-3 mb-3">
                                        <h3 className="font-black text-white">{p.title}</h3>
                                        <div className="flex gap-2 flex-shrink-0">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-white/25 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-white/25 hover:text-white transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-white/45 text-sm leading-relaxed flex-1 mb-4">{p.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {p.tech?.map((t: string, j: number) => (
                                            <span key={j} className="text-[11px] font-bold text-gray-900 px-2.5 py-1 rounded-lg" style={{ background: metal }}>{t}</span>
                                        ))}
                                    </div>
                                </MetalCard>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── FOOTER ── */}
            <footer className="relative z-10 border-t border-white/5 py-16 px-6 md:px-16 max-w-6xl mx-auto">
                <Reveal>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h2 className="font-black text-3xl mb-1" style={{ background: metal, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Let&apos;s build.</h2>
                            {data?.email && <a href={`mailto:${data.email}`} className="text-white/40 hover:text-white text-sm font-bold transition-colors">{data.email}</a>}
                        </div>
                        <div className="flex gap-4">
                            {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/25 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>}
                            {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-white/25 hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>}
                            {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-white/25 hover:text-sky-400 transition-colors"><Twitter className="w-5 h-5" /></a>}
                            {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" style={{ color: "rgb(234,179,8)" }} className="opacity-60 hover:opacity-100 transition-opacity"><LeetCodeIcon className="w-5 h-5" /></a>}
                        </div>
                    </div>
                </Reveal>
            </footer>
        </div>
    );
}

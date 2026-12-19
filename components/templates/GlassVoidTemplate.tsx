"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    Github, ExternalLink, Download, Mail, MapPin, Linkedin, Twitter, ArrowRight,
} from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// ──────────────────────────────────────────────────────────────────────────────
// Animated blob (fluid, organic, not just a circle)
// ──────────────────────────────────────────────────────────────────────────────
function Blob({ color, dur, delay = 0, size, posClass }: {
    color: string; dur: number; delay?: number; size: string; posClass: string;
}) {
    return (
        <motion.div
            className={`absolute ${posClass} ${size} rounded-[60%_40%_30%_70%/60%_30%_70%_40%] will-change-transform pointer-events-none mix-blend-screen`}
            style={{ background: color, filter: "blur(80px)", opacity: 0.18 }}
            animate={{
                borderRadius: [
                    "60% 40% 30% 70%/60% 30% 70% 40%",
                    "30% 60% 70% 40%/50% 60% 30% 60%",
                    "50% 50% 40% 60%/40% 70% 60% 30%",
                    "60% 40% 30% 70%/60% 30% 70% 40%",
                ],
                x: [0, 40, -30, 20, 0],
                y: [0, -60, 40, -20, 0],
                scale: [1, 1.12, 0.92, 1.06, 1],
            }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay }}
        />
    );
}

// ──────────────────────────────────────────────────────────────────────────────
// Hero animated letter drop
// ──────────────────────────────────────────────────────────────────────────────
function AnimatedName({ name }: { name: string }) {
    return (
        <div className="flex flex-wrap" aria-label={name}>
            {name.split("").map((ch, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 60, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.55, delay: 0.05 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    className="will-change-transform inline-block"
                    style={{ transformOrigin: "bottom center" }}
                >
                    {ch === " " ? "\u00A0" : ch}
                </motion.span>
            ))}
        </div>
    );
}

// ──────────────────────────────────────────────────────────────────────────────
// Section title
// ──────────────────────────────────────────────────────────────────────────────
function SectionTag({ label }: { label: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-12">
            <span className="w-6 h-[2px] bg-violet-500 rounded-full" />
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-white/40">{label}</span>
        </motion.div>
    );
}

// ──────────────────────────────────────────────────────────────────────────────
// Reveal helper
// ──────────────────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, dir = "up" }: {
    children: React.ReactNode; delay?: number; dir?: "up" | "left" | "right";
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: dir === "up" ? 36 : 0, x: dir === "left" ? -60 : dir === "right" ? 60 : 0 }}
            animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
            {children}
        </motion.div>
    );
}

// ──────────────────────────────────────────────────────────────────────────────
// Zigzag Project Card (alternating left/right)
// ──────────────────────────────────────────────────────────────────────────────
function ProjectCard({ p, i }: { p: PortfolioData["projects"][number]; i: number }) {
    const isLeft = i % 2 === 0;
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <div ref={ref} className={`flex flex-col md:flex-row items-center gap-6 ${isLeft ? "" : "md:flex-row-reverse"}`}>
            {/* Connecting dot + line */}
            <div className="hidden md:flex flex-col items-center gap-0 flex-shrink-0">
                <motion.div initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                    className="w-4 h-4 rounded-full border-2 border-violet-500 bg-violet-500/30 z-10" />
                {i < 99 && <div className="w-[2px] h-16 bg-gradient-to-b from-violet-500/40 to-transparent" />}
            </div>

            {/* Card */}
            <motion.div
                initial={{ opacity: 0, x: isLeft ? -70 : 70, y: 20 }}
                animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, boxShadow: "0 24px 60px rgba(124,58,237,0.22)" }}
                className="will-change-transform flex-1 rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-2xl p-7 group cursor-default transition-shadow">
                {/* Header */}
                <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-violet-400/60 mb-1 block">
                            Project 0{i + 1}
                        </span>
                        <h3 className="font-black text-white text-xl leading-tight group-hover:text-violet-200 transition-colors">
                            {p.title}
                        </h3>
                    </div>
                    <div className="flex gap-2.5 flex-shrink-0 mt-1">
                        {p.github && (
                            <motion.a href={p.github} target="_blank" rel="noreferrer"
                                whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}
                                className="will-change-transform w-9 h-9 rounded-xl bg-white/8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/15 transition-all">
                                <Github className="w-4 h-4" />
                            </motion.a>
                        )}
                        {p.link && (
                            <motion.a href={p.link} target="_blank" rel="noreferrer"
                                whileHover={{ scale: 1.2, rotate: -5 }} whileTap={{ scale: 0.9 }}
                                className="will-change-transform w-9 h-9 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-300 hover:bg-violet-500/40 hover:text-white transition-all">
                                <ExternalLink className="w-4 h-4" />
                            </motion.a>
                        )}
                    </div>
                </div>

                {/* Description */}
                <p className="text-white/60 text-sm leading-relaxed mb-5">{p.desc}</p>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-2">
                    {p.tech?.map((t: string, j: number) => (
                        <span key={j} className="text-[11px] font-bold bg-violet-500/15 text-violet-300 border border-violet-500/25 px-3 py-1.5 rounded-xl">
                            {t}
                        </span>
                    ))}
                </div>
            </motion.div>

            {/* Filler for equal width on alternate side */}
            <div className="hidden md:block flex-1 max-w-[48px]" />
        </div>
    );
}

// ──────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ──────────────────────────────────────────────────────────────────────────────
export default function GlassVoidTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="relative min-h-screen bg-[#040E0B] text-white font-sans overflow-x-hidden">

            {/* ─── FLUID ANIMATED BACKGROUND ─── */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <Blob color="linear-gradient(135deg, #7C3AED, #4F46E5)" dur={16} delay={0} size="w-[700px] h-[500px]" posClass="-top-48 -left-32" />
                <Blob color="linear-gradient(135deg, #EC4899, #8B5CF6)" dur={22} delay={4} size="w-[600px] h-[600px]" posClass="top-1/2 -right-40" />
                <Blob color="linear-gradient(135deg, #F59E0B, #EF4444)" dur={18} delay={8} size="w-[500px] h-[400px]" posClass="bottom-0 left-1/4" />
                <Blob color="linear-gradient(135deg, #10B981, #06B6D4)" dur={25} delay={12} size="w-[350px] h-[350px]" posClass="top-1/3 left-1/2" />
                {/* Subtle grid overlay */}
                <div className="absolute inset-0 opacity-[0.035]"
                    style={{ backgroundImage: "linear-gradient(rgba(134,239,172,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(134,239,172,0.4) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
            </div>

            {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
            <section className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-16 max-w-6xl mx-auto pt-24 pb-16">
                {/* Status pill */}
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="inline-flex items-center gap-2 self-start mb-10 bg-white/5 border border-white/10 backdrop-blur-xl text-xs font-bold text-white/50 px-4 py-2 rounded-full">
                    <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
                        className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {data?.role || "Software Engineer"} — Open to opportunities
                </motion.div>

                {/* Giant name with letter drop */}
                <div className="mb-5" style={{ perspective: "800px" }}>
                    <h1 className="font-black leading-none tracking-tighter text-white"
                        style={{ fontSize: "clamp(3.2rem, 10vw, 8.5rem)" }}>
                        <AnimatedName name={data?.name || "Dev Studio"} />
                    </h1>
                </div>

                {/* Animated line divider */}
                <motion.div initial={{ width: 0 }} animate={{ width: "6rem" }} transition={{ delay: 0.8, duration: 0.6 }}
                    className="h-[3px] bg-gradient-to-r from-violet-500 to-transparent rounded-full mb-6" />

                {/* Bio */}
                {data?.bio && (
                    <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
                        className="text-white/55 text-base md:text-xl leading-relaxed max-w-2xl mb-10 font-light">
                        {data.bio}
                    </motion.p>
                )}

                {/* CTA Row */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
                    className="flex flex-wrap gap-3">
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <motion.a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                            whileHover={{ scale: 1.06, boxShadow: "0 0 30px rgba(124,58,237,0.5)" }} whileTap={{ scale: 0.97 }}
                            className="will-change-transform flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-black text-sm px-6 py-3.5 rounded-2xl transition-colors shadow-xl shadow-violet-600/30">
                            <Download className="w-4 h-4" /> Resume
                        </motion.a>
                    )}
                    {data?.socials?.leetcode && (
                        <motion.a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                            whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
                            className="will-change-transform flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-sm px-6 py-3.5 rounded-2xl transition-colors">
                            <LeetCodeIcon className="w-4 h-4" /> LeetCode
                        </motion.a>
                    )}
                    {data?.email && (
                        <motion.a href={`mailto:${data.email}`}
                            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            className="will-change-transform flex items-center gap-2 bg-white/8 hover:bg-white/15 border border-white/10 text-white font-bold text-sm px-6 py-3.5 rounded-2xl transition-colors backdrop-blur-sm">
                            <Mail className="w-4 h-4" /> Contact
                        </motion.a>
                    )}
                    {data?.socials?.github && (
                        <motion.a href={data.socials.github} target="_blank" rel="noreferrer"
                            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            className="will-change-transform flex items-center gap-2 bg-white/8 hover:bg-white/15 border border-white/10 text-white font-bold text-sm px-6 py-3.5 rounded-2xl transition-colors backdrop-blur-sm">
                            <Github className="w-4 h-4" /> GitHub
                        </motion.a>
                    )}
                </motion.div>

                {data?.location && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
                        className="text-white/25 text-sm mt-7 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {data.location}
                    </motion.p>
                )}
            </section>

            {/* ═══════════════════════════════════════
          SKILLS
      ═══════════════════════════════════════ */}
            {data?.skills?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <SectionTag label="Technical Stack" />
                    <div className="flex flex-wrap gap-3">
                        {data.skills.map((s: string, i: number) => (
                            <Reveal key={i} delay={i * 0.03}>
                                <motion.span
                                    whileHover={{ scale: 1.1, backgroundColor: "rgba(124,58,237,0.35)", borderColor: "rgba(167,139,250,0.6)", color: "#e9d5ff" }}
                                    transition={{ type: "spring", stiffness: 350, damping: 18 }}
                                    className="will-change-transform inline-block border border-white/12 bg-white/[0.04] backdrop-blur-sm text-white/75 font-bold text-sm px-5 py-2.5 rounded-2xl cursor-default transition-all">
                                    {s}
                                </motion.span>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ═══════════════════════════════════════
          EXPERIENCE
      ═══════════════════════════════════════ */}
            {data?.experience?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <SectionTag label="Experience" />
                    <div className="space-y-4">
                        {data.experience.map((j, i: number) => (
                            <Reveal key={i} delay={i * 0.1} dir="left">
                                <div className="flex gap-5 items-start group border border-white/8 bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all">
                                    {/* Number */}
                                    <div className="text-3xl font-black text-white/10 tabular-nums w-10 flex-shrink-0 pt-0.5 group-hover:text-violet-500/30 transition-colors">
                                        {String(i + 1).padStart(2, "0")}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap justify-between items-start gap-3 mb-1">
                                            <div>
                                                <h3 className="font-black text-white text-lg">{j.role}</h3>
                                                <p className="text-violet-400 font-bold text-sm mt-0.5">{j.company}</p>
                                            </div>
                                            <span className="text-white/35 text-xs font-mono bg-white/5 px-3 py-1.5 rounded-lg whitespace-nowrap flex-shrink-0">
                                                {j.duration}
                                            </span>
                                        </div>
                                        {j.location && <p className="text-white/30 text-xs flex items-center gap-1 mt-0.5 mb-2"><MapPin className="w-3 h-3" />{j.location}</p>}
                                        {j.description && <p className="text-white/55 text-sm leading-relaxed">{j.description}</p>}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ═══════════════════════════════════════
          EDUCATION
      ═══════════════════════════════════════ */}
            {data?.education?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-white/5">
                    <SectionTag label="Education" />
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.education.map((e, i: number) => (
                            <Reveal key={i} delay={i * 0.1} dir={i % 2 === 0 ? "left" : "right"}>
                                <div className="border border-white/8 bg-white/[0.04] backdrop-blur-xl rounded-3xl p-6 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-black text-white text-base">{e.school}</h3>
                                            <p className="text-blue-400 font-semibold text-sm mt-0.5">{e.degree}</p>
                                        </div>
                                        <span className="text-white/30 text-xs font-mono bg-white/5 px-3 py-1.5 rounded-lg flex-shrink-0">{e.duration}</span>
                                    </div>
                                    {e.location && <p className="text-white/25 text-xs mt-2 flex items-center gap-1"><MapPin className="w-3 h-3" />{e.location}</p>}
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ═══════════════════════════════════════
          PROJECTS — ZIGZAG with dots + lines
      ═══════════════════════════════════════ */}
            {data?.projects?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-5xl mx-auto border-t border-white/5">
                    <SectionTag label="Selected Work" />

                    {/* Vertical center line (desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-36 bottom-24 w-[2px] -translate-x-1/2 bg-gradient-to-b from-violet-500/40 via-violet-500/20 to-transparent pointer-events-none" />

                    <div className="space-y-12">
                        {data.projects.map((p, i: number) => (
                            <ProjectCard key={i} p={p} i={i} />
                        ))}
                    </div>
                </section>
            )}

            {/* ═══════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════ */}
            <footer className="relative z-10 border-t border-white/5 mt-8">
                <div className="max-w-6xl mx-auto px-6 md:px-16 py-16">
                    <Reveal>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                            {/* Left */}
                            <div>
                                <motion.h2 className="font-black text-4xl md:text-5xl text-white mb-2 tracking-tight"
                                    style={{ background: "linear-gradient(135deg,#fff 40%,rgba(255,255,255,0.3))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                                    Let&apos;s build
                                </motion.h2>
                                <h2 className="font-black text-4xl md:text-5xl text-white/15 mb-6 tracking-tight">something great.</h2>
                                {data?.email && (
                                    <a href={`mailto:${data.email}`}
                                        className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-bold transition-colors group">
                                        {data.email}
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                )}
                            </div>

                            {/* Right — social links */}
                            <div className="flex flex-wrap gap-3">
                                {[
                                    data?.socials?.github && { href: data.socials.github, label: "GitHub", icon: <Github className="w-4 h-4" /> },
                                    data?.socials?.linkedin && { href: data.socials.linkedin, label: "LinkedIn", icon: <Linkedin className="w-4 h-4" /> },
                                    data?.socials?.twitter && { href: data.socials.twitter, label: "Twitter", icon: <Twitter className="w-4 h-4" /> },
                                    data?.socials?.leetcode && { href: data.socials.leetcode, label: "LeetCode", icon: <LeetCodeIcon className="w-4 h-4" /> },
                                    (data?.socials?.resume || data?.resumeUrl) && { href: data.socials?.resume || data.resumeUrl, label: "Resume", icon: <Download className="w-4 h-4" /> },
                                ].filter(link => !!link).map((link, i: number) => (
                                    <motion.a key={i} href={link.href} target="_blank" rel="noreferrer"
                                        whileHover={{ scale: 1.08, y: -2 }} whileTap={{ scale: 0.95 }}
                                        className="will-change-transform flex items-center gap-2 border border-white/12 bg-white/[0.04] backdrop-blur-sm text-white/55 hover:text-white hover:border-white/25 font-bold text-xs px-4 py-2.5 rounded-xl transition-all">
                                        {link.icon} {link.label}
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Bottom bar */}
                        <div className="border-t border-white/5 mt-10 pt-6 flex flex-wrap justify-between items-center gap-4 text-white/20 text-xs">
                            <span>{data?.name || "Portfolio"} · {data?.role || "Developer"}</span>
                            {data?.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{data.location}</span>}
                        </div>
                    </Reveal>
                </div>
            </footer>
        </div>
    );
}

"use client";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Mail, Github, ExternalLink, MapPin, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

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

// 3D Tunnel project card — scales from small to normal as user scrolls
function TunnelCard({ p, i, progress }: { p: any; i: number; progress: any }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, scale: 0.4, z: -300 }}
            animate={inView ? { opacity: 1, scale: 1, z: 0 } : {}}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.03, z: 20 }}
            className="will-change-transform relative border border-[#2a2a3e] bg-[#0d0d1a]/80 backdrop-blur-xl rounded-2xl p-6 group"
            style={{ transformStyle: "preserve-3d" }}>
            {/* Glow ring on hover */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: "0 0 40px rgba(99,102,241,0.3), inset 0 0 20px rgba(99,102,241,0.05)" }} />

            <div className="flex justify-between items-start gap-3 mb-3 relative z-10">
                <div>
                    <span className="text-indigo-400/40 text-[10px] font-black uppercase tracking-widest block mb-1">
                        /{String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-black text-white text-lg group-hover:text-indigo-300 transition-colors">{p.title}</h3>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-white/20 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>}
                    {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-white/20 hover:text-indigo-400 transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4 relative z-10">{p.desc}</p>
            <div className="flex flex-wrap gap-2 relative z-10">
                {p.tech?.map((t: string, j: number) => (
                    <span key={j} className="text-[11px] font-bold text-indigo-300/70 border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 rounded-lg">{t}</span>
                ))}
            </div>
        </motion.div>
    );
}

export default function CyberSpatialTemplate({ data }: { data: any }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

    // Tunnel perspective shift on scroll
    const tunnelZ = useTransform(smoothProgress, [0, 0.5], [0, 200]);
    const tunnelScale = useTransform(smoothProgress, [0, 0.3], [1, 1.04]);
    const vignette = useTransform(smoothProgress, [0, 0.4], [0, 0.6]);

    return (
        <div ref={containerRef} className="relative min-h-screen bg-[#04040D] text-white font-sans overflow-x-hidden">

            {/* ── TUNNEL GRID (perspective grid floor/ceiling) ── */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" style={{ perspective: "600px" }}>
                {/* Horizontal scan lines */}
                <div className="absolute inset-0 opacity-[0.06]"
                    style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(99,102,241,0.8) 60px, rgba(99,102,241,0.8) 61px)" }} />
                {/* Vertical scan lines */}
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(99,102,241,0.6) 80px, rgba(99,102,241,0.6) 81px)" }} />
                {/* Center glow */}
                <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(99,102,241,0.12) 0%, transparent 70%)" }} />
                {/* Vignette */}
                <motion.div className="absolute inset-0" style={{ opacity: vignette, background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(4,4,13,0.9) 100%)" }} />
            </div>

            {/* ── HERO ── */}
            <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 py-20">
                <motion.div style={{ scale: tunnelScale }} className="will-change-transform">
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-bold px-4 py-2 rounded-full mb-10 backdrop-blur-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        {data?.role || "Engineer"} · Entering the void
                    </motion.div>

                    <div className="overflow-hidden mb-5">
                        <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="font-black tracking-tighter leading-none"
                            style={{
                                fontSize: "clamp(3rem, 12vw, 10rem)",
                                background: "linear-gradient(135deg, #fff 30%, #a5b4fc 60%, #818cf8 100%)",
                                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                            }}>
                            {data?.name || "Cyber Dev"}
                        </motion.h1>
                    </div>

                    {data?.bio && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                            className="text-white/40 text-base md:text-xl max-w-xl mx-auto leading-relaxed mb-10 font-light">
                            {data.bio}
                        </motion.p>
                    )}

                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                        className="flex flex-wrap justify-center gap-3">
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <motion.a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer"
                                whileHover={{ scale: 1.06, boxShadow: "0 0 30px rgba(99,102,241,0.5)" }} whileTap={{ scale: 0.97 }}
                                className="will-change-transform flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm px-7 py-3.5 rounded-2xl transition-colors shadow-lg shadow-indigo-600/30">
                                <Download className="w-4 h-4" /> Resume
                            </motion.a>
                        )}
                        {data?.socials?.leetcode && (
                            <motion.a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
                                className="will-change-transform flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-sm px-7 py-3.5 rounded-2xl transition-colors">
                                <LeetCodeIcon className="w-4 h-4" /> LeetCode
                            </motion.a>
                        )}
                        {data?.email && (
                            <motion.a href={`mailto:${data.email}`}
                                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                className="will-change-transform flex items-center gap-2 border border-white/15 text-white font-bold text-sm px-7 py-3.5 rounded-2xl hover:bg-white/8 transition-colors">
                                <Mail className="w-4 h-4" /> Contact
                            </motion.a>
                        )}
                    </motion.div>

                    {data?.location && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                            className="text-white/20 text-sm mt-8 flex items-center justify-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" /> {data.location}
                        </motion.p>
                    )}
                </motion.div>
            </section>

            {/* ── SKILLS ── */}
            {data?.skills?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-indigo-500/10">
                    <Reveal><p className="text-indigo-400/30 text-[10px] font-black uppercase tracking-[0.45em] mb-10">Systems // Stack</p></Reveal>
                    <div className="flex flex-wrap gap-3">
                        {data.skills.map((s: string, i: number) => (
                            <Reveal key={i} delay={i * 0.03}>
                                <motion.span
                                    whileHover={{ backgroundColor: "rgba(99,102,241,0.3)", borderColor: "rgba(99,102,241,0.6)", color: "#a5b4fc", scale: 1.07 }}
                                    transition={{ type: "spring", stiffness: 350, damping: 18 }}
                                    className="will-change-transform inline-block border border-white/10 bg-white/[0.03] text-white/55 font-bold text-sm px-5 py-2.5 rounded-2xl cursor-default transition-all">
                                    {s}
                                </motion.span>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── EXPERIENCE ── */}
            {data?.experience?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-indigo-500/10">
                    <Reveal><p className="text-indigo-400/30 text-[10px] font-black uppercase tracking-[0.45em] mb-12">// Timeline</p></Reveal>
                    {data.experience.map((j: any, i: number) => (
                        <Reveal key={i} delay={i * 0.1}>
                            <div className="flex gap-6 py-8 border-b border-indigo-500/10 group">
                                <div className="mt-1 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 group-hover:bg-indigo-300 transition-colors" />
                                <div className="flex-1">
                                    <div className="flex flex-wrap justify-between items-baseline gap-3 mb-1">
                                        <h3 className="font-black text-white text-lg group-hover:text-indigo-300 transition-colors">{j.role}</h3>
                                        <span className="text-white/25 text-xs font-mono">{j.duration}</span>
                                    </div>
                                    <p className="text-indigo-400 font-bold text-sm mb-2">{j.company}</p>
                                    {j.description && <p className="text-white/40 text-sm leading-relaxed">{j.description}</p>}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </section>
            )}

            {/* ── EDUCATION ── */}
            {data?.education?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-indigo-500/10">
                    <Reveal><p className="text-indigo-400/30 text-[10px] font-black uppercase tracking-[0.45em] mb-12">// Education</p></Reveal>
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.education.map((e: any, i: number) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="border border-indigo-500/15 bg-indigo-500/5 rounded-2xl p-6 hover:border-indigo-500/30 transition-colors">
                                    <p className="font-black text-white">{e.school}</p>
                                    <p className="text-indigo-400 text-sm font-semibold mt-0.5">{e.degree}</p>
                                    <p className="text-white/20 text-xs mt-2 font-mono">{e.duration}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── PROJECTS — tunnel zoom-in cards ── */}
            {data?.projects?.length > 0 && (
                <section className="relative z-10 py-20 px-6 md:px-16 max-w-6xl mx-auto border-t border-indigo-500/10" style={{ perspective: "1000px" }}>
                    <Reveal><p className="text-indigo-400/30 text-[10px] font-black uppercase tracking-[0.45em] mb-12">// Projects</p></Reveal>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {data.projects.map((p: any, i: number) => (
                            <TunnelCard key={i} p={p} i={i} progress={smoothProgress} />
                        ))}
                    </div>
                </section>
            )}

            {/* ── FOOTER ── */}
            <footer className="relative z-10 border-t border-indigo-500/10 py-16 px-6 md:px-16 max-w-6xl mx-auto">
                <Reveal>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h2 className="font-black text-3xl mb-1"
                                style={{ background: "linear-gradient(135deg, #fff 30%, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                                Initialize connection.
                            </h2>
                            {data?.email && <a href={`mailto:${data.email}`} className="text-indigo-400/60 hover:text-indigo-400 text-sm font-bold transition-colors">{data.email}</a>}
                        </div>
                        <div className="flex gap-4">
                            {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/25 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>}
                            {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-white/25 hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>}
                            {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-white/25 hover:text-sky-400 transition-colors"><Twitter className="w-5 h-5" /></a>}
                            {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-400/50 hover:text-yellow-400 transition-colors"><LeetCodeIcon className="w-5 h-5" /></a>}
                            {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="text-white/25 hover:text-white transition-colors"><Download className="w-5 h-5" /></a>}
                        </div>
                    </div>
                </Reveal>
            </footer>
        </div>
    );
}

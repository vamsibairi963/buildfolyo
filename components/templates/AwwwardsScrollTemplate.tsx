"use client";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink, Download, Mail, MapPin, ArrowDown, ChevronRight } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// ─── Animated section reveal ────────────────────────────────────────────────
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    return (
        <motion.div ref={ref} initial={{ opacity: 0, y: 48 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}>
            {children}
        </motion.div>
    );
}

// ─── Magnetic hover button ──────────────────────────────────────────────────
function MagLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
    return (
        <motion.a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer"
            whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className={`will-change-transform inline-flex items-center gap-2 font-black ${className}`}>
            {children}
        </motion.a>
    );
}

export default function AwwwardsScrollTemplate({ data }: { data: any }) {
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();
    const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

    // Hero parallax — works on any scroll container
    const heroY = useTransform(smooth, [0, 0.25], [0, -80]);
    const heroOpacity = useTransform(smooth, [0, 0.22], [1, 0]);
    const sectionScale = useTransform(smooth, [0.05, 0.25], [0.97, 1]);
    const bgHue = useTransform(smooth, [0, 1], [240, 190]);

    return (
        <div className="bg-[#06060F] text-white font-sans overflow-x-hidden">
            {/* Gradient noise bg overlay */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-30"
                style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(124,58,237,0.35) 0%, transparent 70%)" }} />

            {/* ══════════════════════════════════════
          HERO — fullscreen with big type
      ══════════════════════════════════════ */}
            <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center items-start px-6 md:px-16 lg:px-24 max-w-7xl mx-auto z-10">
                <motion.div style={{ y: heroY, opacity: heroOpacity }} className="will-change-transform w-full">
                    {/* Status badge */}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                        className="flex items-center gap-3 mb-12">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-white/40 text-xs font-bold uppercase tracking-[0.35em]">
                            {data?.role || "Software Engineer"} · Available
                        </span>
                    </motion.div>

                    {/* Giant name */}
                    <div className="overflow-hidden mb-4">
                        <motion.h1
                            initial={{ y: "100%" }} animate={{ y: 0 }}
                            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                            className="font-black leading-none tracking-tighter text-white"
                            style={{ fontSize: "clamp(3.5rem, 11vw, 10rem)", lineHeight: 0.88 }}>
                            {data?.name || "Your Name"}
                        </motion.h1>
                    </div>

                    {/* Sub-headline */}
                    <div className="overflow-hidden mb-10">
                        <motion.p
                            initial={{ y: "100%" }} animate={{ y: 0 }}
                            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                            className="text-white/25 font-light tracking-tight"
                            style={{ fontSize: "clamp(1.25rem, 3.5vw, 3rem)", lineHeight: 1.2 }}>
                            {data?.bio || "Building things for the internet."}
                        </motion.p>
                    </div>

                    {/* CTAs */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}
                        className="flex flex-wrap gap-4 items-center mb-8">
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <MagLink href={data.socials?.resume || data.resumeUrl}
                                className="bg-white text-black px-7 py-3.5 rounded-full text-sm hover:bg-gray-100 transition-colors shadow-2xl">
                                <Download className="w-4 h-4" /> Download Resume
                            </MagLink>
                        )}
                        {data?.socials?.leetcode && (
                            <MagLink href={data.socials.leetcode}
                                className="bg-yellow-400 text-gray-900 px-7 py-3.5 rounded-full text-sm hover:bg-yellow-300 transition-colors shadow-xl shadow-yellow-500/20">
                                <LeetCodeIcon className="w-4 h-4" /> LeetCode
                            </MagLink>
                        )}
                        {data?.email && (
                            <MagLink href={`mailto:${data.email}`}
                                className="border border-white/20 text-white px-7 py-3.5 rounded-full text-sm hover:bg-white/10 transition-colors">
                                <Mail className="w-4 h-4" /> Say Hello
                            </MagLink>
                        )}
                    </motion.div>

                    {data?.location && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                            className="text-white/20 text-sm flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" /> {data.location}
                        </motion.p>
                    )}
                </motion.div>

                {/* Scroll indicator */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
                    <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
                        <ArrowDown className="w-4 h-4" />
                    </motion.div>
                </motion.div>
            </section>

            {/* ══════════════════════════════════════
          SKILLS — marquee-style full bleed
      ══════════════════════════════════════ */}
            {data?.skills?.length > 0 && (
                <section className="relative z-10 py-20 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-6 md:px-16">
                        <Reveal>
                            <p className="text-white/15 text-[10px] font-black uppercase tracking-[0.5em] mb-12">Technical Stack</p>
                        </Reveal>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            {data.skills.map((s: string, i: number) => (
                                <Reveal key={i} delay={i * 0.035}>
                                    <motion.div
                                        whileHover={{ backgroundColor: "rgba(124,58,237,0.25)", borderColor: "rgba(167,139,250,0.5)", scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="will-change-transform border border-white/8 rounded-2xl px-5 py-4 bg-white/3 cursor-default">
                                        <span className="text-white/70 font-bold text-sm">{s}</span>
                                    </motion.div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ══════════════════════════════════════
          EXPERIENCE — editorial numbered list
      ══════════════════════════════════════ */}
            {data?.experience?.length > 0 && (
                <section className="relative z-10 py-24 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-6 md:px-16">
                        <Reveal>
                            <p className="text-white/15 text-[10px] font-black uppercase tracking-[0.5em] mb-16">Career</p>
                        </Reveal>
                        <div className="space-y-0">
                            {data.experience.map((j: any, i: number) => (
                                <Reveal key={i} delay={i * 0.1}>
                                    <div className="flex gap-8 py-10 border-b border-white/5 group cursor-default">
                                        <span className="text-white/10 font-black text-4xl tabular-nums w-12 flex-shrink-0 group-hover:text-violet-500/40 transition-colors">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <div className="flex-1 flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
                                            <div>
                                                <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-violet-200 transition-colors">{j.role}</h3>
                                                <p className="text-violet-400/80 font-bold mt-0.5">{j.company}</p>
                                                {j.description && <p className="text-white/30 text-sm mt-2 leading-relaxed max-w-xl">{j.description}</p>}
                                            </div>
                                            <span className="text-white/25 font-mono text-sm flex-shrink-0">{j.duration}</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-white/10 self-center opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ══════════════════════════════════════
          EDUCATION
      ══════════════════════════════════════ */}
            {data?.education?.length > 0 && (
                <section className="relative z-10 py-20 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-6 md:px-16">
                        <Reveal>
                            <p className="text-white/15 text-[10px] font-black uppercase tracking-[0.5em] mb-12">Education</p>
                        </Reveal>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {data.education.map((e: any, i: number) => (
                                <Reveal key={i} delay={i * 0.1}>
                                    <div className="border border-white/8 rounded-2xl p-6 bg-white/3 hover:bg-white/6 transition-colors hover:border-white/15">
                                        <p className="font-black text-white text-lg mb-1">{e.school}</p>
                                        <p className="text-violet-400/70 text-sm font-semibold">{e.degree}</p>
                                        <p className="text-white/20 text-xs mt-2 font-mono">{e.duration}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ══════════════════════════════════════
          PROJECTS — large editorial cards
      ══════════════════════════════════════ */}
            {data?.projects?.length > 0 && (
                <section className="relative z-10 py-24 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-6 md:px-16">
                        <Reveal>
                            <p className="text-white/15 text-[10px] font-black uppercase tracking-[0.5em] mb-16">Selected Work</p>
                        </Reveal>
                        <div className="space-y-5">
                            {data.projects.map((p: any, i: number) => (
                                <Reveal key={i} delay={i * 0.08}>
                                    <motion.div
                                        whileHover={{ paddingLeft: "2rem", backgroundColor: "rgba(255,255,255,0.04)" }}
                                        transition={{ type: "spring", stiffness: 200, damping: 25 }}
                                        className="will-change-transform border border-white/8 rounded-2xl p-7 group cursor-default transition-colors">
                                        <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                                            <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-violet-200 transition-colors">{p.title}</h3>
                                            <div className="flex items-center gap-3">
                                                {p.tech?.slice(0, 3).map((t: string, j: number) => (
                                                    <span key={j} className="text-[11px] font-bold bg-white/8 text-white/40 px-3 py-1.5 rounded-lg">{t}</span>
                                                ))}
                                                <div className="flex gap-2 ml-2">
                                                    {p.github && <a href={p.github} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="text-white/20 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>}
                                                    {p.link && <a href={p.link} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="text-white/20 hover:text-violet-400 transition-colors"><ExternalLink className="w-5 h-5" /></a>}
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-white/35 text-sm leading-relaxed">{p.desc}</p>
                                    </motion.div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ══════════════════════════════════════
          FOOTER CTA
      ══════════════════════════════════════ */}
            <section className="relative z-10 py-28 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <Reveal>
                        <h2 className="font-black text-white mb-6" style={{ fontSize: "clamp(2rem, 6vw, 5rem)", lineHeight: 1, letterSpacing: "-0.03em" }}>
                            Let's build<br /><span className="text-white/20">something great.</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <div className="flex flex-wrap gap-4 mt-10">
                            {data?.email && (
                                <MagLink href={`mailto:${data.email}`}
                                    className="bg-white text-black px-8 py-4 rounded-full text-base hover:bg-gray-100 transition-colors">
                                    <Mail className="w-5 h-5" /> {data.email}
                                </MagLink>
                            )}
                            {data?.socials?.github && (
                                <MagLink href={data.socials.github}
                                    className="border border-white/20 text-white px-8 py-4 rounded-full text-base hover:bg-white/10 transition-colors">
                                    <Github className="w-5 h-5" /> GitHub
                                </MagLink>
                            )}
                            {data?.socials?.leetcode && (
                                <MagLink href={data.socials.leetcode}
                                    className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-full text-base hover:bg-yellow-300 transition-colors">
                                    <LeetCodeIcon className="w-5 h-5" /> LeetCode
                                </MagLink>
                            )}
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}

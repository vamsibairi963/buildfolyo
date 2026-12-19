"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { Terminal as TerminalIcon, Github, Linkedin, ExternalLink, ChevronRight } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { Terminal, TypingAnimation, AnimatedSpan } from "@/components/magicui/terminal";

export default function TerminalTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();


  if (!data) return null;

  const username = (data?.name || "user").toLowerCase().replace(/\s+/g, "_");

  const navItems = [
    { label: "./boot", href: "#boot", show: true },
    { label: "ls /projects", href: "#projects", show: data.projects?.length > 0 },
    { label: "cat skills.json", href: "#skills", show: data.skills?.length > 0 },
    { label: "./connect.sh", href: "#connect", show: true },
  ].filter(item => item.show);

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono selection:bg-green-500/30 selection:text-black relative overflow-x-hidden scroll-smooth">
      
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,0,0.03)_0,transparent_100%)] pointer-events-none" />

      {/* ================= CLEAN NAVBAR ================= */}
      <nav className="sticky top-0 z-50 w-full border-b border-green-900/40 bg-black/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-3 flex items-center justify-between gap-4">
          <a href="#boot" className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors shrink-0">
            <TerminalIcon size={16} />
            <span className="hidden md:inline text-zinc-500">root@folyo:~#</span>
            <span>cd ~/{username}</span>
          </a>

          <div className="flex items-center gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded border border-green-900/50 bg-[#040404] px-3 py-1.5 text-xs sm:text-sm text-green-500/90 hover:text-green-300 transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ================= PAGE 1: HERO ================= */}
      <section id="boot" className="scroll-mt-24 min-h-screen w-full flex flex-col justify-center px-6 lg:px-12 relative z-10 pt-20 pb-10">
        <Terminal className="shadow-none md:shadow-[0_0_50px_rgba(34,197,94,0.1)]">
            <TypingAnimation>&gt; ./initialize_portfolio.sh --user=&quot;{data.name}&quot;</TypingAnimation>
            <AnimatedSpan className="text-green-400"><span className="text-green-600">[*]</span> Loading system profile...</AnimatedSpan>
            <AnimatedSpan className="text-blue-400 mt-4"><span className="bg-blue-500/20 px-2 py-0.5">ℹ ACCESS GRANTED</span></AnimatedSpan>
            
            {/* FIX: Removed the nested <div> that was causing the prop-bleed error */}
            <AnimatedSpan className="mt-4 block">
                <span className="text-zinc-500">NAME:</span> {data.name}
            </AnimatedSpan>
            
            {data.role && (
                <AnimatedSpan className="block">
                    <span className="text-zinc-500">ROLE:</span> {data.role}
                </AnimatedSpan>
            )}
            
            {data.bio && (
                <AnimatedSpan className="block">
                    <span className="text-zinc-500">BIO:</span> {data.bio}
                </AnimatedSpan>
            )}

            <TypingAnimation className="text-zinc-400 mt-6 text-xs md:text-sm">Success! Use the directory links above to navigate the file system.</TypingAnimation>
        </Terminal>
      </section>

      {/* ================= EXPERIENCE SECTION ================= */}
      {data.experience?.length > 0 && (
        <section className="scroll-mt-24 w-full px-6 lg:px-12 py-20 relative z-10">
            <div className="max-w-4xl w-full mx-auto">
                <div className="mb-10 text-xl font-bold flex items-center gap-3">
                    <span className="text-zinc-500">root@folyo:~#</span> cat /var/log/experience
                </div>
                <div className="space-y-12 border-l border-green-900/40 pl-6 ml-2">
                    {data.experience.map((exp, i: number) => (
                        <div key={i} className="relative">
                            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-black border-2 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                            <div className="flex flex-col gap-1">
                                <span className="text-zinc-500 text-xs uppercase tracking-widest">{exp.duration}</span>
                                <h4 className="text-xl font-bold text-green-400">{exp.role} @ {exp.company}</h4>
                                <p className="text-zinc-400 mt-2 max-w-2xl">{exp.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      )}

      {/* ================= PROJECTS SECTION ================= */}
      {data.projects?.length > 0 && (
        <section id="projects" className="scroll-mt-24 w-full px-6 lg:px-12 py-20 relative z-10">
            <div className="max-w-4xl w-full mx-auto">
                <div className="mb-10 text-xl font-bold flex items-center gap-3">
                    <span className="text-zinc-500">root@folyo:~#</span> ls -la /projects
                </div>
                <div className="flex flex-col border border-green-900/30 bg-[#020202] rounded-lg p-6 space-y-8">
                    {data.projects.map((project, i: number) => (
                        <div key={i} className="group flex flex-col gap-4 border-b border-green-900/20 pb-8 last:border-0 last:pb-0">
                            <div className="flex justify-between items-start">
                                <h4 className="text-2xl font-bold text-green-400 flex items-center gap-2">
                                    <span className="text-zinc-600 text-lg">drwxr-xr-x</span>
                                    {project.title.toLowerCase().replace(/\s+/g, '_')}
                                </h4>
                                <div className="flex gap-4">
                                    {project.github && <a href={project.github} target="_blank" className="text-zinc-500 hover:text-green-400 transition-colors"><Github size={20} /></a>}
                                    {project.link && <a href={project.link} target="_blank" className="text-zinc-500 hover:text-green-400 transition-colors"><ExternalLink size={20} /></a>}
                                </div>
                            </div>
                            <p className="text-zinc-400 leading-relaxed max-w-2xl pl-4 border-l-2 border-green-900/50">{project.desc}</p>
                            <div className="flex gap-2 flex-wrap pl-4 mt-2">
                                {project.tech?.map((t: string, index: number) => (
                                    <span key={index} className="text-xs px-2 py-1 bg-green-900/20 text-green-500 rounded border border-green-900/50">--{t.toLowerCase()}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      )}

      {/* ================= EDUCATION SECTION ================= */}
      {data.education?.length > 0 && (
        <section className="scroll-mt-24 w-full px-6 lg:px-12 py-20 relative z-10">
            <div className="max-w-4xl w-full mx-auto">
                <div className="mb-10 text-xl font-bold flex items-center gap-3">
                    <span className="text-zinc-500">root@folyo:~#</span> cat education.log
                </div>
                <div className="border border-green-900/30 bg-[#020202] rounded-lg p-6 font-mono space-y-6">
                    {data.education.map((edu, i: number) => (
                        <div key={i} className="flex gap-4">
                            <span className="text-green-800">[OK]</span>
                            <div>
                                <div className="text-green-300 font-bold">{edu.degree}</div>
                                <div className="text-zinc-500 text-sm">{edu.school} | {edu.duration}</div>
                                {edu.description && <p className="text-zinc-400 mt-1 text-sm">{edu.description}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      )}

      {/* ================= SKILLS SECTION ================= */}
      {data.skills?.length > 0 && (
        <section id="skills" className="scroll-mt-24 w-full px-6 lg:px-12 py-20 relative z-10">
            <div className="max-w-4xl w-full mx-auto">
                <div className="mb-10 text-xl font-bold flex items-center gap-3">
                    <span className="text-zinc-500">root@folyo:~#</span> cat skills.json
                </div>
                <div className="border border-green-900/30 bg-[#020202] rounded-lg p-6 sm:p-10 font-mono text-sm sm:text-base leading-loose overflow-x-auto scrollbar-none">
                    <span className="text-zinc-500">{`{`}</span><br/>
                    <span className="ml-4 text-zinc-300">&quot;capabilities&quot;</span><span className="text-zinc-500">: [</span><br/>
                    {data.skills.map((skill: string, i: number) => (
                        <span key={i} className="ml-8 text-green-400">
                            &quot;{skill}&quot;{i < data.skills.length - 1 ? <span className="text-zinc-500">,</span> : ""}<br/>
                        </span>
                    ))}
                    <span className="ml-4 text-zinc-500">{`]`}</span><br/>
                    <span className="text-zinc-500">{`}`}</span>
                </div>
            </div>
        </section>
      )}

      {/* ================= FOOTER ================= */}
      <section id="connect" className="scroll-mt-24 min-h-[40vh] w-full px-6 lg:px-12 py-20 relative z-10 border-t border-green-900/30">
        <div className="max-w-4xl w-full mx-auto flex flex-col items-start gap-10">
            <div className="text-xl font-bold flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <span className="text-zinc-500">root@folyo:~#</span> ./connect.sh
                </div>
            </div>

            {data.email && (
              <a href={`mailto:${data.email}`} className="text-2xl md:text-4xl font-bold border-b border-green-500 pb-2 hover:text-white transition-colors flex items-center gap-4">
                  <ChevronRight size={32} /> Ping {data.email}
              </a>
            )}

            <div className="flex flex-wrap gap-6 mt-10">
                {data.socials?.github && (
                    <a href={data.socials.github} target="_blank" className="text-green-700 hover:text-green-400 transition-colors flex items-center gap-2 underline">
                        <Github size={20} /> GitHub
                    </a>
                )}
                {data.socials?.linkedin && (
                    <a href={data.socials.linkedin} target="_blank" className="text-green-700 hover:text-green-400 transition-colors flex items-center gap-2 underline">
                        <Linkedin size={20} /> LinkedIn
                    </a>
                )}
                {data.socials?.leetcode && (
                    <a href={data.socials.leetcode} target="_blank" className="text-green-700 hover:text-green-400 transition-colors flex items-center gap-2 underline">
                        <LeetCodeIcon className="w-5 h-5 fill-current" /> LeetCode
                    </a>
                )}
            </div>
            
            <p className="text-zinc-600 text-xs mt-10">
                © {mounted ? new Date().getFullYear() : '2026'} {data.name}. End of session.
            </p>
        </div>
      </section>
    </div>
  );
}
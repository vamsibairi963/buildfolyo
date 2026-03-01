// @ts-nocheck
"use client";

import { motion } from "framer-motion";
import { Terminal as TerminalIcon, Github, Linkedin, Twitter, ExternalLink, ChevronRight } from "lucide-react";

// Import your brand new Magic UI components!
import { Terminal, TypingAnimation, AnimatedSpan } from "@/components/magicui/terminal";

export default function TerminalTemplate({ data }: { data: any }) {
  const navItems = [
    { label: "./boot", href: "#boot" },
    { label: "ls /projects", href: "#projects" },
    { label: "cat skills.json", href: "#skills" },
    { label: "./connect.sh", href: "#connect" },
  ];

  const username = (data?.name || "user").toLowerCase().replace(/\s+/g, "_");

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono selection:bg-green-500/30 selection:text-black relative overflow-x-hidden scroll-smooth">
      
      {/* Background Matrix-style glow */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,0,0.03)_0,transparent_100%)] pointer-events-none" />

      {/* ================= TERMINAL NAVBAR ================= */}
      <nav className="sticky top-0 z-50 w-full border-b border-green-900/40 bg-black/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-3 flex items-center justify-between gap-4">
          <a href="#boot" className="hidden md:flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors">
            <TerminalIcon size={16} />
            <span className="text-zinc-500">root@devdeck:~#</span>
            <span>cd /home/{username}</span>
          </a>

          <div className="md:hidden flex items-center gap-2 text-green-400 shrink-0">
            <TerminalIcon size={15} />
            <span className="text-xs text-zinc-500">root@devdeck:~#</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded border border-green-900/50 bg-[#040404] px-3 py-1.5 text-xs sm:text-sm text-green-500/90 hover:text-green-300 hover:border-green-700 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ================= PAGE 1: MAGIC UI TERMINAL HERO ================= */}
      <section id="boot" className="scroll-mt-24 min-h-screen w-full flex flex-col justify-center px-6 lg:px-12 relative z-10 pt-20 pb-10">
        
        {/* OPTIMIZED: Disabled heavy drop-shadow on mobile */}
        <Terminal className="shadow-none md:shadow-[0_0_50px_rgba(34,197,94,0.1)]">
            <TypingAnimation>&gt; ./initialize_portfolio.sh --user="{data.name}"</TypingAnimation>
            
            <AnimatedSpan className="text-green-400">
                <span className="text-green-600">[*]</span> Authenticating user...
            </AnimatedSpan>
            <AnimatedSpan className="text-green-400">
                <span className="text-green-600">[*]</span> Loading profile data...
            </AnimatedSpan>
            <AnimatedSpan className="text-green-400">
                <span className="text-green-600">[*]</span> Fetching active modules...
            </AnimatedSpan>
            
            <AnimatedSpan className="text-blue-400 mt-4">
                <span className="bg-blue-500/20 text-blue-400 px-2 py-0.5">ℹ SYSTEM ACCESS GRANTED</span>
            </AnimatedSpan>

            <TypingAnimation className="text-green-300 mt-4" delay={500}>
                Initializing GUI variables...
            </TypingAnimation>

            <AnimatedSpan className="mt-4">
                <span className="text-zinc-500">NAME:</span> {data.name}
            </AnimatedSpan>
            <AnimatedSpan>
                <span className="text-zinc-500">ROLE:</span> {data.role}
            </AnimatedSpan>
            <AnimatedSpan>
                <span className="text-zinc-500">BIO:</span> {data.bio}
            </AnimatedSpan>

            <TypingAnimation className="text-zinc-400 mt-6 text-xs md:text-sm">
                Success! Portfolio initialized. Scroll down to execute further commands.
            </TypingAnimation>
        </Terminal>

      </section>

      {/* ================= PAGE 2: PROJECTS (Directory Format) ================= */}
      <section id="projects" className="scroll-mt-24 min-h-screen w-full flex flex-col justify-center px-6 lg:px-12 py-20 relative z-10">
        <div className="max-w-4xl w-full mx-auto">
            
            <div className="mb-10 text-xl font-bold flex items-center gap-3">
                <span className="text-zinc-500">root@devdeck:~#</span> ls -la /projects
            </div>

            <div className="flex flex-col border border-green-900/30 bg-[#020202] rounded-lg p-6 space-y-8">
                {data.projects?.map((project: any, i: number) => (
                    <div key={i} className="group flex flex-col gap-4 border-b border-green-900/20 pb-8 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start">
                            <h4 className="text-2xl font-bold text-green-400 flex items-center gap-2">
                                <span className="text-zinc-600 text-lg">drwxr-xr-x</span>
                                {project.title.toLowerCase().replace(/\s+/g, '_')}
                            </h4>
                            <div className="flex gap-4">
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-green-400 transition-colors">
                                        <Github size={20} />
                                    </a>
                                )}
                                {project.link && (
                                    <a href={project.link} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-green-400 transition-colors">
                                        <ExternalLink size={20} />
                                    </a>
                                )}
                            </div>
                        </div>
                        
                        <p className="text-zinc-400 leading-relaxed max-w-2xl pl-4 border-l-2 border-green-900/50">
                            {project.desc}
                        </p>

                        <div className="flex gap-2 flex-wrap pl-4 mt-2">
                            {project.tech?.map((t: string, index: number) => (
                                <span key={index} className="text-xs px-2 py-1 bg-green-900/20 text-green-500 rounded border border-green-900/50">
                                    --{t.toLowerCase()}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* ================= PAGE 3: SKILLS (JSON Format) ================= */}
      <section id="skills" className="scroll-mt-24 min-h-[60vh] w-full flex flex-col justify-center px-6 lg:px-12 py-20 relative z-10">
        <div className="max-w-4xl w-full mx-auto">
            
            <div className="mb-10 text-xl font-bold flex items-center gap-3">
                <span className="text-zinc-500">root@devdeck:~#</span> cat skills.json
            </div>

            <div className="border border-green-900/30 bg-[#020202] rounded-lg p-6 sm:p-10 font-mono text-sm sm:text-base leading-loose overflow-x-auto">
                <span className="text-zinc-500">{`{`}</span><br/>
                <span className="ml-4 text-zinc-300">"capabilities"</span><span className="text-zinc-500">: [</span><br/>
                
                {data.skills?.map((skill: string, i: number) => (
                    <span key={i} className="ml-8 text-green-400">
                        "{skill}"{i < data.skills.length - 1 ? <span className="text-zinc-500">,</span> : ""}<br/>
                    </span>
                ))}
                
                <span className="ml-4 text-zinc-500">{`]`}</span><br/>
                <span className="text-zinc-500">{`}`}</span>
            </div>

        </div>
      </section>

      {/* ================= PAGE 4: FOOTER (Execute Script) ================= */}
      <section id="connect" className="scroll-mt-24 min-h-[40vh] w-full flex flex-col px-6 lg:px-12 py-20 relative z-10 border-t border-green-900/30">
        <div className="max-w-4xl w-full mx-auto flex flex-col items-start gap-10">
            
            <div className="text-xl font-bold flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <span className="text-zinc-500">root@devdeck:~#</span> ./connect.sh
                </div>
                <div className="text-green-500 animate-pulse">
                    Initiating secure handshake...
                </div>
            </div>

            <a href={`mailto:${data.email}`} className="text-2xl md:text-4xl font-bold border-b border-green-500 pb-2 hover:text-white hover:border-white transition-colors flex items-center gap-4">
                <ChevronRight size={32} /> Ping {data.email}
            </a>

            <div className="flex gap-6 mt-10">
                {data.socials?.github && (
                    <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-green-700 hover:text-green-400 transition-colors flex items-center gap-2">
                        <Github size={20} /> <span className="underline">GitHub</span>
                    </a>
                )}
                {data.socials?.linkedin && (
                    <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-green-700 hover:text-green-400 transition-colors flex items-center gap-2">
                        <Linkedin size={20} /> <span className="underline">LinkedIn</span>
                    </a>
                )}
            </div>

        </div>
      </section>

    </div>
  );
}
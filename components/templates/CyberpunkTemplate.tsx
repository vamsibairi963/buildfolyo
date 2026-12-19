import type { PortfolioData } from "@/types/portfolio";
import { Github, Linkedin, Twitter, Mail, ExternalLink } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function CyberpunkTemplate({ data }: { data: PortfolioData }) {
  if (!data) return null;
  const normalizedName = typeof data.name === "string" ? data.name.trim() : "";
  const fullName = normalizedName || "Anonymous Dev";
  const resumeLink = data.socials?.resume || data.resumeUrl || "";
  const hasResumeLink = Boolean(resumeLink);
  const projectCount = Array.isArray(data.projects) ? data.projects.length : 0;
  const [firstName, ...otherNames] = fullName.split(/\s+/);
  const remainingName = otherNames.join(" ");
  const nameBadge = fullName
    .split(/\s+/)
    .map((part: string) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    // OPTIMIZED: Added overflow-x-hidden to prevent accidental mobile scrolling
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-mono selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">

      {/* ========================================= */}
      {/* 1. THE TEMPLATE SPECIFIC NAVBAR           */}
      {/* ========================================= */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-zinc-950/80 border-b border-zinc-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-cyan-500/40 bg-cyan-500/10 text-[11px] font-bold tracking-wider text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.2)]">
              {nameBadge}
            </span>
            <div className="leading-tight">
              <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">Cyber Portfolio</p>
              <p className="text-cyan-300 font-semibold text-base tracking-wide">{fullName}</p>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-semibold text-zinc-400">
            <a href="#about" className="hover:text-cyan-400 transition-colors">{"//"} About</a>
            {data.experience?.length > 0 && (
              <a href="#experience" className="hover:text-purple-400 transition-colors">{"//"} Experience</a>
            )}
            {data.projects?.length > 0 && (
              <a href="#projects" className="hover:text-cyan-400 transition-colors">{"//"} Projects</a>
            )}
            {data.education?.length > 0 && (
              <a href="#education" className="hover:text-purple-400 transition-colors">{"//"} Education</a>
            )}
            {data.skills?.length > 0 && (
              <a href="#skills" className="hover:text-cyan-400 transition-colors">{"//"} Skills</a>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6">

        {/* ========================================= */}
        {/* 2. HERO SECTION                           */}
        {/* ========================================= */}
        <section id="about" className="py-32 md:py-40">
          <div className="inline-block px-3 py-1 mb-6 border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-bold tracking-widest uppercase">
            Interface Ready
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold leading-[1.05] mb-6 tracking-tight">
            {/* OPTIMIZED: Removed heavy text drop-shadow on mobile */}
            <span className="bg-gradient-to-r from-cyan-200 via-white to-purple-300 bg-clip-text text-transparent drop-shadow-none md:drop-shadow-[0_0_18px_rgba(56,189,248,0.35)]">
              {firstName}
            </span>
            {remainingName && <span className="block md:inline md:ml-3 text-zinc-100">{remainingName}</span>}
          </h1>
          <div className="mb-8 h-px w-44 bg-gradient-to-r from-cyan-500/60 via-purple-500/40 to-transparent"></div>
          
          {/* OPTIMIZED: Removed misplaced LeetCode icon from here */}
          <h2 className="text-xl md:text-2xl text-purple-300/90 font-semibold mb-8 flex items-center gap-3">
            <span className="text-cyan-500">{'>'}</span> {data.role}
          </h2>
          
          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed mb-10 border-l-2 border-zinc-800 pl-6">
            {data.bio}
          </p>

          <div className="mb-6">
            <a
              href={resumeLink || "#"}
              target={hasResumeLink ? "_blank" : undefined}
              rel={hasResumeLink ? "noreferrer" : undefined}
              onClick={!hasResumeLink ? (e) => e.preventDefault() : undefined}
              // OPTIMIZED: Button shadow disabled on mobile
              className="inline-flex items-center gap-2 px-5 py-3 bg-cyan-500/10 border border-cyan-500/40 rounded-lg text-cyan-300 font-semibold hover:bg-cyan-500/20 hover:text-cyan-200 transition-all shadow-none md:shadow-[0_0_24px_rgba(34,211,238,0.2)]"
            >
              Resume <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {data.socials?.github && (
              <a href={data.socials.github} target="_blank" rel="noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white hover:border-cyan-500 transition-all shadow-lg hover:shadow-cyan-500/20">
                <Github className="w-5 h-5" />
              </a>
            )}
            {data.socials?.linkedin && (
              <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white hover:border-cyan-500 transition-all shadow-lg hover:shadow-cyan-500/20">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {data.socials?.twitter && (
              <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white hover:border-cyan-500 transition-all shadow-lg hover:shadow-cyan-500/20">
                <Twitter className="w-5 h-5" />
              </a>
            )}
            {data.socials?.leetcode && (
              <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-yellow-400 hover:border-yellow-500 transition-all shadow-lg hover:shadow-yellow-500/20">
                <LeetCodeIcon className="w-5 h-5" />
              </a>
            )}
            {data.email && (
              <a href={`mailto:${data.email}`} className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white hover:border-cyan-500 transition-all shadow-lg hover:shadow-cyan-500/20">
                <Mail className="w-5 h-5" />
              </a>
            )}
          </div>
        </section>

        {/* ========================================= */}
        {/* 3. EXPERIENCE SECTION                     */}
        {/* ========================================= */}
        {data.experience?.length > 0 && (
          <section id="experience" className="py-20 border-t border-zinc-800/50">
            <h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-2">
              <span className="text-purple-400">#</span> Work_History
            </h3>
            <div className="space-y-8">
              {data.experience.map((exp, index: number) => (
                <div key={index} className="relative pl-6 border-l-2 border-zinc-800/80 hover:border-cyan-500/50 transition-colors group">
                  {/* Glowing dot indicator */}
                  <div className="absolute w-3 h-3 bg-zinc-950 border-2 border-cyan-500/50 rounded-full -left-[7px] top-1.5 group-hover:border-cyan-400 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-all" />
                  
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 mb-3">
                    <h4 className="text-xl font-bold text-zinc-100 group-hover:text-cyan-100 transition-colors">{exp.role}</h4>
                    <span className="text-cyan-400 font-semibold">@ {exp.company}</span>
                    <span className="text-zinc-500 text-sm md:ml-auto font-mono tracking-wider border border-zinc-800/80 bg-zinc-900/50 px-2 py-0.5 rounded">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========================================= */}
        {/* 4. PROJECTS SECTION                       */}
        {/* ========================================= */}
        {data.projects?.length > 0 && (
          <section id="projects" className="py-20 border-t border-zinc-800/50">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-2">Mission Archive</p>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <span className="text-cyan-400">#</span> Executable_Files
                </h3>
              </div>
              <span className="inline-flex items-center px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-[11px] font-bold uppercase tracking-[0.18em] text-purple-200">
                {projectCount} Missions Loaded
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.projects.map((project, index: number) => {
                const techStack = Array.isArray(project.tech) ? project.tech : [];
                const liveLink = typeof project.link === "string" ? project.link : "";
                const repoLink = typeof project.github === "string" ? project.github : "";
                const primaryLink = liveLink || repoLink;

                return (
                  <article key={index} className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-gradient-to-b from-zinc-900/95 via-zinc-900/80 to-black/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/60 shadow-none md:hover:shadow-[0_18px_45px_rgba(168,85,247,0.18)]">
                    <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.2),transparent_40%)] will-change-opacity"></div>
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-cyan-500/80 via-purple-500/70 to-transparent opacity-40 group-hover:opacity-100 transition-opacity will-change-opacity"></div>

                    <div className="relative z-10 flex justify-between items-start gap-4 mb-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.26em] text-zinc-500 mb-2">
                          Mission {String(index + 1).padStart(2, "0")}
                        </p>
                        <h4 className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors">
                          {project.title || "Untitled Project"}
                        </h4>
                      </div>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase border ${liveLink ? "border-cyan-500/40 bg-cyan-500/10 text-cyan-300" : "border-zinc-700 bg-zinc-800/70 text-zinc-400"}`}>
                        {liveLink ? "Live" : "Archive"}
                      </span>
                    </div>

                    <p className="text-zinc-400 text-sm leading-relaxed mb-6 min-h-[72px] relative z-10">
                      {project.desc || "No mission brief provided."}
                    </p>

                    <div className="flex flex-wrap gap-2 relative z-10">
                      {techStack.slice(0, 6).map((tech: string, i: number) => (
                        <span key={i} className="text-[10px] font-bold text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                      {techStack.length > 6 && (
                        <span className="text-[10px] font-bold text-zinc-300 bg-zinc-800/80 border border-zinc-700 px-2 py-1 rounded">
                          +{techStack.length - 6}
                        </span>
                      )}
                    </div>

                    <div className="relative z-10 mt-6 pt-5 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {repoLink && (
                          <a href={repoLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-zinc-700 bg-zinc-900/60 text-zinc-300 hover:text-cyan-300 hover:border-cyan-500/50 transition-colors">
                            <Github className="w-4 h-4" /> Code
                          </a>
                        )}
                        {liveLink && (
                          <a href={liveLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 transition-colors">
                            <ExternalLink className="w-4 h-4" /> Live
                          </a>
                        )}
                      </div>

                      {primaryLink && (
                        <a href={primaryLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-purple-300 transition-colors">
                          Inspect <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ========================================= */}
        {/* 5. EDUCATION SECTION                      */}
        {/* ========================================= */}
        {data.education?.length > 0 && (
          <section id="education" className="py-20 border-t border-zinc-800/50">
            <h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-2">
              <span className="text-purple-400">#</span> Academic_Records
            </h3>
            <div className="space-y-8">
              {data.education.map((edu, index: number) => (
                <div key={index} className="relative pl-6 border-l-2 border-zinc-800/80 hover:border-purple-500/50 transition-colors group">
                  {/* Glowing dot indicator */}
                  <div className="absolute w-3 h-3 bg-zinc-950 border-2 border-purple-500/50 rounded-full -left-[7px] top-1.5 group-hover:border-purple-400 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.5)] transition-all" />
                  
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 mb-3">
                    <h4 className="text-xl font-bold text-zinc-100 group-hover:text-purple-100 transition-colors">{edu.degree}</h4>
                    <span className="text-purple-400 font-semibold">@ {edu.school}</span>
                    <span className="text-zinc-500 text-sm md:ml-auto font-mono tracking-wider border border-zinc-800/80 bg-zinc-900/50 px-2 py-0.5 rounded">
                      {edu.duration}
                    </span>
                  </div>
                  {edu.description && (
                    <p className="text-zinc-400 leading-relaxed text-sm">
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========================================= */}
        {/* 6. SKILLS SECTION                         */}
        {/* ========================================= */}
        {data.skills?.length > 0 && (
          <section id="skills" className="py-20 border-t border-zinc-800/50">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <span className="text-cyan-400">#</span> Tech_Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill: string, index: number) => (
                <span key={index} className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-cyan-300 rounded-md text-sm font-semibold shadow-inner hover:bg-cyan-500/10 hover:border-cyan-500/40 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

      </main>

      {/* ========================================= */}
      {/* 7. THE TEMPLATE SPECIFIC FOOTER           */}
      {/* ========================================= */}
      <footer className="border-t border-zinc-900 bg-black py-8 mt-10 text-center">
        <p className="text-zinc-600 text-sm font-semibold">
          SYSTEM.HALTED // <span className="text-zinc-400">© {new Date().getFullYear()} {data.name}</span>
        </p>
      </footer>

    </div>
  );
}
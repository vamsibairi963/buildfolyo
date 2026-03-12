"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Mail, Linkedin, Globe, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function DailyDeveloperTemplate({ data }: { data: any }) {
  // 1. HYDRATION ERROR PREVENTION
  const [mounted, setMounted] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    // Generate date strictly on the client side
    setToday(new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }));
    setMounted(true);
  }, []);

  if (!mounted || !data) return null;

  // 2. STRICT EXISTENCE CHECKS
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;
  const hasSocials = data.socials && (data.socials.github || data.socials.linkedin || data.socials.twitter || data.socials.leetcode);
  const hasBioOrContact = data.bio || data.email || hasSocials;

  // 3. DYNAMIC NEWSPAPER COLUMN SIZING
  // We calculate how many of the 3 main columns exist, and adjust their widths so there is NEVER empty space.
  const showLeft = hasBioOrContact;
  const showMid = hasProjects;
  const showRight = hasSkills || hasExperience || hasEducation;
  
  const activeCols = [showLeft, showMid, showRight].filter(Boolean).length;
  
  const leftClass = activeCols === 3 ? 'md:col-span-4' : activeCols === 2 ? 'md:col-span-6' : 'md:col-span-12';
  const midClass = activeCols === 3 ? 'md:col-span-5' : activeCols === 2 ? 'md:col-span-6' : 'md:col-span-12';
  const rightClass = activeCols === 3 ? 'md:col-span-3' : activeCols === 2 ? 'md:col-span-6' : 'md:col-span-12';

  return (
    // Aged paper background color. Extremely lightweight on mobile.
    <div className="min-h-screen bg-[#F4F1EA] text-[#1A1A1A] font-serif p-4 md:p-8 selection:bg-[#1A1A1A] selection:text-[#F4F1EA]">
      
      <div className="max-w-6xl mx-auto border-t-4 border-b-4 border-[#1A1A1A] py-8 md:py-12">
        
        {/* --- NEWSPAPER MASTHEAD --- */}
        <header className="text-center mb-12 border-b-2 border-[#1A1A1A] pb-8">
          <div className="flex justify-between items-center text-[10px] md:text-xs font-sans font-bold uppercase tracking-[0.3em] mb-6 border-b border-[#1A1A1A]/20 pb-2">
            <span>Vol. LXIV ... No. 32,854</span>
            <span className="hidden md:block">The Professional Identity Gazette</span>
            <span>{today}</span>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-9xl font-black uppercase tracking-tighter mb-4 will-change-transform"
          >
            {data?.name || "THE DEVELOPER"}
          </motion.h1>
          
          <div className="flex justify-center items-center gap-4 text-xl md:text-3xl italic font-medium border-y-2 border-[#1A1A1A] py-3">
            "{data?.role || "Engineering Visionary"} Shakes Up Industry Standards"
          </div>
        </header>

        {/* --- MAIN PAGE CONTENT --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* LEFT COLUMN: THE EDITORIAL (Bio & Contact) */}
          {showLeft && (
            <section className={`${leftClass} border-r-0 md:border-r border-[#1A1A1A]/30 pr-0 md:pr-8`}>
              <h2 className="text-xs font-sans font-black uppercase tracking-widest mb-6 bg-[#1A1A1A] text-[#F4F1EA] inline-block px-2 py-1">
                Lead Editorial
              </h2>
              <div className="space-y-6">
                {data.bio && (
                  <>
                    <p className="text-xl leading-snug font-bold first-letter:text-6xl first-letter:font-black first-letter:mr-3 first-letter:float-left">
                      {data.bio}
                    </p>
                    <div className="w-full h-px bg-[#1A1A1A]/20"></div>
                  </>
                )}
                
                {/* Contact Links as "Classifieds" */}
                {(data.email || hasSocials) && (
                  <div className="space-y-4 pt-4">
                      <h3 className="text-sm font-sans font-black uppercase underline decoration-2 underline-offset-4">Dispatch Channels:</h3>
                      <div className="flex flex-col gap-3 font-sans font-bold text-sm">
                        {data.email && (
                          <a href={`mailto:${data.email}`} className="hover:line-through flex items-center gap-2">
                            <Mail size={14} /> {data.email}
                          </a>
                        )}
                        {data.socials?.github && (
                          <a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:line-through flex items-center gap-2">
                            <Github size={14} /> GITHUB.COM/ARCHIVE
                          </a>
                        )}
                        {data.socials?.linkedin && (
                          <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="hover:line-through flex items-center gap-2">
                            <Linkedin size={14} /> LINKEDIN.COM/IN/PRO
                          </a>
                        )}
                        {data.socials?.twitter && (
                          <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="hover:line-through flex items-center gap-2">
                            <Twitter size={14} /> TWITTER.COM/LATEST
                          </a>
                        )}
                        {data.socials?.leetcode && (
                          <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:line-through flex items-center gap-2">
                            <LeetCodeIcon className="w-3.5 h-3.5" /> LEETCODE.COM/DEV
                          </a>
                        )}
                      </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* MIDDLE COLUMN: PROJECT REPORTS */}
          {showMid && (
            <section className={`${midClass} space-y-12`}>
              <h2 className="text-xs font-sans font-black uppercase tracking-widest mb-6 border-b-2 border-[#1A1A1A] pb-1">
                Special Report: Major Deployments
              </h2>
              
              {data.projects.map((project: any, i: number) => (
                <article key={i} className="group cursor-default pb-8 border-b border-[#1A1A1A]/10 last:border-0">
                    <p className="text-[10px] font-sans font-bold text-gray-500 uppercase mb-2">Issue #{400 + i} // Built with {project.tech?.[0] || "Code"}</p>
                    <h3 className="text-3xl font-black leading-none mb-4 group-hover:underline decoration-4 underline-offset-4 transition-all">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-6 italic">
                      "{project.desc}"
                    </p>
                    <div className="flex items-center gap-6">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[10px] font-sans font-black uppercase border-2 border-[#1A1A1A] px-2 py-1 hover:bg-[#1A1A1A] hover:text-[#F4F1EA] transition-all">
                          Live Site <ExternalLink size={10} />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="text-[10px] font-sans font-black uppercase underline decoration-2 underline-offset-2">
                          View Source
                        </a>
                      )}
                    </div>
                </article>
              ))}
            </section>
          )}

          {/* RIGHT COLUMN: RECAP, SKILLS, EXPERIENCE, EDUCATION */}
          {showRight && (
            <section className={`${rightClass} bg-[#1A1A1A]/5 p-6 border border-[#1A1A1A]/10 h-fit`}>
              <h2 className="text-xs font-sans font-black uppercase tracking-widest mb-8 text-center border-b border-[#1A1A1A] pb-2">
                Professional Profile
              </h2>
              
              {/* Skills as "Market Data" */}
              {hasSkills && (
                <div className="space-y-6 mb-12">
                    <h3 className="text-xs font-sans font-black uppercase mb-6 text-[#1A1A1A]/70">Technical Statistics</h3>
                    {data.skills.map((skill: string, i: number) => (
                      <div key={i} className="flex flex-col gap-1">
                        <div className="flex justify-between items-end">
                            <span className="text-sm font-black uppercase leading-none">{skill}</span>
                            <span className="text-[10px] font-sans font-bold text-green-800 leading-none">▲ {80 + (i * 2)}%</span>
                        </div>
                        <div className="w-full h-[2px] bg-[#1A1A1A]/10 mt-1">
                            <motion.div 
                              initial={{ width: 0 }} whileInView={{ width: `${80 + (i * 2)}%` }}
                              className="h-full bg-[#1A1A1A] will-change-transform"
                            />
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {/* Experience as "Career Briefs" */}
              {hasExperience && (
                <div className={`space-y-6 mb-12 ${hasSkills ? 'pt-8 border-t-4 border-double border-[#1A1A1A]/30' : ''}`}>
                    <h3 className="text-xs font-sans font-black uppercase mb-6 text-[#1A1A1A]/70">Career Briefs</h3>
                    {data.experience.map((job: any, i: number) => (
                      <div key={i} className="text-xs leading-tight">
                          <span className="font-black uppercase">{job.role}</span>
                          <span className="mx-2 text-gray-500 font-sans tracking-tighter">({job.duration})</span>
                          <p className="mt-2 text-gray-600 border-l-2 border-[#1A1A1A]/10 pl-2">{job.company}</p>
                          {job.description && (
                            <p className="mt-2 text-gray-500 font-sans leading-relaxed text-[11px]">{job.description || job.desc}</p>
                          )}
                      </div>
                    ))}
                </div>
              )}

              {/* Education as "Academic Records" */}
              {hasEducation && (
                <div className={`space-y-6 ${hasSkills || hasExperience ? 'pt-8 border-t-4 border-double border-[#1A1A1A]/30' : ''}`}>
                    <h3 className="text-xs font-sans font-black uppercase mb-6 text-[#1A1A1A]/70">Academic Records</h3>
                    {data.education.map((edu: any, i: number) => (
                      <div key={i} className="text-xs leading-tight">
                          <span className="font-black uppercase">{edu.school || edu.institution}</span>
                          <span className="mx-2 text-gray-500 font-sans tracking-tighter">({edu.duration || edu.year})</span>
                          <p className="mt-2 text-gray-800 border-l-2 border-[#1A1A1A]/20 pl-2 font-bold italic">{edu.degree}</p>
                      </div>
                    ))}
                </div>
              )}
            </section>
          )}

        </div>

        {/* --- FOOTER QUOTE --- */}
        <footer className="mt-16 pt-8 border-t-2 border-[#1A1A1A] flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="text-[10px] font-sans font-bold uppercase tracking-[0.4em] text-center md:text-left">
             © {new Date().getFullYear()} {data?.name || "DEVELOPER"} EXCLUSIVE ... WORLDWIDE DISTRIBUTION
           </div>
           <div className="flex items-center gap-2">
              <Globe size={16} />
              <span className="text-sm font-bold italic underline decoration-1 underline-offset-4">Read full profile digitally</span>
           </div>
        </footer>

      </div>
    </div>
  );
}
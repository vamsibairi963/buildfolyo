"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import NeoNavbar from "@/components/portfolio-blocks/Navbars/NeoNavbar";
import NeoFooter from "@/components/portfolio-blocks/Footers/NeoFooter";
import { ArrowUpRight, Code, Zap, Github, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function NeoBrutalistTemplate({ data }: any) {
  // 1. HYDRATION ERROR PREVENTION
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!data || !mounted) return null;

  // 2. STRICT EXISTENCE CHECKS
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    // Harish Yellow Background!
    <div className="min-h-screen bg-[#FFE800] text-black font-sans selection:bg-[#FF90E8] selection:text-black">
      
      {/* 1. IMPORTED NEO NAVBAR */}
      <NeoNavbar data={data} />

      <main className="max-w-6xl mx-auto px-6 pt-40 pb-32 overflow-hidden">
        
        {/* 🌟 CHUNKY HERO SECTION 🌟 */}
        <section id="home" className="min-h-[60vh] flex flex-col justify-center items-center text-center relative z-10">
          
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-col items-center will-change-transform will-change-opacity">
             
             {/* Playful Floating Badge */}
             <div className="px-6 py-2 bg-white border-4 border-black font-black uppercase tracking-widest text-sm rounded-full shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-10 rotate-[-2deg] flex items-center gap-2">
               <Zap className="w-4 h-4 text-[#FF90E8] fill-[#FF90E8]" /> Ready to ship
             </div>
             
             <h1 className="text-6xl md:text-8xl lg:text-[8rem] font-black uppercase tracking-tighter leading-[0.9] mb-8">
               {data?.name?.split(" ")[0] || "Hello"} <br/>
               <span className="text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]" style={{ WebkitTextStroke: "4px #000" }}>
                 {data?.name?.split(" ")[1] || "World"}
               </span>
             </h1>

             <p className="text-xl md:text-3xl font-bold max-w-3xl border-4 border-black bg-white p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)]">
               I am a <span className="text-[#90A8ED] underline decoration-4 underline-offset-4">{data?.role || "Builder"}</span>. <br/>
               {data?.bio || "I design and build things on the internet that actually stand out from the boring corporate noise."}
             </p>

             {/* Brutalist Social Icons (LeetCode Included!) */}
             <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="w-14 h-14 bg-white border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all rounded-lg"><Github className="w-6 h-6" /></a>}
                {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="w-14 h-14 bg-white border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all rounded-lg"><Linkedin className="w-6 h-6" /></a>}
                {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="w-14 h-14 bg-white border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all rounded-lg"><Twitter className="w-6 h-6" /></a>}
                {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="w-14 h-14 bg-[#FF90E8] border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all rounded-lg"><LeetCodeIcon className="w-6 h-6" /></a>}
             </div>

          </motion.div>
        </section>

        {/* 🌟 LOUD SKILLS TAGS 🌟 */}
        {hasSkills && (
          <motion.section id="skills" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-24 flex flex-col items-center text-center will-change-transform will-change-opacity">
            <h2 className="text-4xl font-black uppercase mb-12 flex items-center gap-4">
               <Code className="w-10 h-10" /> My Arsenal
            </h2>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl">
              {data.skills.map((skill: string, i: number) => {
                const colors = ["bg-white", "bg-[#FF90E8]", "bg-[#90A8ED]"];
                const bgColor = colors[i % colors.length];
                
                return (
                  <div key={i} className={`px-6 py-3 ${bgColor} border-4 border-black font-black uppercase text-sm md:text-base rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-transform cursor-pointer will-change-transform`}>
                    {skill}
                  </div>
                )
              })}
            </div>
          </motion.section>
        )}

        {/* 🌟 BRUTALIST PROJECT GRID 🌟 */}
        {hasProjects && (
          <motion.section id="work" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-24 will-change-transform will-change-opacity">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-16 text-center">Stuff I Built</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {data.projects.map((project: any, i: number) => (
                 <a 
                   href={project.link || project.github || "#"} 
                   target="_blank" rel="noreferrer"
                   key={i} 
                   className="group block bg-white border-4 border-black rounded-[2rem] p-8 shadow-[12px_12px_0px_rgba(0,0,0,1)] hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all will-change-transform"
                 >
                    <div className="flex justify-between items-start mb-6">
                       <h3 className="text-3xl font-black uppercase tracking-tight">{project.title}</h3>
                       <div className="w-12 h-12 bg-[#FF90E8] border-4 border-black rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform will-change-transform">
                          <ArrowUpRight className="w-6 h-6" />
                       </div>
                    </div>
                    
                    <p className="text-lg font-bold text-gray-800 mb-8 border-b-4 border-black pb-8">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-2">
                       {project.tech?.map((t: string, j: number) => (
                         <span key={j} className="px-3 py-1 bg-gray-200 border-2 border-black font-bold text-xs uppercase rounded-md">
                           {t}
                         </span>
                       ))}
                    </div>
                 </a>
               ))}
            </div>
          </motion.section>
        )}

        {/* 🌟 CHUNKY EXPERIENCE 🌟 */}
        {hasExperience && (
          <motion.section id="experience" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-24 will-change-transform will-change-opacity">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-16 text-center">My Journey</h2>
            
            <div className="flex flex-col gap-8 max-w-4xl mx-auto">
               {data.experience.map((exp: any, i: number) => (
                 <div key={i} className="bg-white border-4 border-black rounded-[2rem] p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-transform">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-4 border-black pb-4 mb-4 gap-4">
                       <h3 className="text-3xl font-black uppercase tracking-tight">{exp.role}</h3>
                       <span className="text-xl font-bold bg-[#FF90E8] border-2 border-black px-4 py-1 rounded-full whitespace-nowrap">{exp.duration}</span>
                    </div>
                    <h4 className="text-xl font-bold mb-4 uppercase">{exp.company}</h4>
                    <p className="text-lg font-bold text-gray-800">
                      {exp.description || exp.desc}
                    </p>
                 </div>
               ))}
            </div>
          </motion.section>
        )}

        {/* 🌟 CHUNKY EDUCATION 🌟 */}
        {hasEducation && (
          <motion.section id="education" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-24 will-change-transform will-change-opacity">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-16 text-center">Education</h2>
            
            <div className="flex flex-col gap-8 max-w-4xl mx-auto">
               {data.education.map((edu: any, i: number) => (
                 <div key={i} className="bg-[#90A8ED] border-4 border-black rounded-[2rem] p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-transform">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-4 border-black pb-4 mb-4 gap-4">
                       <h3 className="text-3xl font-black uppercase tracking-tight">{edu.school || edu.institution}</h3>
                       <span className="text-xl font-bold bg-white border-2 border-black px-4 py-1 rounded-full whitespace-nowrap">{edu.duration}</span>
                    </div>
                    <h4 className="text-2xl font-black mb-2 uppercase text-white" style={{ WebkitTextStroke: "1px #000" }}>{edu.degree}</h4>
                 </div>
               ))}
            </div>
          </motion.section>
        )}

      </main>

      {/* 3. IMPORTED NEO FOOTER */}
      <NeoFooter data={data} />
      
    </div>
  );
}
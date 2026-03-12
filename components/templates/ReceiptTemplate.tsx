"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function ReceiptTemplate({ data }: { data: any }) {
  // 1. HYDRATION FIX: Manage dynamic data in state
  const [mounted, setMounted] = useState(false);
  const [orderInfo, setOrderInfo] = useState({ number: "", date: "", time: "" });

  useEffect(() => {
    const today = new Date();
    setOrderInfo({
      number: Math.floor(1000 + Math.random() * 9000).toString(),
      date: today.toLocaleDateString('en-US'),
      time: today.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    });
    setMounted(true);
  }, []);

  if (!mounted || !data) return null;

  // 2. STRICT EXISTENCE CHECKS
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;
  const hasSocials = data.socials && (data.socials.github || data.socials.linkedin || data.socials.twitter || data.socials.leetcode);

  return (
    // The background is a dim gray table, placing the focus entirely on the white receipt
    <div className="min-h-screen bg-zinc-200 text-black font-mono flex flex-col items-center py-12 md:py-20 px-4 selection:bg-black selection:text-white">
      
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-[#F9F9F9] relative shadow-2xl pb-12 will-change-transform"
      >
        {/* Jagged Top Edge */}
        <div 
          className="absolute top-[-10px] left-0 w-full h-[10px] bg-repeat-x z-10" 
          style={{
            backgroundImage: "linear-gradient(135deg, transparent 50%, #F9F9F9 50%), linear-gradient(45deg, #F9F9F9 50%, transparent 50%)",
            backgroundSize: "16px 10px",
          }}
        ></div>

        {/* --- RECEIPT HEADER --- */}
        <div className="pt-12 px-8 flex flex-col items-center text-center">
          <h1 className="text-3xl font-black uppercase tracking-widest mb-1">{data?.name || "Developer"}</h1>
          <p className="text-sm uppercase tracking-widest mb-4">{data?.role || "Software Engineer"}</p>
          
          <div className="w-full border-b-2 border-dashed border-gray-400 mb-4"></div>
          
          <div className="w-full flex justify-between text-xs text-gray-600 mb-1">
             <span>STORE #001</span>
             <span>REG #04</span>
          </div>
          <div className="w-full flex justify-between text-xs text-gray-600 mb-4">
             <span>{orderInfo.date}</span>
             <span>{orderInfo.time}</span>
          </div>
          <div className="w-full flex justify-between text-xs text-gray-600 mb-4">
             <span>ORDER #{orderInfo.number}</span>
             <span>CASHIER: RECRUITER</span>
          </div>

          <div className="w-full border-b-2 border-dashed border-gray-400 mb-6"></div>
        </div>

        {/* --- RECEIPT BODY (The Data) --- */}
        {/* The space-y-8 utility cleanly handles missing sections without leaving extra padding */}
        <div className="px-8 space-y-8">
            
            {/* ITEM 1: BIO */}
            {data?.bio && (
              <div>
                 <h2 className="font-bold text-sm uppercase mb-2">** BIO SUMMARY **</h2>
                 <p className="text-xs leading-relaxed text-gray-800">
                   {data.bio}
                 </p>
              </div>
            )}

            {/* ITEM 2: SKILLS (Cart Items) */}
            {hasSkills && (
              <div>
                <h2 className="font-bold text-sm uppercase mb-2">** TECHNICAL INVENTORY **</h2>
                <div className="flex flex-col gap-1 text-xs">
                  {data.skills.map((skill: string, i: number) => (
                    <div key={i} className="flex justify-between items-end group">
                      <span className="uppercase">{skill}</span>
                      <span className="border-b border-dotted border-gray-300 flex-1 mx-2 relative top-[-4px] group-hover:border-black transition-colors"></span>
                      <span>100%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ITEM 3: EXPERIENCE (Transactions) */}
            {hasExperience && (
              <div>
                <h2 className="font-bold text-sm uppercase mb-3">** TRANSACTION HISTORY **</h2>
                <div className="flex flex-col gap-4 text-xs">
                  {data.experience.map((job: any, i: number) => (
                    <div key={i} className="flex flex-col">
                      <div className="flex justify-between font-bold">
                        <span className="uppercase">{job.role}</span>
                        <span className="text-right ml-2 shrink-0">[ {job.duration} ]</span>
                      </div>
                      <div className="text-gray-600 uppercase mb-1">@ {job.company}</div>
                      <div className="text-gray-800 line-clamp-2"> - {job.description || job.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ITEM 4: EDUCATION (Academic Credits) */}
            {hasEducation && (
              <div>
                <h2 className="font-bold text-sm uppercase mb-3">** ACADEMIC CREDITS **</h2>
                <div className="flex flex-col gap-4 text-xs">
                  {data.education.map((edu: any, i: number) => (
                    <div key={i} className="flex flex-col">
                      <div className="flex justify-between font-bold">
                        <span className="uppercase">{edu.school || edu.institution}</span>
                        <span className="text-right ml-2 shrink-0">[ {edu.duration || edu.year} ]</span>
                      </div>
                      <div className="text-gray-600 uppercase mb-1">DEG: {edu.degree}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ITEM 5: PROJECTS (Coupons) */}
            {hasProjects && (
              <div>
                <div className="w-full border-b-2 border-dashed border-gray-400 mb-6"></div>
                <h2 className="font-bold text-sm uppercase mb-3 text-center">** DEPLOYED ARCHITECTURES **</h2>
                <div className="flex flex-col gap-6 text-xs">
                  {data.projects.map((project: any, i: number) => (
                    <div key={i} className="flex flex-col border border-gray-300 p-3 relative">
                      <div className="absolute top-1 right-1 text-[8px] text-gray-400">0{i + 1}</div>
                      <div className="font-bold uppercase mb-1">{project.title}</div>
                      <div className="text-gray-700 mb-2">{project.desc}</div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.tech?.map((t: string, j: number) => (
                          <span key={j} className="bg-gray-200 px-1 py-0.5 text-[10px] uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-4 border-t border-gray-200 pt-2">
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noreferrer" className="font-bold hover:underline flex items-center gap-1">
                            RUN <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noreferrer" className="font-bold hover:underline flex items-center gap-1">
                            SOURCE <Github className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>

        {/* --- RECEIPT FOOTER --- */}
        <div className="pt-8 px-8 flex flex-col items-center text-center">
          <div className="w-full border-b-2 border-dashed border-gray-400 mb-6"></div>
          
          {hasSocials && (
            <div className="mb-6 w-full">
              <p className="text-xs font-bold mb-3 uppercase">** CUSTOMER LOYALTY PROGRAM **</p>
              <div className="flex justify-center items-center gap-4">
                {data.socials.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-800 hover:text-black transition-colors"><Github className="w-5 h-5" /></a>}
                {data.socials.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-gray-800 hover:text-black transition-colors"><Linkedin className="w-5 h-5" /></a>}
                {data.socials.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-gray-800 hover:text-black transition-colors"><Twitter className="w-5 h-5" /></a>}
                {data.socials.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-gray-800 hover:text-black transition-colors"><LeetCodeIcon className="w-5 h-5" /></a>}
              </div>
            </div>
          )}

          <p className="text-xs uppercase mb-1">TOTAL AMOUNT DUE:</p>
          <p className="text-2xl font-black mb-6">HIRE ME</p>
          
          {/* Fake Barcode */}
          <div className="font-sans font-extralight text-5xl tracking-[-0.15em] mb-4 select-none opacity-80">
            |||| || ||| | ||| || ||| | ||
          </div>
          <p className="text-[10px] tracking-[0.3em] mb-6">{orderInfo.number} 0000 1337 404</p>
          
          <p className="text-xs font-bold mb-1">THANK YOU FOR VISITING!</p>
          <p className="text-[10px] text-gray-500 uppercase">
            Returns accepted within 30 days<br/>if bugs are found in production.
          </p>

          {data?.socials?.resume && (
             <a href={data.socials.resume} target="_blank" rel="noreferrer" className="mt-8 px-6 py-2 border-2 border-black font-bold text-xs uppercase hover:bg-black hover:text-white transition-colors">
               PRINT OFFICIAL PDF
             </a>
          )}
        </div>

        {/* Jagged Bottom Edge */}
        <div 
          className="absolute bottom-[-10px] left-0 w-full h-[10px] bg-repeat-x z-10" 
          style={{
            backgroundImage: "linear-gradient(-45deg, transparent 50%, #F9F9F9 50%), linear-gradient(225deg, #F9F9F9 50%, transparent 50%)",
            backgroundSize: "16px 10px",
          }}
        ></div>
      </motion.div>

    </div>
  );
}
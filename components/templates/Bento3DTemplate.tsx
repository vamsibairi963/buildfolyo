"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink, Cpu, Globe, ArrowUpRight, Mail, User } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function Bento3DTemplate({ data }: { data: any }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      className="min-h-screen bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white font-sans p-6 md:p-12 selection:bg-indigo-500/20"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <main className="max-w-7xl mx-auto">
        <motion.div 
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-6 gap-4 md:h-[90vh] will-change-transform"
        >
          
          {/* TILE 1: IDENTITY (Large 2x4) */}
          <div className="md:col-span-2 md:row-span-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between shadow-sm overflow-hidden relative group">
             <div className="absolute top-0 right-0 p-8 text-zinc-200 dark:text-zinc-800 group-hover:text-indigo-500 transition-colors duration-500">
                <User size={120} strokeWidth={1} />
             </div>
             <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-6 block">Status: Available for hire</span>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-4">{data?.name || "Developer"}</h1>
                <p className="text-xl md:text-2xl text-zinc-500 dark:text-zinc-400 font-medium">{data?.role || "Software Engineer"}</p>
             </div>
             <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-md relative z-10">
                {data?.bio || "Crafting digital interfaces that blend aesthetics with technical precision."}
             </p>
          </div>

          {/* TILE 2: TECH STACK (2x2) */}
          <div className="md:col-span-2 md:row-span-2 bg-indigo-600 text-white rounded-[2.5rem] p-8 flex flex-col justify-between shadow-xl overflow-hidden relative">
             <div className="absolute top-[-20%] right-[-10%] opacity-10 rotate-12"><Cpu size={200} /></div>
             <h3 className="text-2xl font-bold tracking-tight mb-6">Core Infrastructure</h3>
             <div className="flex flex-wrap gap-2 relative z-10">
                {data?.skills?.slice(0, 8).map((skill: string, i: number) => (
                  <span key={i} className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-bold border border-white/10">{skill}</span>
                ))}
             </div>
          </div>

          {/* TILE 3: FEATURED PROJECT (2x2) */}
          {data?.projects?.[0] && (
            <div className="md:col-span-2 md:row-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 flex flex-col justify-between group cursor-pointer hover:border-indigo-500 transition-colors">
               <div className="flex justify-between items-start">
                  <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl"><LeetCodeIcon className="text-indigo-500" /></div>
                  <ArrowUpRight className="text-zinc-300 group-hover:text-indigo-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
               </div>
               <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Latest Work</p>
                  <h4 className="text-3xl font-bold tracking-tight">{data.projects[0].title}</h4>
               </div>
            </div>
          )}

          {/* TILE 4: SOCIAL CONNECT (1x2) */}
          <div className="md:col-span-1 md:row-span-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-[2.5rem] p-8 flex flex-col justify-between overflow-hidden relative">
             <h3 className="text-xl font-bold tracking-tight">Let's build together.</h3>
             <div className="flex gap-4">
                {data?.socials?.github && <a href={data.socials.github} target="_blank" className="p-3 bg-white/10 dark:bg-black/5 rounded-full hover:scale-110 transition-transform"><Github size={20} /></a>}
                {data?.email && <a href={`mailto:${data.email}`} className="p-3 bg-white/10 dark:bg-black/5 rounded-full hover:scale-110 transition-transform"><Mail size={20} /></a>}
             </div>
          </div>

          {/* TILE 5: OTHER PROJECTS (3x2) */}
          <div className="md:col-span-3 md:row-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 overflow-x-auto scrollbar-none">
             <div className="flex gap-6 h-full items-center">
                {data?.projects?.slice(1, 4).map((project: any, i: number) => (
                  <div key={i} className="min-w-[250px] h-full flex flex-col justify-center border-l-2 border-zinc-100 dark:border-zinc-800 pl-6 first:border-0 first:pl-0">
                     <h5 className="font-bold text-lg mb-2">{project.title}</h5>
                     <p className="text-sm text-zinc-500 line-clamp-2 mb-4">{project.desc}</p>
                     <div className="flex gap-2">
                        {project.tech?.slice(0, 2).map((t: string, j: number) => (
                          <span key={j} className="text-[10px] uppercase font-black text-indigo-500">{t}</span>
                        ))}
                     </div>
                  </div>
                ))}
             </div>
          </div>

        </motion.div>
      </main>
    </div>
  );
}
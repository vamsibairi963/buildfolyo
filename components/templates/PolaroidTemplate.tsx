"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Mail, Camera, RotateCcw, ChevronRight } from "lucide-react";

export default function PolaroidTemplate({ data }: { data: any }) {
  const [cards, setCards] = useState(data?.projects || []);

  const moveToEnd = (from: number) => {
    const newCards = [...cards];
    const movedCard = newCards.splice(from, 1)[0];
    newCards.push(movedCard);
    setCards(newCards);
  };

  return (
    // Neutral, warm background representing a wooden desk or studio table
    <div className="h-screen w-full bg-[#E5E5E5] text-gray-800 font-sans selection:bg-black selection:text-white overflow-hidden flex flex-col items-center justify-center relative">
      
      {/* --- STUDIO OVERHEAD BARS --- */}
      <div className="absolute top-0 left-0 w-full p-8 flex justify-between items-start z-20">
        <div>
           <h1 className="text-2xl font-black uppercase tracking-tighter mb-1">{data?.name || "Developer"}</h1>
           <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">{data?.role || "Engineer"}</p>
        </div>
        <div className="flex flex-col items-end gap-4">
           <div className="flex gap-4">
              {data?.email && <a href={`mailto:${data.email}`} className="p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow"><Mail size={18} /></a>}
              {data?.socials?.github && <a href={data.socials.github} target="_blank" className="p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow"><Github size={18} /></a>}
           </div>
           <button 
             onClick={() => setCards(data?.projects || [])}
             className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
           >
             <RotateCcw size={12} /> Reset Stack
           </button>
        </div>
      </div>

      {/* --- THE INTERACTIVE STACK --- */}
      <div className="relative w-72 h-96 md:w-96 md:h-[500px]">
        <AnimatePresence>
          {cards.map((project: any, index: number) => {
            const isTop = index === 0;
            // Generate a slightly randomized rotation for the "scattered" look
            const randomRotation = ((index * 7) % 10) - 5;

            return (
              <motion.div
                key={project.title}
                style={{ 
                  zIndex: cards.length - index,
                  rotate: isTop ? 0 : randomRotation
                }}
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 100) moveToEnd(index);
                }}
                animate={{
                  scale: 1 - index * 0.05,
                  y: index * -10,
                  opacity: 1 - index * 0.2,
                }}
                // OPTIMIZED: will-change-transform for smooth 60fps drag
                className="absolute inset-0 bg-white p-4 pb-12 shadow-xl border border-gray-100 will-change-transform cursor-grab active:cursor-grabbing"
              >
                {/* Image Placeholder */}
                <div className="w-full h-full bg-gray-100 mb-4 overflow-hidden flex items-center justify-center relative grayscale group-hover:grayscale-0 transition-all">
                  <Camera className="text-gray-200" size={48} />
                  <div className="absolute bottom-4 right-4 flex gap-2">
                     {project.link && <a href={project.link} className="p-2 bg-white/80 backdrop-blur rounded-full text-black"><ExternalLink size={16}/></a>}
                  </div>
                </div>
                
                {/* Handwritten Label Effect */}
                <div className="text-center font-mono italic text-sm md:text-base border-t border-gray-50 pt-4">
                  {project.title}
                </div>

                {isTop && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute -bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400"
                  >
                    Swipe left/right to browse
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* --- INFO PANEL (Bio & Skills) --- */}
      <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20 flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="max-w-md">
           <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-4">About the Artist</h2>
           <p className="text-sm md:text-base leading-relaxed italic">
             "{data?.bio || "Capturing moments in code. Building digital experiences that last."}"
           </p>
        </div>
        <div className="flex flex-wrap justify-end gap-2 max-w-sm">
           {data?.skills?.map((skill: string, i: number) => (
             <span key={i} className="px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
               {skill}
             </span>
           ))}
        </div>
      </div>

    </div>
  );
}
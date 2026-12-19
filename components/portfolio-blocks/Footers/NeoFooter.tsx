"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function NeoFooter({ data }: { data?: PortfolioData }) {
  return (
    <footer className="bg-[#90A8ED] border-t-8 border-black pt-16 pb-8 overflow-hidden relative">
      
      {/* 🌟 INFINITE SCROLLING MARQUEE 🌟 */}
      <div className="w-full border-y-4 border-black bg-[#FFE800] py-4 flex whitespace-nowrap overflow-hidden rotate-[-2deg] scale-110 mb-20 shadow-[0_8px_0px_rgba(0,0,0,1)]">
        <motion.div 
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
          className="flex gap-8 text-4xl md:text-6xl font-black uppercase tracking-tighter text-black"
        >
          {/* We repeat the text to make it infinite */}
          {[...Array(10)].map((_, i) => (
            <span key={i}>LET&apos;S WORK TOGETHER ✨</span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
           <h3 className="text-3xl font-black uppercase text-black mb-2">Hit me up.</h3>
           <a href={`mailto:${data?.email}`} className="text-xl font-bold text-white hover:text-black hover:underline decoration-4 underline-offset-4">
             {data?.email || "hello@internet.com"}
           </a>
        </div>

        <div className="flex gap-4">
          {data?.socials?.github && <SocialBlock href={data.socials.github} icon={<Github />} color="bg-white" />}
          {data?.socials?.twitter && <SocialBlock href={data.socials.twitter} icon={<Twitter />} color="bg-[#FFE800]" />}
          {data?.socials?.linkedin && <SocialBlock href={data.socials.linkedin} icon={<Linkedin />} color="bg-[#FF90E8]" />}
        </div>
      </div>
    </footer>
  );
}

const SocialBlock = ({ href, icon, color }: { href: string; icon: React.ReactNode; color: string }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noreferrer" 
    className={`w-14 h-14 flex items-center justify-center ${color} text-black border-4 border-black rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all`}
  >
    {icon}
  </a>
);
"use client";
import type { PortfolioData } from "@/types/portfolio";

import { ArrowUpRight } from "lucide-react";

export default function StudioFooter({ data }: { data?: PortfolioData }) {
  return (
    <footer id="contact" className="bg-white text-black py-24 md:py-40 px-6 md:px-12 rounded-t-[3rem] md:rounded-t-[5rem] relative -mt-10 z-20 flex flex-col items-center text-center">
      
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500 mb-8">
        Got an idea?
      </p>
      
      <h2 className="text-[12vw] md:text-[8vw] font-black uppercase tracking-tighter leading-[0.85] mb-12 hover:scale-105 transition-transform duration-500 cursor-pointer">
        <a href={`mailto:${data?.email || "hello@example.com"}`}>
          Let&apos;s Talk
        </a>
      </h2>

      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm font-bold uppercase tracking-widest">
        {data?.socials?.linkedin && (
          <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-gray-500 transition-colors">
            LinkedIn <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
        {data?.socials?.twitter && (
          <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-gray-500 transition-colors">
            Twitter <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
        {data?.socials?.github && (
          <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-gray-500 transition-colors">
            GitHub <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>

      <div className="w-full mt-24 pt-8 border-t border-black/10 flex flex-col md:flex-row items-center justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
        <p>© {new Date().getFullYear()} {data?.name || "Designer"}.</p>
        <p>Independent Creative</p>
      </div>
    </footer>
  );
}
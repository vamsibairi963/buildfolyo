"use client";
import type { PortfolioData } from "@/types/portfolio";

export default function AvantGardeFooter({ data }: { data?: PortfolioData }) {
  return (
    <footer className="bg-[#111111] text-[#EBE9E0] h-screen flex flex-col justify-between p-6 md:p-12 relative overflow-hidden">
      
      {/* Decorative massive circle */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="mt-24 relative z-10">
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-6">Start a conversation</p>
        <a href={`mailto:${data?.email}`} className="group block w-fit">
          <h2 className="text-[12vw] md:text-[8vw] font-black uppercase tracking-tighter leading-none group-hover:text-[#FF4500] transition-colors duration-500">
            Let&apos;s create
          </h2>
          <h2 className="text-[12vw] md:text-[8vw] font-black uppercase tracking-tighter leading-none text-gray-700 group-hover:text-white transition-colors duration-500">
            Something.
          </h2>
        </a>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end md:items-center relative z-10 border-t border-white/10 pt-8 gap-6">
         <div className="text-sm font-medium uppercase tracking-widest text-gray-400">
            © {new Date().getFullYear()} {data?.name || "STUDIO"}. All rights reserved.
         </div>
         
         <div className="flex gap-6 text-sm font-bold uppercase tracking-widest">
            {data?.socials?.linkedin && <a href={data.socials.linkedin} className="hover:text-[#FF4500] transition-colors">LinkedIn</a>}
            {data?.socials?.twitter && <a href={data.socials.twitter} className="hover:text-[#FF4500] transition-colors">Twitter</a>}
            {data?.socials?.github && <a href={data.socials.github} className="hover:text-[#FF4500] transition-colors">GitHub</a>}
         </div>
      </div>
    </footer>
  );
}
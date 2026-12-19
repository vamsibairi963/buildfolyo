"use client";
import type { PortfolioData } from "@/types/portfolio";

import { useState, useEffect } from "react";
import { Cpu, MemoryStick, Clock, Wifi } from "lucide-react";

export default function PolybarNavbar({ data }: { data?: PortfolioData }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 h-8 bg-[#2E3440] border-b-2 border-[#4C566A] flex items-center justify-between px-4 text-xs font-mono text-[#D8DEE9] shadow-md select-none">
      
      {/* Left: Workspaces */}
      <div className="flex items-center gap-1">
        <a href="#profile" className="px-3 py-1 bg-[#88C0D0] text-[#2E3440] font-bold">1: terms</a>
        <a href="#projects" className="px-3 py-1 hover:bg-[#3B4252] transition-colors">2: code</a>
        <a href="#skills" className="px-3 py-1 hover:bg-[#3B4252] transition-colors">3: sys</a>
        <div className="hidden sm:block px-3 py-1 hover:bg-[#3B4252] transition-colors">4: web</div>
      </div>

      {/* Center: Active Window Title */}
      <div className="hidden md:flex items-center font-bold text-[#A3BE8C]">
        [{data?.name?.toLowerCase().replace(" ", "_") || "user"}@folyo] ~ / portfolio
      </div>

      {/* Right: Polybar Modules */}
      <div className="flex items-center gap-4 text-[#81A1C1]">
        <div className="hidden sm:flex items-center gap-2 bg-[#3B4252] px-2 py-1">
          <Cpu className="w-3 h-3" /> <span>14%</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-[#3B4252] px-2 py-1">
          <MemoryStick className="w-3 h-3" /> <span>2.4G</span>
        </div>
        <div className="flex items-center gap-2 bg-[#3B4252] px-2 py-1">
          <Wifi className="w-3 h-3 text-[#A3BE8C]" /> <span>UP</span>
        </div>
        <div className="flex items-center gap-2 bg-[#3B4252] px-2 py-1 text-[#EBCB8B] font-bold">
          <Clock className="w-3 h-3" /> <span>{time || "00:00"}</span>
        </div>
      </div>
    </nav>
  );
}
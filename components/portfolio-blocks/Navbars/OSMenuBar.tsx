"use client";
import type { PortfolioData } from "@/types/portfolio";

import { useState, useEffect } from "react";
import { Wifi, BatteryMedium, Search, Command } from "lucide-react";

export default function OSMenuBar({ data }: { data?: PortfolioData }) {
  const [time, setTime] = useState("");

  // Live clock effect
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 h-7 bg-white/20 dark:bg-black/40 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-4 text-[13px] font-medium text-black dark:text-white shadow-sm select-none">
      
      {/* Left Side: System Menus */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 cursor-pointer hover:bg-white/20 px-2 rounded">
          <Command className="w-3.5 h-3.5" />
        </div>
        <div className="font-bold cursor-pointer hover:bg-white/20 px-2 rounded hidden sm:block">
          {data?.name?.split(" ")[0] || "Developer"}OS
        </div>
        <div className="cursor-pointer hover:bg-white/20 px-2 rounded hidden md:block">File</div>
        <div className="cursor-pointer hover:bg-white/20 px-2 rounded hidden md:block">Edit</div>
        <div className="cursor-pointer hover:bg-white/20 px-2 rounded hidden md:block">View</div>
        <div className="cursor-pointer hover:bg-white/20 px-2 rounded hidden lg:block">Help</div>
      </div>

      {/* Right Side: Status Icons */}
      <div className="flex items-center gap-3 md:gap-4">
        <Search className="w-3.5 h-3.5 cursor-pointer" />
        <Wifi className="w-3.5 h-3.5 cursor-pointer hidden sm:block" />
        <BatteryMedium className="w-4 h-4 cursor-pointer hidden sm:block" />
        <div className="cursor-default">{time || "10:00 AM"}</div>
      </div>
    </nav>
  );
}
"use client";

import { motion } from "framer-motion";

export default function MinimalSideNavbar({ position = "right" }: { position?: "left" | "right" }) {
  // Smooth scroll handler
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Determine classes based on the requested side
  const alignmentClass = position === "right" ? "right-6 md:right-12 items-end" : "left-6 md:left-12 items-start";

  return (
    <motion.nav 
      initial={{ opacity: 0, x: position === "right" ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-8 ${alignmentClass}`}
    >
      <button 
        onClick={() => scrollTo('page-1-home')} 
        className="group flex items-center gap-4 text-sm lg:text-base font-bold tracking-[0.2em] uppercase text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
      >
        {position === "right" && <span className="w-8 h-[1px] bg-zinc-300 dark:bg-zinc-800 group-hover:bg-zinc-900 dark:group-hover:bg-white transition-colors" />}
        Home
        {position === "left" && <span className="w-8 h-[1px] bg-zinc-300 dark:bg-zinc-800 group-hover:bg-zinc-900 dark:group-hover:bg-white transition-colors" />}
      </button>

      <button 
        onClick={() => scrollTo('page-2-work')} 
        className="group flex items-center gap-4 text-sm lg:text-base font-bold tracking-[0.2em] uppercase text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
      >
        {position === "right" && <span className="w-4 h-[1px] bg-zinc-300 dark:bg-zinc-800 group-hover:w-8 group-hover:bg-zinc-900 dark:group-hover:bg-white transition-all duration-300" />}
        Work
        {position === "left" && <span className="w-4 h-[1px] bg-zinc-300 dark:bg-zinc-800 group-hover:w-8 group-hover:bg-zinc-900 dark:group-hover:bg-white transition-all duration-300" />}
      </button>

      <button 
        onClick={() => scrollTo('page-4-connect')} 
        className="group flex items-center gap-4 text-sm lg:text-base font-bold tracking-[0.2em] uppercase text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
      >
        {position === "right" && <span className="w-4 h-[1px] bg-zinc-300 dark:bg-zinc-800 group-hover:w-8 group-hover:bg-zinc-900 dark:group-hover:bg-white transition-all duration-300" />}
        Connect
        {position === "left" && <span className="w-4 h-[1px] bg-zinc-300 dark:bg-zinc-800 group-hover:w-8 group-hover:bg-zinc-900 dark:group-hover:bg-white transition-all duration-300" />}
      </button>
    </motion.nav>
  );
}

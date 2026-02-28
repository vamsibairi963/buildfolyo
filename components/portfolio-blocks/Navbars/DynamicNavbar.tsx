"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, Briefcase, User, FileText } from "lucide-react";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "work", label: "Work", icon: Briefcase },
  { id: "contact", label: "Contact", icon: User },
];

type DynamicNavbarProps = {
  resumeLink?: string;
  mode?: "floating" | "sticky";
};

export default function DynamicNavbar({ resumeLink, mode = "floating" }: DynamicNavbarProps) {
  const [activeSection, setActiveSection] = useState("home");
  const normalizedResumeLink = typeof resumeLink === "string" ? resumeLink.trim() : "";
  const hasResumeLink = normalizedResumeLink.length > 0;

  // 1. Smooth Scroll Handler
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 2. Intersection Observer to detect scroll position
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When a section crosses the 50% threshold of the screen, set it as active
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    // Tell the observer to watch our 3 specific sections
    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navPositionClass =
    mode === "sticky"
      ? "sticky top-4 z-[100] mx-auto w-fit"
      : "absolute top-8 left-1/2 -translate-x-1/2 z-[100]";

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
      className={`${navPositionClass} flex items-center gap-1 p-1.5 bg-[#0A0A0A]/60 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl`}
    >
      {/* Dynamic Nav Buttons */}
      {navItems.map((item) => {
        const isActive = activeSection === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 cursor-pointer z-10 ${
              isActive ? "text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            {/* The sliding background pill for active state */}
            {isActive && (
              <motion.div
                layoutId="activeNavPill"
                className="absolute inset-0 bg-white/10 border border-white/5 rounded-full -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            
            <item.icon size={16} className={isActive ? "text-fuchsia-400" : ""} /> 
            <span className="hidden sm:block">{item.label}</span>
          </button>
        );
      })}

      {/* Divider line */}
      <div className="w-[1px] h-6 bg-white/10 mx-2 hidden sm:block"></div>

      {/* Resume Button (Normalized to match perfectly) */}
      <a
        href={normalizedResumeLink || "#"}
        target={hasResumeLink ? "_blank" : undefined}
        rel={hasResumeLink ? "noreferrer" : undefined}
        onClick={!hasResumeLink ? (event) => event.preventDefault() : undefined}
        className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 group ${
          hasResumeLink
            ? "text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
            : "text-gray-600 cursor-not-allowed"
        }`}
      >
        <FileText size={16} className="group-hover:text-fuchsia-400 transition-colors" /> 
        <span className="hidden sm:block">Resume</span>
      </a>
    </motion.nav>
  );
}

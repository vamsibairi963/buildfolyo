"use client";

import { memo } from "react";
import { ChevronLeft, Menu } from "lucide-react";
import { LayoutGroup, motion } from "framer-motion";
import {
  GlowingGridIcon,
  NeonCodeIcon,
  CyberTerminalIcon,
  GlassServerIcon,
  HolographicPenIcon,
  WireframeCubeIcon,
  CyberCpuIcon,
  GlowingAllIcon,
  GlassMinimalIcon,
  CreativeSparkIcon,
  ProfessionalEliteIcon,
} from "@/components/PremiumIcons";

const SPRING_TRANSITION = {
  type: "spring",
  stiffness: 300,
  damping: 30,
} as const;
const iconClass = "w-[22px] h-[22px]";

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "all":
      return <GlowingAllIcon className={iconClass} />;
    case "minimalistic":
    case "minimal":
      return <GlassMinimalIcon className={iconClass} />;
    case "developer":
      return <NeonCodeIcon className={iconClass} />;
    case "terminal vibe":
      return <CyberTerminalIcon className={iconClass} />;
    case "backend nerd":
      return <GlassServerIcon className={iconClass} />;
    case "ui/ux baddie":
    case "ui/ux":
      return <HolographicPenIcon className={iconClass} />;
    case "framer 3d":
      return <WireframeCubeIcon className={iconClass} />;
    case "cyber pookie":
      return <CyberCpuIcon className={iconClass} />;
    case "creative":
      return <CreativeSparkIcon className={iconClass} />;
    case "professional":
      return <ProfessionalEliteIcon className={iconClass} />;
    default:
      return <GlowingGridIcon className={iconClass} />;
  }
};

interface TemplateSelectionSidebarProps {
  activeCategory: string;
  categories: string[];
  isSidebarOpen: boolean;
  onCategorySelect: (category: string) => void;
  onSidebarToggle: () => void;
}

function TemplateSelectionSidebarComponent({
  activeCategory,
  categories,
  isSidebarOpen,
  onCategorySelect,
  onSidebarToggle,
}: TemplateSelectionSidebarProps) {
  return (
    <aside
      className={`sticky top-28 flex flex-col gap-2 p-3 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800/80 rounded-[2rem] shadow-2xl z-20 transition-[width] duration-500 ease-in-out shrink-0 h-fit max-h-[calc(100vh-8rem)] ${
        isSidebarOpen ? "w-full lg:w-64" : "w-full lg:w-[4.5rem]"
      }`}
    >
      <button
        onClick={onSidebarToggle}
        className="hidden lg:flex items-center justify-center w-12 h-12 self-end bg-white text-black hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] rounded-full transition-all duration-300 shrink-0 cursor-pointer z-10 mb-6"
        title={isSidebarOpen ? "Minimize to Icons" : "Expand Menu"}
      >
        {isSidebarOpen ? (
          <ChevronLeft size={24} strokeWidth={2.5} />
        ) : (
          <Menu size={24} strokeWidth={2.5} />
        )}
      </button>

      <LayoutGroup id="template-sidebar-categories">
        <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto pb-2 lg:pb-0 h-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <motion.button
                layout
                key={category}
                onClick={() => onCategorySelect(category)}
                transition={SPRING_TRANSITION}
                className={`group relative isolate flex items-center cursor-pointer font-bold transition-colors duration-300 shrink-0 rounded-2xl ${
                  isSidebarOpen
                    ? "justify-start gap-4 px-4 py-3.5 w-full"
                    : "justify-center w-12 h-12"
                } ${
                  isActive
                    ? "text-white shadow-lg shadow-violet-600/20"
                    : "text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-900 hover:text-gray-900 dark:hover:text-white"
                }`}
                title={!isSidebarOpen ? category : undefined}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    transition={SPRING_TRANSITION}
                    className="absolute inset-0 bg-violet-600 rounded-2xl"
                  />
                )}

                <div
                  className={`relative z-10 shrink-0 flex items-center justify-center ${
                    isActive
                      ? "text-white"
                      : "text-gray-400 group-hover:text-violet-500 transition-colors"
                  }`}
                >
                  {getCategoryIcon(category)}
                </div>

                <span
                  className={`relative z-10 whitespace-nowrap overflow-hidden transition-all duration-300 ${
                    isSidebarOpen
                      ? "opacity-100 max-w-[200px] delay-100"
                      : "opacity-0 max-w-0 m-0 duration-200"
                  }`}
                >
                  {category}
                </span>
              </motion.button>
            );
          })}
        </nav>
      </LayoutGroup>
    </aside>
  );
}

export const TemplateSelectionSidebar = memo(TemplateSelectionSidebarComponent);

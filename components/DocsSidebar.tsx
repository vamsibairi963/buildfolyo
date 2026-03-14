"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

interface DocsSidebarProps {
  config: {
    name: string;
    navigation: {
      groups: {
        group: string;
        pages: string[];
      }[];
    };
  };
}

export default function DocsSidebar({ config }: DocsSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="w-64 shrink-0 border-r border-gray-200 dark:border-white/10 hidden md:block h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      <div className="p-6">
        <Link href="/docs" className="text-xl font-bold flex items-center gap-2 mb-8">
          {config.name} Docs
        </Link>
        <nav className="space-y-8">
          {config.navigation.groups.map((group, i) => (
            <div key={i}>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 uppercase tracking-wider">
                {group.group}
              </h4>
              <ul className="space-y-2 border-l border-gray-200 dark:border-white/10 ml-2 pl-4">
                {group.pages.map((page, j) => {
                  const href = `/docs/${page}`;
                  const isActive = pathname === href;
                  const title = page
                    .split("-")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ");

                  return (
                    <li key={j}>
                      <Link
                        href={href}
                        className={`text-sm block transition-colors ${
                          isActive
                            ? "text-violet-600 dark:text-violet-400 font-medium"
                            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                        }`}
                      >
                        {title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}

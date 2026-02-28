"use client";

import { cn } from "@/lib/utils";

export default function RetroGrid({
  className,
  angle = 65,
  cellSize = 60,
  opacity = 0.5,
}: {
  className?: string;
  angle?: number;
  cellSize?: number;
  opacity?: number;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute h-full w-full overflow-hidden opacity-[var(--opacity)] [perspective:200px]",
        className
      )}
      style={{
        "--opacity": opacity,
        "--angle": `${angle}deg`,
        "--cell-size": `${cellSize}px`,
      } as React.CSSProperties}
    >
      <style>{`
        @keyframes grid {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        .animate-grid {
          animation: grid 15s linear infinite;
        }
      `}</style>

      {/* Grid */}
      <div className="absolute inset-0 [transform:rotateX(var(--angle))]">
        <div
          className={cn(
            "animate-grid",
            "[background-repeat:repeat] [background-size:var(--cell-size)_var(--cell-size)] [height:300vh] [inset:0%_0px] [margin-left:-50%] [transform-origin:100%_0_0] [width:200vw]",
            // 👇 FIX: Bumped the line opacity to 0.4 for a high-contrast bright white grid!
            "[background-image:linear-gradient(to_right,rgba(255,255,255,0.4)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.4)_1px,transparent_0)]"
          )}
        />
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
    </div>
  );
}
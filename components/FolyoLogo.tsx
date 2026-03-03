interface FolyoLogoProps {
  className?: string;
  animated?: boolean;
}

export default function FolyoLogo({ className = "", animated = true }: FolyoLogoProps) {
  return (
    <span
      className={`folyo-logo relative inline-flex h-9 w-9 items-center justify-center rounded-xl ${
        animated ? "folyo-logo-animated" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <span className="folyo-logo-bg absolute inset-0 rounded-xl" />
      <span className="absolute inset-[1px] rounded-[10px] border border-white/20 bg-black/10" />
      <span className="folyo-logo-ring absolute -inset-1 rounded-[14px]" />

      <span className="folyo-logo-orbit absolute inset-0">
        <span className="absolute left-1/2 top-[1px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.85)]" />
      </span>

      <svg
        viewBox="0 0 24 24"
        className="relative z-10 h-5.5 w-5.5 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
        fill="none"
      >
        <path d="M7 18V6h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 11h7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.2 18c2.7 0 4.9-1.2 6.6-3.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="17.8" cy="7.2" r="1.2" fill="currentColor" />
      </svg>
    </span>
  );
}

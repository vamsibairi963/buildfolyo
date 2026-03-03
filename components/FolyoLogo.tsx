import { useId } from "react";

interface FolyoLogoProps {
  className?: string;
  animated?: boolean;
}

export default function FolyoLogo({ className = "", animated = true }: FolyoLogoProps) {
  const uid = useId().replace(/:/g, "");
  const blobGradientId = `folyo-blob-${uid}`;
  const sheenGradientId = `folyo-sheen-${uid}`;

  return (
    <span
      className={`folyo-logo relative inline-flex h-9 w-9 items-center justify-center ${
        animated ? "folyo-logo-animated" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" className="folyo-logo-svg" fill="none">
        <defs>
          <linearGradient id={blobGradientId} x1="12" y1="10" x2="68" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#17061F" />
            <stop offset="45%" stopColor="#5A1A7A" />
            <stop offset="100%" stopColor="#2B4EDB" />
          </linearGradient>
          <radialGradient id={sheenGradientId} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(33 23) rotate(40) scale(32 34)">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="folyo-logo-blob-wrap">
          <path
            className="folyo-logo-blob"
            d="M40 7.2C56.8 7.2 71.4 19 71.4 36.6C71.4 56.7 56.2 72.8 36.4 72.8C18.8 72.8 8.6 61.9 8.6 46.4C8.6 32.8 15 18 29.7 10.5C32.8 8.9 36.3 7.2 40 7.2Z"
            fill={`url(#${blobGradientId})`}
          />
          <path
            className="folyo-logo-blob-sheen"
            d="M40 13.3C53.8 13.3 65 22.8 65 37C65 53.3 53 66.4 37.1 66.4C22.9 66.4 14.8 57.5 14.8 44.9C14.8 33.8 20 21.6 31.8 15.6C34.2 14.4 36.9 13.3 40 13.3Z"
            fill={`url(#${sheenGradientId})`}
          />
          <path
            className="folyo-logo-blob-stroke"
            d="M40 7.2C56.8 7.2 71.4 19 71.4 36.6C71.4 56.7 56.2 72.8 36.4 72.8C18.8 72.8 8.6 61.9 8.6 46.4C8.6 32.8 15 18 29.7 10.5C32.8 8.9 36.3 7.2 40 7.2Z"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1.4"
          />
        </g>

        <path className="folyo-logo-f" d="M28.8 58.2V23.2H54.7" />
        <path className="folyo-logo-f" d="M28.8 40H46.4" />
        <path className="folyo-logo-f-tail" d="M28.8 58.2C33.6 57.8 39.6 56.5 45.4 53.2" />

        <circle className="folyo-logo-spark" cx="55.4" cy="21.8" r="2.15" fill="#F8E7C4" />
        <g className="folyo-logo-orbit">
          <circle cx="42.5" cy="9.8" r="1.9" fill="rgba(255,255,255,0.95)" />
        </g>
      </svg>
    </span>
  );
}

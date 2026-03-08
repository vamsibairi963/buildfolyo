import { ImageResponse } from 'next/og'
 
// Route segment config
export const runtime = 'edge'
 
// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // The container matching your dark theme
      <div
        style={{
          background: '#050505',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '6px', // Slight curve for a premium app feel
        }}
      >
        {/* The Exact SVG Stack from your Navbar */}
        <svg
          width="24" // Scaled down slightly to fit the 32x32 box perfectly
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top Diamond - White */}
          <path
            d="M16 2 L30 9 L16 16 L2 9 L16 2Z"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Middle Diamond - Light Violet */}
          <path
            d="M2 16 L16 23 L30 16"
            stroke="#c4b5fd" 
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bottom Diamond - Deep Violet */}
          <path
            d="M2 23 L16 30 L30 23"
            stroke="#8b5cf6" 
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
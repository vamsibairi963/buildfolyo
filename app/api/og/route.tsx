import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a0a0a',
          backgroundImage: 'radial-gradient(circle at 50% 120%, rgba(139, 92, 246, 0.4), #0a0a0a)',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '24px',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            boxShadow: '0 0 80px rgba(139, 92, 246, 0.2)',
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontWeight: 900,
              letterSpacing: '-0.05em',
              color: 'white',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            Build<span style={{ color: '#8b5cf6' }}>Folyo.</span>
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: '#e5e7eb',
              lineHeight: 1.2,
              marginBottom: 30,
              maxWidth: 800,
            }}
          >
            Ship your developer portfolio in seconds.
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              color: '#a1a1aa',
              fontWeight: 500,
            }}
          >
            <span style={{ marginRight: 16 }}>GitHub Integration</span>
            <span style={{ marginRight: 16 }}>•</span>
            <span style={{ marginRight: 16 }}>Premium Templates</span>
            <span style={{ marginRight: 16 }}>•</span>
            <span>Custom Domains</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Forge Studio — Digital Atelier · Jaipur';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background:
            'radial-gradient(circle at 78% 30%, rgba(201,168,76,0.28) 0%, rgba(201,168,76,0.06) 40%, #0A0A0B 70%)',
          backgroundColor: '#0A0A0B',
          color: '#F5F4F0',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 10,
            color: '#C9A84C',
            display: 'flex',
          }}
        >
          DIGITAL ATELIER · JAIPUR
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -1.5,
            maxWidth: 900,
            display: 'flex',
          }}
        >
          We forge digital experiences that turn attention into clients.
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 8, color: '#C9A84C', display: 'flex' }}>
            FORGE STUDIO
          </div>
          <div style={{ fontSize: 24, color: '#A3A099', display: 'flex' }}>@forgestudio.agency</div>
        </div>
      </div>
    ),
    size
  );
}

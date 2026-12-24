import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Hieu Dinh - Software Engineer & Indie Hacker'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          backgroundColor: '#0e1512',
          color: '#eef4ec',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: '32px' }}>
          <div>Hieu Dinh</div>
          <div style={{ color: '#9fb0a5' }}>Singapore</div>
        </div>
        <div style={{ fontSize: '84px', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
          I build tools that simplify everyday life.
        </div>
        <div style={{ fontSize: '28px', color: '#9fb0a5' }}>
          Compresto · Steps · GrokBots · Silica
        </div>
      </div>
    ),
    { ...size }
  )
}

import { ImageResponse } from 'next/og'

export const alt = 'Alex Sparks - Founder & Autonomous Problem Solver'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#18181b',
          color: '#f4f4f5',
        }}
      >
        <div style={{ fontSize: 36, color: '#2dd4bf', marginBottom: 24 }}>
          alex-sparks.com
        </div>
        <div style={{ fontSize: 112, fontWeight: 700, lineHeight: 1 }}>
          Alex Sparks
        </div>
        <div style={{ fontSize: 44, marginTop: 32, color: '#a1a1aa' }}>
          Founder & Autonomous Problem Solver
        </div>
        <div style={{ fontSize: 32, marginTop: 56, color: '#d4d4d8' }}>
          OmniLocal · Sparks Stack · Portfolio · Clearwater, FL
        </div>
      </div>
    ),
    size,
  )
}

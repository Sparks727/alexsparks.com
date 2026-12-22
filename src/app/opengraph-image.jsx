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
          background: '#0e1526',
          color: '#efe7d8',
        }}
      >
        <div style={{ fontSize: 36, color: '#ffc480', marginBottom: 24 }}>
          alex-sparks.com
        </div>
        <div style={{ fontSize: 112, fontWeight: 700, lineHeight: 1 }}>
          Alex Sparks
        </div>
        <div style={{ fontSize: 44, marginTop: 32, color: '#adacb0' }}>
          Founder & Autonomous Problem Solver
        </div>
        <div style={{ fontSize: 32, marginTop: 56, color: '#cbc5bc' }}>
          OmniLocal · Sparks Stack · Portfolio · Clearwater, FL
        </div>
      </div>
    ),
    size,
  )
}

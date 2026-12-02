import { ImageResponse } from 'next/og'

export const alt = 'JuryRig asks whether an AI judge gives the same verdict when answers A and B swap places.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function ShareImage() {
  const mint = '#5eead4'
  const ink = '#10120f'
  const paper = '#f3f4e9'

  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: ink, color: paper, padding: '54px 64px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 20, borderBottom: '1px solid #4b514a', fontSize: 26 }}>
        <strong>JuryRig</strong>
        <span style={{ color: mint }}>LLM judge evaluation</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 96, fontWeight: 700, lineHeight: 1.04 }}>
          <span>Swap answers.</span>
          <span style={{ color: mint }}>Same verdict?</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {['AB', 'BA'].map(order => (
            <div key={order} style={{ display: 'flex', gap: 12 }}>
              {order.split('').map(answer => (
                <div key={answer} style={{ display: 'flex', width: 80, height: 80, alignItems: 'center', justifyContent: 'center', background: answer === 'A' ? mint : '#27302a', color: answer === 'A' ? ink : paper, fontSize: 42, fontWeight: 700 }}>{answer}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 22, borderTop: '1px solid #4b514a', fontSize: 25, color: '#c8cec4' }}>
        <span>Position bias · 1 of 5 audits</span>
        <span>github.com/ianalloway/juryrig</span>
      </div>
    </div>,
    size,
  )
}

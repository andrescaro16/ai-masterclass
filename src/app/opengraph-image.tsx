import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Diagnóstico previo · Clase de IA para empresas'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          background: '#0B1B2A',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          fontFamily: 'Georgia, serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background glow top-right */}
        <div
          style={{
            position: 'absolute',
            top: '-60px',
            right: '-60px',
            width: '400px',
            height: '400px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(77,122,162,0.18) 0%, transparent 70%)',
          }}
        />
        {/* Background glow bottom-left */}
        <div
          style={{
            position: 'absolute',
            bottom: '-80px',
            left: '-40px',
            width: '320px',
            height: '320px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(201,164,92,0.10) 0%, transparent 70%)',
          }}
        />

        {/* Top: badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '9999px',
              border: '1px solid rgba(201,164,92,0.30)',
              background: 'rgba(201,164,92,0.08)',
            }}
          >
            <div
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '9999px',
                background: '#D8953A',
              }}
            />
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: '13px',
                color: '#D8953A',
                letterSpacing: '3px',
                textTransform: 'uppercase',
              }}
            >
              Diagnóstico previo · Clase de IA
            </span>
          </div>
        </div>

        {/* Center: headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, justifyContent: 'center' }}>
          <div
            style={{
              fontSize: '72px',
              fontFamily: 'Georgia, serif',
              color: '#FFFDF7',
              lineHeight: 1.1,
              letterSpacing: '-1px',
            }}
          >
            Antes de la clase,{' '}
            <span style={{ color: '#C9A45C', fontStyle: 'italic' }}>
              cuéntame sobre ti.
            </span>
          </div>
          <div
            style={{
              fontSize: '24px',
              fontFamily: 'system-ui, sans-serif',
              color: '#D8C4A2',
              lineHeight: 1.5,
              maxWidth: '760px',
            }}
          >
            Responde este diagnóstico rápido antes de la clase. Me ayuda a conocer
            tu nivel y adaptar el contenido a las necesidades reales de tu empresa.
          </div>
        </div>

        {/* Bottom: metadata row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '2px',
                height: '36px',
                background: '#C9A45C',
                borderRadius: '2px',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '20px',
                  color: '#FFFDF7',
                }}
              >
                Andrés Caro
              </span>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  color: '#D8C4A2',
                  opacity: 0.7,
                }}
              >
                andrescaro.xyz
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'monospace', fontSize: '14px', color: '#D8953A' }}>
                ~ 4 minutos
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'monospace', fontSize: '14px', color: 'rgba(216,196,162,0.6)' }}>
                15 preguntas
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}

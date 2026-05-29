'use client'
import { useState } from 'react'
import ManualTab from '@/components/ManualTab'
import GeradorTab from '@/components/GeradorTab'

type Tab = 'manual' | 'gerador'

export default function Page() {
  const [tab, setTab] = useState<Tab>('manual')

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '48px 24px 80px' }}>
      <div style={{ maxWidth: 780, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ borderLeft: '3px solid var(--accent)', paddingLeft: 20, marginBottom: 40 }}>
          <div style={{
            fontFamily: 'var(--mono)',
            fontSize: 11,
            color: 'var(--accent)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}>
            Agência Zau / Quanto Antes
          </div>
          <h1 style={{
            fontFamily: 'var(--mono)',
            fontSize: 26,
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.2,
          }}>
            Manual de Nomenclatura<br />Meta Ads
          </h1>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 8, lineHeight: 1.6 }}>
            Padrão para campanhas, conjuntos de anúncios e anúncios.<br />
            Válido para humanos e IAs.
          </p>
        </div>

        {/* Tab Nav */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border)',
          marginBottom: 40,
          gap: 4,
        }}>
          {(['manual', 'gerador'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '10px 24px',
                background: 'none',
                border: 'none',
                borderBottom: tab === t ? '2px solid var(--accent)' : '2px solid transparent',
                color: tab === t ? '#fff' : 'var(--muted)',
                cursor: 'pointer',
                transition: 'color 0.15s',
                marginBottom: -1,
              }}
            >
              {t === 'manual' ? 'Manual' : 'Gerador'}
            </button>
          ))}
        </div>

        {tab === 'manual' ? <ManualTab /> : <GeradorTab />}

        {/* Footer */}
        <div style={{
          marginTop: 56,
          paddingTop: 24,
          borderTop: '1px solid var(--border)',
          fontFamily: 'var(--mono)',
          fontSize: 11,
          color: 'var(--muted)',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
        }}>
          <span>Agência Zau / Quanto Antes</span>
          <span>v2.0 — Mai/2026</span>
        </div>
      </div>
    </div>
  )
}

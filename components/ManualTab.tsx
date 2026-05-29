'use client'
import { useState } from 'react'

// ─── Shared primitives ────────────────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontFamily: 'var(--mono)',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      color: 'var(--muted)',
      marginBottom: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
    }}>
      {children}
      <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
    </div>
  )
}

function LevelDivider({ label }: { label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '32px 0' }}>
      <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
      <span style={{
        fontFamily: 'var(--mono)',
        fontSize: 10,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--muted)',
        background: 'var(--surface2)',
        border: '1px solid var(--border)',
        borderRadius: 20,
        padding: '4px 14px',
        whiteSpace: 'nowrap',
      }}>
        {label}
      </span>
      <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
    </div>
  )
}

function Formula({ fields }: { fields: Array<{ text: string; dim?: boolean }> }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderLeft: '3px solid var(--accent)',
      borderRadius: 4,
      padding: '20px 24px',
      marginBottom: 16,
    }}>
      <div style={{
        fontFamily: 'var(--mono)',
        fontSize: 10,
        color: 'var(--accent)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: 10,
      }}>
        Estrutura
      </div>
      <div style={{
        fontFamily: 'var(--mono)',
        fontSize: 15,
        fontWeight: 600,
        lineHeight: 1.5,
        wordBreak: 'break-all',
      }}>
        {fields.map((f, i) => (
          <span key={i} style={{ color: f.dim ? 'var(--muted)' : 'var(--accent2)' }}>
            {f.text}
          </span>
        ))}
      </div>
    </div>
  )
}

function TagCard({ name, values }: {
  name: string
  values: Array<{ pill: string; desc: string }>
}) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 4,
      padding: 16,
    }}>
      <div style={{
        fontFamily: 'var(--mono)',
        fontSize: 12,
        fontWeight: 600,
        color: 'var(--accent2)',
        marginBottom: 10,
      }}>
        {name}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {values.map((v, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
            <span style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              fontWeight: 600,
              background: 'var(--surface2)',
              border: '1px solid var(--border)',
              borderRadius: 3,
              padding: '2px 8px',
              color: '#fff',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}>
              {v.pill}
            </span>
            <span style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.4 }}>{v.desc}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function CopyableExample({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable */ }
  }

  return (
    <div
      onClick={copy}
      style={{
        background: 'var(--surface2)',
        border: `1px solid ${copied ? 'var(--green)' : 'var(--border)'}`,
        borderRadius: 4,
        padding: '12px 16px',
        fontFamily: 'var(--mono)',
        fontSize: 12,
        color: 'var(--green)',
        cursor: 'pointer',
        transition: 'border-color 0.15s, background 0.15s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        if (!copied) el.style.borderColor = 'var(--accent)'
        el.style.background = '#1a1f2e'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        if (!copied) el.style.borderColor = 'var(--border)'
        el.style.background = 'var(--surface2)'
      }}
    >
      <span style={{ flex: 1, wordBreak: 'break-all', lineHeight: 1.5 }}>{text}</span>
      <button
        onClick={copy}
        style={{
          fontFamily: 'var(--mono)',
          fontSize: 10,
          color: copied ? 'var(--green)' : 'var(--muted)',
          background: 'none',
          border: `1px solid ${copied ? 'var(--green)' : 'var(--border)'}`,
          borderRadius: 3,
          padding: '3px 8px',
          cursor: 'pointer',
          transition: 'all 0.15s',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}
      >
        {copied ? 'copiado ✓' : 'copiar'}
      </button>
    </div>
  )
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code style={{
      fontFamily: 'var(--mono)',
      fontSize: 11,
      background: 'var(--surface2)',
      border: '1px solid var(--border)',
      borderRadius: 3,
      padding: '1px 6px',
      color: 'var(--accent2)',
    }}>
      {children}
    </code>
  )
}

function Rule({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div style={{
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start',
      padding: 14,
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 4,
      fontSize: 13,
      color: 'var(--text)',
      lineHeight: 1.6,
    }}>
      <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <span>{children}</span>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ManualTab() {
  return (
    <div>

      {/* ── NÍVEL 1: CAMPANHA ── */}
      <LevelDivider label="Nível 01 — Campanha" />

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Fórmula</SectionTitle>
        <Formula fields={[
          { text: '#L[N]' },
          { text: ' - ', dim: true },
          { text: '[PRODUTO-MMAA]' },
          { text: ' - ', dim: true },
          { text: '[OBJETIVO]' },
          { text: ' - ', dim: true },
          { text: '[TEMP]' },
          { text: ' - ', dim: true },
          { text: '[ADV/AUTO]' },
          { text: ' - ', dim: true },
          { text: '[LANCE]' },
          { text: ' - ', dim: true },
          { text: 'Descrição' },
        ]} />
      </div>

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Tags disponíveis</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 16 }}>
          <TagCard
            name="#L[N] — Lançamento"
            values={[
              { pill: '#L9', desc: '9º lançamento' },
              { pill: '#L10', desc: '10º lançamento' },
              { pill: '#PP', desc: 'Perpétuo' },
            ]}
          />
          <TagCard
            name="[OBJETIVO]"
            values={[
              { pill: 'CAP', desc: 'Captação de leads' },
              { pill: 'VENDAS', desc: 'Conversão / venda' },
              { pill: 'RMK', desc: 'Remarketing' },
            ]}
          />
          <TagCard
            name="[TEMP] — Temperatura"
            values={[
              { pill: 'FRIO', desc: 'Público frio (topo)' },
              { pill: 'QUENTE', desc: 'Público quente (fundo)' },
            ]}
          />
          <TagCard
            name="[ADV/AUTO] — Orçamento"
            values={[
              { pill: 'ADV', desc: 'Advantage+ — Meta distribui o budget' },
              { pill: 'AUTO', desc: 'Manual — budget definido por conjunto' },
            ]}
          />
          <TagCard
            name="[LANCE]"
            values={[
              { pill: 'MAX', desc: 'Máximo de conversões' },
              { pill: 'COST', desc: 'Cost cap' },
              { pill: 'BID', desc: 'Bid cap' },
            ]}
          />
          <TagCard
            name="[PRODUTO-MMAA]"
            values={[
              { pill: 'ERA-2605', desc: 'Era da Cartomancia' },
              { pill: 'PHN-2605', desc: 'Projeto High Notes' },
              { pill: 'CAT-2605', desc: 'Catharina Fenuchi' },
              { pill: 'ANM-2605', desc: 'Anamnese Inteligente' },
            ]}
          />
        </div>
      </div>

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Exemplos — clique para copiar</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <CopyableExample text="#L9 - ERA-2605 - CAP - FRIO - ADV - MAX - Captação fria" />
          <CopyableExample text="#L9 - ERA-2605 - VENDAS - QUENTE - AUTO - COST - Fundo funil" />
          <CopyableExample text="#L9 - ERA-2605 - RMK - QUENTE - AUTO - MAX - Remarketing checkout" />
          <CopyableExample text="#L9 - PHN-2605 - VENDAS - FRIO - ADV - BID - Escala" />
          <CopyableExample text="#PP - ANM-2605 - VENDAS - FRIO - AUTO - MAX - Perpétuo" />
        </div>
      </div>

      {/* ── NÍVEL 2: CONJUNTO ── */}
      <LevelDivider label="Nível 02 — Conjunto de Anúncios" />

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Fórmula</SectionTitle>
        <Formula fields={[
          { text: '[NN]' },
          { text: ' - ', dim: true },
          { text: 'Descrição do público' },
        ]} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          <Rule icon="→">
            <Code>NN</Code> é o número hierárquico do público.{' '}
            <strong>00–09 = quente</strong> (exclusão progressiva).{' '}
            <strong>10+ = frio</strong> (sem exclusão).
          </Rule>
          <Rule icon="→">
            Cada número quente <strong>exclui todos os anteriores</strong>. O conjunto{' '}
            <Code>01</Code> exclui o <Code>00</Code>; o <Code>05</Code> exclui o <Code>00</Code> ao <Code>04</Code>.
          </Rule>
          <Rule icon="→">
            Públicos frios partem de <Code>10</Code>: <Code>10</Code> = Interesses,{' '}
            <Code>11</Code> = LAL, <Code>12</Code> = Brasil (amplo). Não têm exclusão entre si.
          </Rule>
        </div>
      </div>

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Hierarquia de públicos quentes (00–09)</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <TagCard
            name="Referência de numeração — quente"
            values={[
              { pill: '00', desc: 'Público mais amplo (ex: Video View 75% 14D) — sem exclusão' },
              { pill: '01', desc: 'Exclui 00 (ex: Visitou Página de Vendas 7D)' },
              { pill: '02', desc: 'Exclui 00 e 01 (ex: Iniciou Checkout)' },
              { pill: '03+', desc: 'Exclui todos os anteriores — quanto maior o número, mais quente o público' },
            ]}
          />
          <TagCard
            name="Referência de numeração — frio"
            values={[
              { pill: '10', desc: 'Interesses' },
              { pill: '11', desc: 'LAL (Lookalike)' },
              { pill: '12', desc: 'Brasil (amplo / Broad)' },
            ]}
          />
        </div>
      </div>

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Exemplos — clique para copiar</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <CopyableExample text="00 - Video View 75% 14D" />
          <CopyableExample text="01 - Visitou Página de Vendas 7D" />
          <CopyableExample text="02 - Iniciou Checkout" />
          <CopyableExample text="03 - Lista de Leads" />
          <CopyableExample text="10 - Interesses: Cartomancia e Tarot" />
          <CopyableExample text="11 - LAL 1% Compradores" />
          <CopyableExample text="12 - Brasil" />
        </div>
      </div>

      {/* ── NÍVEL 3: ANÚNCIO ── */}
      <LevelDivider label="Nível 03 — Anúncio" />

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Fórmula</SectionTitle>
        <Formula fields={[
          { text: '[ETAPA]' },
          { text: '-', dim: true },
          { text: '[FORMATO]' },
          { text: '-', dim: true },
          { text: '[SEQ]' },
          { text: '-', dim: true },
          { text: '[MONTAGEM]' },
          { text: '-', dim: true },
          { text: '[TEMP]' },
          { text: '-', dim: true },
          { text: '[PRODUTO]' },
        ]} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          <Rule icon="→">
            Separador entre campos: <Code>-</Code> (hífen simples, sem espaços) — diferente do padrão de Campanha.
          </Rule>
          <Rule icon="→">
            Para <strong>imagens</strong>, omitir <Code>[MONTAGEM]</Code> e <Code>[TEMP]</Code>.
            Formato resultante: <Code>ETAPA-IMG-SEQ-PRODUTO</Code>.
          </Rule>
          <Rule icon="→">
            Sequência global contínua: <strong>IMG de 001 a 005</strong>, <strong>VID a partir de 006</strong>. Nunca reutilizar um número.
          </Rule>
        </div>
      </div>

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Tags disponíveis</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 16 }}>
          <TagCard
            name="[ETAPA]"
            values={[
              { pill: 'VEN', desc: 'Venda / conversão' },
              { pill: 'CAP', desc: 'Captação de leads' },
            ]}
          />
          <TagCard
            name="[FORMATO]"
            values={[
              { pill: 'VID', desc: 'Vídeo' },
              { pill: 'IMG', desc: 'Imagem estática' },
              { pill: 'CAR', desc: 'Carrossel' },
            ]}
          />
          <TagCard
            name="[SEQ] — Sequência"
            values={[
              { pill: '001–005', desc: 'Reservado para IMG' },
              { pill: '006–100', desc: 'Vídeos e demais formatos' },
            ]}
          />
          <TagCard
            name="[MONTAGEM] — só VID/CAR"
            values={[
              { pill: 'G1+C1+CTA1', desc: 'Combinação de partes' },
              { pill: 'Tela verde', desc: 'Nome descritivo livre' },
              { pill: 'R1', desc: 'Reciclado (nome original)' },
            ]}
          />
          <TagCard
            name="[TEMP] — só VID/CAR"
            values={[
              { pill: 'FRIO', desc: 'Público frio (topo)' },
              { pill: 'QUENTE', desc: 'Público quente (fundo)' },
              { pill: 'REC', desc: 'Criativo reciclado' },
            ]}
          />
          <TagCard
            name="[PRODUTO]"
            values={[
              { pill: 'AGC-2605', desc: 'Catharina Fenuchi' },
              { pill: 'ERA-2605', desc: 'Era da Cartomancia' },
              { pill: 'PHN-2605', desc: 'Projeto High Notes' },
            ]}
          />
        </div>
      </div>

      <div style={{ marginBottom: 40 }}>
        <SectionTitle>Exemplos — clique para copiar</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <CopyableExample text="VEN-IMG-001-AGC-2605" />
          <CopyableExample text="VEN-IMG-003-AGC-2605" />
          <CopyableExample text="VEN-VID-006-G1+C1+CTA1-FRIO-AGC-2605" />
          <CopyableExample text="VEN-VID-021-G1+C1+CTA1-QUENTE-AGC-2605" />
          <CopyableExample text="VEN-VID-016-Tela verde-FRIO-AGC-2605" />
          <CopyableExample text="VEN-VID-030-R1-REC-AGC-2605" />
        </div>
      </div>

      {/* ── REGRAS GERAIS ── */}
      <LevelDivider label="Regras Gerais" />

      <div style={{ marginBottom: 40 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Rule icon="✓">
            Sempre usar <strong>letras maiúsculas</strong> nas tags. Facilita filtro no gerenciador.
          </Rule>
          <Rule icon="✓">
            Separador entre tags de Campanha e Conjunto:{' '}
            <Code>{' - '}</Code> (espaço, hífen, espaço).
            Para Anúncios: <Code>-</Code> (hífen simples, sem espaços).
          </Rule>
          <Rule icon="✓">
            Ao duplicar campanha pra escala, manter o nome e adicionar <Code>- ESCALA</Code> no final.
          </Rule>
          <Rule icon="✓">
            Ao pausar campanha, adicionar <Code>- PAUSADO</Code> no final — nunca deletar.
          </Rule>
          <Rule icon="✓">
            Produto + mês juntos: <Code>PHN-2605</Code>. Mês sempre no formato <Code>MMAA</Code>.
          </Rule>
          <Rule icon="✗">
            Não abreviar a descrição livre do conjunto de anúncios. Seja específico:{' '}
            <Code>RMK: View Video 75% 14D</Code>, não <Code>RMK quente</Code>.
          </Rule>
        </div>
      </div>

    </div>
  )
}

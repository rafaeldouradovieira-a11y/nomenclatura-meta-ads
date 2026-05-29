'use client'
import { useState } from 'react'

// ─── Primitives ───────────────────────────────────────────────────────────────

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

const inputBase: React.CSSProperties = {
  width: '100%',
  background: 'var(--surface2)',
  border: '1px solid var(--border)',
  borderRadius: 4,
  padding: '10px 12px',
  fontFamily: 'var(--mono)',
  fontSize: 13,
  color: 'var(--text)',
  outline: 'none',
  transition: 'border-color 0.15s',
}

function onFocus(e: React.FocusEvent<HTMLInputElement>) {
  e.target.style.borderColor = 'var(--accent)'
}
function onBlur(e: React.FocusEvent<HTMLInputElement>) {
  e.target.style.borderColor = 'var(--border)'
}

// Chips de sugestão clicáveis com descrição
function Chips({
  options,
  value,
  onSelect,
}: {
  options: Array<{ v: string; desc: string }>
  value: string
  onSelect: (v: string) => void
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 8 }}>
      {options.map((opt) => {
        const active = value.trim().toUpperCase() === opt.v.toUpperCase()
        return (
          <button
            key={opt.v}
            type="button"
            onClick={() => onSelect(opt.v)}
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 10,
              padding: '3px 9px',
              background: active ? 'rgba(0,102,255,0.12)' : 'transparent',
              border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 3,
              color: active ? '#fff' : 'var(--muted)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              lineHeight: 1.5,
              transition: 'all 0.12s',
              textAlign: 'left',
            }}
          >
            <span style={{ color: active ? 'var(--accent2)' : '#bbb', fontWeight: 600 }}>{opt.v}</span>
            <span style={{ opacity: 0.45, marginLeft: 5 }}>— {opt.desc}</span>
          </button>
        )
      })}
    </div>
  )
}

function Field({
  label,
  children,
  span,
}: {
  label: string
  children: React.ReactNode
  span?: boolean
}) {
  return (
    <div style={{ gridColumn: span ? '1 / -1' : undefined }}>
      <label style={{
        fontFamily: 'var(--mono)',
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--muted)',
        display: 'block',
        marginBottom: 6,
      }}>
        {label}
      </label>
      {children}
    </div>
  )
}

// ─── Preview + copy ────────────────────────────────────────────────────────────

function Preview({ value, incomplete }: { value: string; incomplete: boolean }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    if (incomplete) return
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable */ }
  }

  return (
    <div style={{ marginTop: 32 }}>
      <SectionTitle>Preview — nome gerado</SectionTitle>
      <div style={{
        background: 'var(--surface)',
        border: `1px solid ${copied ? 'var(--green)' : incomplete ? 'var(--border)' : 'var(--accent)'}`,
        borderRadius: 4,
        padding: '20px 24px',
        marginBottom: 12,
        transition: 'border-color 0.2s',
        minHeight: 68,
        display: 'flex',
        alignItems: 'center',
      }}>
        <span style={{
          fontFamily: 'var(--mono)',
          fontSize: 15,
          fontWeight: 600,
          color: copied ? 'var(--green)' : incomplete ? '#444' : '#fff',
          lineHeight: 1.6,
          wordBreak: 'break-all',
          letterSpacing: '0.02em',
          transition: 'color 0.2s',
        }}>
          {value}
        </span>
      </div>
      <button
        onClick={copy}
        disabled={incomplete}
        style={{
          fontFamily: 'var(--mono)',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          padding: '13px 24px',
          background: copied ? 'var(--green)' : incomplete ? 'var(--surface2)' : 'var(--accent)',
          color: copied ? '#000' : incomplete ? 'var(--muted)' : '#fff',
          border: `1px solid ${copied ? 'var(--green)' : incomplete ? 'var(--border)' : 'var(--accent)'}`,
          borderRadius: 4,
          cursor: incomplete ? 'not-allowed' : 'pointer',
          transition: 'background 0.15s, color 0.15s, border-color 0.15s',
          width: '100%',
        }}
      >
        {copied ? 'copiado ✓' : incomplete ? 'preencha todos os campos' : '↗ copiar nome'}
      </button>
    </div>
  )
}

// ─── Campanha ─────────────────────────────────────────────────────────────────

function CampanhaForm() {
  const [lancamento, setLancamento] = useState('')
  const [produto, setProduto] = useState('')
  const [objetivo, setObjetivo] = useState('')
  const [temp, setTemp] = useState('')
  const [orcamento, setOrcamento] = useState('')
  const [lance, setLance] = useState('')
  const [descricao, setDescricao] = useState('')

  const up = (s: string) => s.toUpperCase()

  const fields = [lancamento, produto, objetivo, temp, orcamento, lance, descricao]
  const incomplete = fields.some(f => !f.trim())

  const preview = [
    lancamento.trim() || '#L[N]',
    produto.trim() || '[PRODUTO]',
    objetivo.trim() || '[OBJETIVO]',
    temp.trim() || '[TEMP]',
    orcamento.trim() || '[ADV/AUTO]',
    lance.trim() || '[LANCE]',
    descricao.trim() || 'Descrição',
  ].join(' - ')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>

        <Field label="Lançamento">
          <input
            value={lancamento}
            onChange={e => setLancamento(e.target.value.toUpperCase())}
            placeholder="#L9"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={lancamento}
            onSelect={setLancamento}
            options={[
              { v: '#L9', desc: '9º lançamento' },
              { v: '#L10', desc: '10º lançamento' },
              { v: '#L11', desc: '11º lançamento' },
              { v: '#PP', desc: 'perpétuo' },
            ]}
          />
        </Field>

        <Field label="Produto">
          <input
            value={produto}
            onChange={e => setProduto(up(e.target.value))}
            placeholder="ERA-2605"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={produto}
            onSelect={setProduto}
            options={[
              { v: 'ERA-2605', desc: 'Era da Cartomancia' },
              { v: 'PHN-2605', desc: 'Projeto High Notes' },
              { v: 'CAT-2605', desc: 'Catharina Fenuchi' },
              { v: 'ANM-2605', desc: 'Anamnese Inteligente' },
            ]}
          />
        </Field>

        <Field label="Objetivo">
          <input
            value={objetivo}
            onChange={e => setObjetivo(up(e.target.value))}
            placeholder="CAPT"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={objetivo}
            onSelect={setObjetivo}
            options={[
              { v: 'CAP', desc: 'captação de leads' },
              { v: 'VENDAS', desc: 'conversão / venda' },
              { v: 'RMK', desc: 'remarketing' },
            ]}
          />
        </Field>

        <Field label="Temperatura">
          <input
            value={temp}
            onChange={e => setTemp(up(e.target.value))}
            placeholder="FRIO"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={temp}
            onSelect={setTemp}
            options={[
              { v: 'FRIO', desc: 'público frio (topo)' },
              { v: 'QUENTE', desc: 'público quente (fundo)' },
            ]}
          />
        </Field>

        <Field label="Orçamento">
          <input
            value={orcamento}
            onChange={e => setOrcamento(up(e.target.value))}
            placeholder="ADV"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={orcamento}
            onSelect={setOrcamento}
            options={[
              { v: 'ADV', desc: 'Advantage+ — Meta distribui' },
              { v: 'AUTO', desc: 'manual por conjunto' },
            ]}
          />
        </Field>

        <Field label="Lance">
          <input
            value={lance}
            onChange={e => setLance(up(e.target.value))}
            placeholder="MAX"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={lance}
            onSelect={setLance}
            options={[
              { v: 'MAX', desc: 'máximo de conversões' },
              { v: 'COST', desc: 'cost cap' },
              { v: 'BID', desc: 'bid cap' },
            ]}
          />
        </Field>

        <Field label="Descrição" span>
          <input
            value={descricao}
            onChange={e => setDescricao(e.target.value)}
            placeholder="ex: Escala, Remarketing checkout, Captação fria..."
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={descricao}
            onSelect={setDescricao}
            options={[
              { v: 'Escala', desc: 'campanha duplicada para escala' },
              { v: 'Teste', desc: 'campanha de teste' },
              { v: 'Captação fria', desc: 'topo de funil frio' },
              { v: 'Fundo funil', desc: 'quente / conversão' },
            ]}
          />
        </Field>

      </div>
      <Preview value={preview} incomplete={incomplete} />
    </div>
  )
}

// ─── Conjunto ─────────────────────────────────────────────────────────────────

function ConjuntoForm() {
  const [nn, setNn] = useState('')
  const [descricao, setDescricao] = useState('')

  const nnNum = nn !== '' ? parseInt(nn, 10) : NaN
  const isHot = !isNaN(nnNum) && nnNum >= 0 && nnNum <= 9
  const isCold = !isNaN(nnNum) && nnNum >= 10
  const nnFormatted = !isNaN(nnNum) ? String(nnNum).padStart(2, '0') : ''

  const incomplete = !nnFormatted || !descricao.trim()
  const preview = `${nnFormatted || '[NN]'} - ${descricao.trim() || 'Descrição do público'}`

  let hint = ''
  if (isHot) {
    if (nnNum === 0) hint = 'Público QUENTE mais amplo — sem exclusão'
    else {
      const excluded = Array.from({ length: nnNum }, (_, i) => String(i).padStart(2, '0')).join(', ')
      hint = `Público QUENTE — exclui: ${excluded}`
    }
  } else if (isCold) {
    hint = 'Público FRIO — sem exclusão entre si'
  }

  const nnColor = isHot ? 'var(--green)' : isCold ? 'var(--accent2)' : 'var(--text)'
  const nnBorderColor = isHot ? 'rgba(0,230,118,0.35)' : isCold ? 'rgba(0,212,255,0.35)' : 'var(--border)'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: 16 }}>

        <Field label="Número (NN)">
          <input
            type="number"
            min={0}
            max={99}
            value={nn}
            onChange={e => setNn(e.target.value)}
            placeholder="00"
            style={{ ...inputBase, color: nnColor, borderColor: nnBorderColor }}
            onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
            onBlur={e => { e.target.style.borderColor = nnBorderColor }}
          />
          <div style={{
            fontFamily: 'var(--mono)',
            fontSize: 10,
            color: 'var(--muted)',
            marginTop: 8,
            lineHeight: 1.5,
          }}>
            <span style={{ color: 'var(--green)' }}>00–09</span> = quente
            {'  ·  '}
            <span style={{ color: 'var(--accent2)' }}>10+</span> = frio
          </div>
        </Field>

        <Field label="Descrição do público">
          <input
            type="text"
            value={descricao}
            onChange={e => setDescricao(e.target.value)}
            placeholder="ex: Video View 75% 14D"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={descricao}
            onSelect={setDescricao}
            options={[
              { v: 'Video View 75% 14D', desc: 'público 00' },
              { v: 'Visitou Página de Vendas 7D', desc: 'público 01' },
              { v: 'Iniciou Checkout', desc: 'público 02' },
              { v: 'Lista de Leads', desc: 'público 03' },
              { v: 'LAL 1% Compradores', desc: 'público 11' },
              { v: 'Brasil', desc: 'público 12' },
            ]}
          />
        </Field>

      </div>

      {hint && (
        <div style={{
          padding: '10px 14px',
          background: isHot ? 'rgba(0,230,118,0.05)' : 'rgba(0,212,255,0.05)',
          border: `1px solid ${isHot ? 'rgba(0,230,118,0.2)' : 'rgba(0,212,255,0.2)'}`,
          borderRadius: 4,
          fontFamily: 'var(--mono)',
          fontSize: 11,
          color: isHot ? 'var(--green)' : 'var(--accent2)',
          lineHeight: 1.5,
        }}>
          → {hint}
        </div>
      )}

      <Preview value={preview} incomplete={incomplete} />
    </div>
  )
}

// ─── Anúncio ──────────────────────────────────────────────────────────────────

function AnuncioForm() {
  const [etapa, setEtapa] = useState('')
  const [formato, setFormato] = useState('')
  const [seq, setSeq] = useState('')
  const [montagem, setMontagem] = useState('')
  const [temp, setTemp] = useState('')
  const [produto, setProduto] = useState('')

  const up = (s: string) => s.toUpperCase()
  const formatoUpper = formato.trim().toUpperCase()
  const isImg = formatoUpper === 'IMG'
  const needsExtra = formatoUpper === 'VID' || formatoUpper === 'CAR'

  const seqFormatted = seq !== '' && !isNaN(parseInt(seq, 10))
    ? String(parseInt(seq, 10)).padStart(3, '0')
    : ''

  const required = [etapa, formato, seqFormatted, produto]
  if (needsExtra) required.push(montagem, temp)
  const incomplete = required.some(f => !f.trim())

  let preview: string
  if (!etapa && !formato) {
    preview = '[ETAPA]-[FORMATO]-[SEQ]-[PRODUTO]'
  } else if (isImg) {
    preview = [
      etapa.trim() || '[ETAPA]',
      'IMG',
      seqFormatted || '[SEQ]',
      produto.trim() || '[PRODUTO]',
    ].join('-')
  } else {
    preview = [
      etapa.trim() || '[ETAPA]',
      formato.trim() || '[FORMATO]',
      seqFormatted || '[SEQ]',
      ...(needsExtra ? [montagem.trim() || '[MONTAGEM]', temp.trim() || '[TEMP]'] : []),
      produto.trim() || '[PRODUTO]',
    ].join('-')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>

        <Field label="Etapa">
          <input
            value={etapa}
            onChange={e => setEtapa(up(e.target.value))}
            placeholder="VEN"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={etapa}
            onSelect={setEtapa}
            options={[
              { v: 'VEN', desc: 'venda / conversão' },
              { v: 'CAP', desc: 'captação de leads' },
            ]}
          />
        </Field>

        <Field label="Formato">
          <input
            value={formato}
            onChange={e => {
              setFormato(up(e.target.value))
              setMontagem('')
              setTemp('')
            }}
            placeholder="VID"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={formato}
            onSelect={v => { setFormato(v); setMontagem(''); setTemp('') }}
            options={[
              { v: 'VID', desc: 'vídeo' },
              { v: 'IMG', desc: 'imagem estática' },
              { v: 'CAR', desc: 'carrossel' },
            ]}
          />
        </Field>

        <Field label="Sequência (SEQ)">
          <input
            type="number"
            min={1}
            max={999}
            value={seq}
            onChange={e => setSeq(e.target.value)}
            placeholder={isImg ? '001' : '006'}
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <div style={{
            fontFamily: 'var(--mono)',
            fontSize: 10,
            color: 'var(--muted)',
            marginTop: 8,
            lineHeight: 1.5,
          }}>
            {isImg
              ? <><span style={{ color: 'var(--accent2)' }}>001–005</span> reservados para imagens</>
              : needsExtra
                ? <><span style={{ color: 'var(--accent2)' }}>006+</span> para vídeos e carrosséis</>
                : <><span style={{ color: 'var(--accent2)' }}>001–005</span> IMG{'  ·  '}<span style={{ color: 'var(--accent2)' }}>006+</span> VID/CAR</>
            }
          </div>
        </Field>

        <Field label="Produto">
          <input
            value={produto}
            onChange={e => setProduto(up(e.target.value))}
            placeholder="AGC-2605"
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
          />
          <Chips
            value={produto}
            onSelect={setProduto}
            options={[
              { v: 'AGC-2605', desc: 'Catharina Fenuchi' },
              { v: 'ERA-2605', desc: 'Era da Cartomancia' },
              { v: 'PHN-2605', desc: 'Projeto High Notes' },
            ]}
          />
        </Field>

        {needsExtra && (
          <>
            <Field label="Montagem">
              <input
                value={montagem}
                onChange={e => setMontagem(e.target.value)}
                placeholder="G1+C1+CTA1"
                style={inputBase}
                onFocus={onFocus}
                onBlur={onBlur}
              />
              <Chips
                value={montagem}
                onSelect={setMontagem}
                options={[
                  { v: 'G1+C1+CTA1', desc: 'combinação de partes' },
                  { v: 'Tela verde', desc: 'nome descritivo livre' },
                  { v: 'R1', desc: 'reciclado' },
                ]}
              />
            </Field>

            <Field label="Temperatura">
              <input
                value={temp}
                onChange={e => setTemp(up(e.target.value))}
                placeholder="FRIO"
                style={inputBase}
                onFocus={onFocus}
                onBlur={onBlur}
              />
              <Chips
                value={temp}
                onSelect={setTemp}
                options={[
                  { v: 'FRIO', desc: 'público frio' },
                  { v: 'QUENTE', desc: 'público quente' },
                  { v: 'REC', desc: 'criativo reciclado' },
                ]}
              />
            </Field>
          </>
        )}

      </div>

      {isImg && (
        <div style={{
          padding: '10px 14px',
          background: 'rgba(255,214,0,0.05)',
          border: '1px solid rgba(255,214,0,0.2)',
          borderRadius: 4,
          fontFamily: 'var(--mono)',
          fontSize: 11,
          color: 'var(--yellow)',
          lineHeight: 1.5,
        }}>
          → Para imagens, MONTAGEM e TEMP são omitidos automaticamente.
        </div>
      )}

      <Preview value={preview} incomplete={incomplete} />
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────

type SubTab = 'campanha' | 'conjunto' | 'anuncio'

const subTabs: { id: SubTab; label: string; desc: string }[] = [
  { id: 'campanha', label: 'Campanha', desc: 'Nível 01' },
  { id: 'conjunto', label: 'Conjunto', desc: 'Nível 02' },
  { id: 'anuncio', label: 'Anúncio', desc: 'Nível 03' },
]

export default function GeradorTab() {
  const [subTab, setSubTab] = useState<SubTab>('campanha')

  return (
    <div>
      <div style={{
        display: 'flex',
        gap: 4,
        marginBottom: 28,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 6,
        padding: 4,
      }}>
        {subTabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id)}
            style={{
              flex: 1,
              padding: '10px 16px',
              background: subTab === t.id ? 'var(--accent)' : 'none',
              color: subTab === t.id ? '#fff' : 'var(--muted)',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
              transition: 'background 0.15s, color 0.15s',
              textAlign: 'center',
            }}
          >
            <div style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>
              {t.label}
            </div>
            <div style={{
              fontFamily: 'var(--mono)',
              fontSize: 9,
              letterSpacing: '0.08em',
              opacity: 0.55,
              marginTop: 2,
            }}>
              {t.desc}
            </div>
          </button>
        ))}
      </div>

      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 6,
        padding: 24,
      }}>
        {subTab === 'campanha' && <CampanhaForm />}
        {subTab === 'conjunto' && <ConjuntoForm />}
        {subTab === 'anuncio' && <AnuncioForm />}
      </div>
    </div>
  )
}

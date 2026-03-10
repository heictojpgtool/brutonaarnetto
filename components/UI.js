import { useState } from 'react'

export function Field({ label, hint, children }) {
  return (
    <div style={S.field}>
      <div style={S.fieldTop}>
        <label style={S.label}>{label}</label>
        {hint && <span style={S.hint}>{hint}</span>}
      </div>
      {children}
    </div>
  )
}

export function AmountInput({ value, onChange, placeholder = '0', prefix = '€', suffix }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ ...S.inputWrap, boxShadow: focused ? '0 0 0 3px rgba(13,43,110,0.12)' : 'none', borderColor: focused ? '#0D2B6E' : '#E8E4DE' }}>
      {prefix && <span style={S.affix}>{prefix}</span>}
      <input
        type="number"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{ ...S.input, paddingLeft: prefix ? 36 : 14, paddingRight: suffix ? 40 : 14 }}
      />
      {suffix && <span style={{ ...S.affix, left: 'auto', right: 12 }}>{suffix}</span>}
    </div>
  )
}

export function NativeSelect({ value, onChange, children }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ position: 'relative' }}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...S.select,
          boxShadow: focused ? '0 0 0 3px rgba(13,43,110,0.12)' : 'none',
          borderColor: focused ? '#0D2B6E' : '#E8E4DE',
        }}
      >
        {children}
      </select>
      <span style={S.selectArrow}>▾</span>
    </div>
  )
}

export function SegmentedControl({ value, onChange, options }) {
  return (
    <div style={S.segWrap} role="group">
      {options.map(o => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          style={{ ...S.segBtn, ...(value === o.value ? S.segActive : {}) }}
          aria-pressed={value === o.value}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Toggle({ label, sublabel, checked, onChange }) {
  const id = label.toLowerCase().replace(/\s/g, '-')
  return (
    <label htmlFor={id} style={S.toggleRow}>
      <div style={S.toggleText}>
        <span style={S.toggleLabel}>{label}</span>
        {sublabel && <span style={S.toggleSub}>{sublabel}</span>}
      </div>
      <div style={{ ...S.track, background: checked ? '#D4500A' : '#DDD9D2' }} onClick={() => onChange(!checked)}>
        <div style={{ ...S.thumb, transform: checked ? 'translateX(22px)' : 'translateX(2px)' }} />
        <input type="checkbox" id={id} checked={checked} onChange={e => onChange(e.target.checked)} style={{ display: 'none' }} />
      </div>
    </label>
  )
}

export function PrimaryButton({ children, onClick, loading = false }) {
  return (
    <button onClick={onClick} disabled={loading} style={S.primaryBtn} aria-busy={loading}>
      {loading ? <span style={S.spinner} /> : children}
    </button>
  )
}

export function ResultCard({ label, value, sub, accent = false, animKey }) {
  return (
    <div key={animKey} style={{ ...S.resultCard, ...(accent ? S.resultAccent : {}) }} className="animate-count">
      <span style={{ ...S.resultLabel, color: accent ? 'rgba(255,255,255,0.6)' : '#888' }}>{label}</span>
      <span style={{ ...S.resultValue, color: accent ? '#fff' : '#0E0E0E' }}>{value}</span>
      {sub && <span style={{ ...S.resultSub, color: accent ? 'rgba(255,255,255,0.5)' : '#bbb' }}>{sub}</span>}
    </div>
  )
}

export function Breakdown({ rows }) {
  return (
    <div style={S.breakdown}>
      <p style={S.breakdownTitle}>Specificatie</p>
      {rows.map((r, i) => (
        <div key={i} style={{ ...S.bRow, ...(r.bold ? S.bRowBold : {}), ...(i === rows.length - 1 ? S.bRowLast : {}) }}>
          <span style={S.bLabel}>{r.label}</span>
          <span style={{ ...S.bVal, color: r.color || '#0E0E0E' }}>{r.value}</span>
        </div>
      ))}
    </div>
  )
}

export function InfoBox({ title, children }) {
  return (
    <aside style={S.infoBox} aria-label={title}>
      <p style={S.infoTitle}>{title}</p>
      {children}
    </aside>
  )
}

export function TrustBar() {
  const items = [
    { icon: '✓', text: 'Bijgewerkt januari 2026' },
    { icon: '✓', text: 'Geen registratie nodig' },
    { icon: '✓', text: 'Geen cookies of tracking' },
    { icon: '✓', text: 'Berekening 100% lokaal' },
  ]
  return (
    <div style={S.trustBar}>
      {items.map(item => (
        <div key={item.text} style={S.trustItem}>
          <span style={S.trustIcon}>{item.icon}</span>
          <span style={S.trustText}>{item.text}</span>
        </div>
      ))}
    </div>
  )
}

export function RateTable({ rows }) {
  return (
    <table style={S.rateTable} aria-label="Belastingtarieven">
      <tbody>
        {rows.map(([l, v], i) => (
          <tr key={i} style={S.rateRow}>
            <td style={S.rateLabel}>{l}</td>
            <td style={S.rateVal}>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const S = {
  field: { marginBottom: 20 },
  fieldTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 7 },
  label: { fontSize: '0.8rem', fontWeight: 600, color: '#0E0E0E', textTransform: 'uppercase', letterSpacing: '0.5px' },
  hint: { fontSize: '0.74rem', color: '#aaa' },
  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    background: '#fff',
    border: '1.5px solid #E8E4DE',
    borderRadius: 10,
    transition: 'border-color 0.15s, box-shadow 0.15s',
    overflow: 'hidden',
  },
  affix: { position: 'absolute', left: 13, color: '#bbb', fontWeight: 600, fontSize: '0.9rem', pointerEvents: 'none', userSelect: 'none' },
  input: {
    width: '100%',
    padding: '12px 14px',
    border: 'none',
    outline: 'none',
    fontSize: '1rem',
    fontWeight: 500,
    color: '#0E0E0E',
    background: 'transparent',
  },
  select: {
    width: '100%',
    padding: '12px 36px 12px 14px',
    border: '1.5px solid #E8E4DE',
    borderRadius: 10,
    background: '#fff',
    fontSize: '0.95rem',
    fontWeight: 500,
    color: '#0E0E0E',
    outline: 'none',
    appearance: 'none',
    cursor: 'pointer',
    transition: 'border-color 0.15s, box-shadow 0.15s',
  },
  selectArrow: { position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#aaa', fontSize: '0.8rem' },
  segWrap: { display: 'flex', background: '#F2EFE9', borderRadius: 10, padding: 4, gap: 2 },
  segBtn: {
    flex: 1,
    padding: '9px 10px',
    border: 'none',
    background: 'transparent',
    borderRadius: 7,
    fontSize: '0.83rem',
    fontWeight: 500,
    color: '#888',
    transition: 'all 0.18s',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
  },
  segActive: { background: '#fff', color: '#0E0E0E', fontWeight: 600, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  toggleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '13px 0',
    borderBottom: '1px solid #F2EFE9',
    cursor: 'pointer',
  },
  toggleText: { display: 'flex', flexDirection: 'column', gap: 1 },
  toggleLabel: { fontSize: '0.88rem', fontWeight: 500, color: '#0E0E0E' },
  toggleSub: { fontSize: '0.75rem', color: '#aaa' },
  track: { width: 46, height: 26, borderRadius: 13, position: 'relative', transition: 'background 0.2s', flexShrink: 0, cursor: 'pointer' },
  thumb: { position: 'absolute', top: 3, width: 20, height: 20, background: '#fff', borderRadius: '50%', boxShadow: '0 1px 4px rgba(0,0,0,0.25)', transition: 'transform 0.2s' },
  primaryBtn: {
    width: '100%',
    padding: '14px 20px',
    background: '#0D2B6E',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontSize: '0.95rem',
    fontWeight: 600,
    letterSpacing: '0.2px',
    marginTop: 8,
    transition: 'background 0.15s, transform 0.1s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 48,
    cursor: 'pointer',
  },
  spinner: {
    width: 18,
    height: 18,
    border: '2.5px solid rgba(255,255,255,0.3)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
    display: 'inline-block',
  },
  resultCard: {
    background: '#F7F5F2',
    borderRadius: 12,
    padding: '16px 18px',
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
  },
  resultAccent: { background: '#0D2B6E' },
  resultLabel: { fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' },
  resultValue: { fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.3px' },
  resultSub: { fontSize: '0.73rem' },
  breakdown: { background: '#F7F5F2', borderRadius: 12, overflow: 'hidden', marginTop: 2 },
  breakdownTitle: { padding: '12px 16px', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#aaa', borderBottom: '1px solid #EDEAE4' },
  bRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', borderBottom: '1px solid #EDEAE4', fontSize: '0.85rem' },
  bRowBold: { fontWeight: 700, background: '#EDEAE4' },
  bRowLast: { borderBottom: 'none' },
  bLabel: { color: '#555' },
  bVal: { fontWeight: 600 },
  infoBox: {
    background: '#fff',
    border: '1px solid #E8E4DE',
    borderRadius: 14,
    padding: '20px 22px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
  },
  infoTitle: { fontSize: '0.82rem', fontWeight: 700, color: '#0E0E0E', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.4px' },
  trustBar: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '8px 16px',
    padding: '16px 0',
  },
  trustItem: { display: 'flex', alignItems: 'center', gap: 7 },
  trustIcon: { width: 18, height: 18, background: '#E8F5EE', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#1A6B3C', fontWeight: 700, flexShrink: 0 },
  trustText: { fontSize: '0.8rem', color: '#555' },
  rateTable: { width: '100%', borderCollapse: 'collapse' },
  rateRow: { borderBottom: '1px solid #F2EFE9' },
  rateLabel: { padding: '9px 0', fontSize: '0.82rem', color: '#555' },
  rateVal: { padding: '9px 0', fontSize: '0.82rem', fontWeight: 700, color: '#D4500A', textAlign: 'right' },
}

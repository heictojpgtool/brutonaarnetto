import { useState } from 'react'
import Layout from '../components/Layout'
import { Field, AmountInput, NativeSelect, SegmentedControl, Toggle, PrimaryButton, ResultCard, Breakdown, InfoBox, TrustBar, RateTable } from '../components/UI'
import { berekenNetto, fmt, fmtEur, RATES } from '../utils/tax'
import { useLang } from '../utils/langContext'
import { T } from '../utils/i18n'
import Link from 'next/link'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Hoe bereken ik mijn netto salaris?', acceptedAnswer: { '@type': 'Answer', text: 'U berekent uw netto salaris door van uw bruto salaris de loonheffing (36,97% of 49,50%), AOW-premie (17,90%) en ZVW-bijdrage af te trekken en de heffingskortingen op te tellen.' } },
    { '@type': 'Question', name: 'Wat zijn de belastingtarieven in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'In 2026 geldt een tarief van 36,97% voor inkomens tot €75.518. Voor het deel daarboven geldt 49,50%.' } },
    { '@type': 'Question', name: 'Hoeveel vakantiegeld krijg ik?', acceptedAnswer: { '@type': 'Answer', text: 'U heeft recht op minimaal 8% vakantiegeld over uw bruto jaarsalaris. Bij €3.500/maand bruto ontvangt u circa €3.360 vakantiegeld.' } },
  ],
}

const MORE_TOOLS = [
  { href: '/vakantiegeld',     icon: '🏖', nl: 'Vakantiegeld',        en: 'Holiday Pay',      sub_nl: 'Bereken uw uitkering',  sub_en: 'Calculate allowance' },
  { href: '/zzp',              icon: '💼', nl: 'ZZP Uurtarief',       en: 'Freelance Rate',   sub_nl: 'Wat moet u vragen?',    sub_en: 'What to charge?' },
  { href: '/reiskosten',       icon: '🚗', nl: 'Reiskosten',          en: 'Travel Cost',      sub_nl: '€0,23 per km',          sub_en: '€0.23 per km' },
  { href: '/ontslag',          icon: '📋', nl: 'Ontslagvergoeding',   en: 'Severance Pay',    sub_nl: 'Transitievergoeding',   sub_en: 'Transition pay' },
]

export default function HomePage() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [bruto, setBruto] = useState('3500')
  const [periode, setPeriode] = useState('maand')
  const [leeftijd, setLeeftijd] = useState('normaal')
  const [vakantie, setVakantie] = useState(true)
  const [expat, setExpat] = useState(false)
  const [pensio, setPensio] = useState(false)
  const [result, setResult] = useState(null)
  const [calcKey, setCalcKey] = useState(0)

  function bereken() {
    let maand = parseFloat(bruto) || 0
    if (periode === 'jaar') maand = maand / 12
    if (periode === 'week') maand = (maand * 52) / 12
    const r = berekenNetto({ brutoMaand: maand, leeftijd, expat, pensio })
    setResult({ ...r, showVakantie: vakantie })
    setCalcKey(k => k + 1)
  }

  const breakdownRows = result ? [
    { label: t.gross_month,    value: fmtEur(result.brutoMaand),  color: '#1A6B3C' },
    { label: t.income_tax,     value: '– ' + fmtEur(result.lhMaand),   color: '#B91C1C' },
    { label: t.aow,            value: '– ' + fmtEur(result.aowMaand),  color: '#B91C1C' },
    { label: t.ww,             value: '– ' + fmtEur(result.wwMaand),   color: '#B91C1C' },
    { label: t.zvw,            value: '– ' + fmtEur(result.zvwMaand),  color: '#B91C1C' },
    { label: t.work_credit,    value: '+ ' + fmtEur(result.arbeidMaand), color: '#1A6B3C' },
    { label: t.general_credit, value: '+ ' + fmtEur(result.ahkMaand),   color: '#1A6B3C' },
    { label: t.net_month_row,  value: fmtEur(result.nettoMaand), color: '#0D2B6E', bold: true },
  ] : []

  const heroTitle = {
    nl: <><em style={S.h1Em}>Netto salaris</em> berekenen</>,
    en: <>Calculate your <em style={S.h1Em}>net salary</em></>,
    de: <><em style={S.h1Em}>Nettogehalt</em> berechnen</>,
    fr: <>Calculez votre <em style={S.h1Em}>salaire net</em></>,
    pl: <>Oblicz swoje <em style={S.h1Em}>wynagrodzenie netto</em></>,
  }

  const heroDesc = {
    nl: 'De meest nauwkeurige bruto naar netto calculator van Nederland. Inclusief loonheffing, AOW, heffingskortingen en vakantiegeld.',
    en: 'The most accurate Netherlands gross-to-net calculator. Includes income tax, AOW, tax credits and holiday allowance.',
    de: 'Der genaueste Brutto-Netto-Rechner für die Niederlande. Inkl. Lohnsteuer, AOW, Steuervergünstigungen und Urlaubsgeld.',
    fr: 'Le calculateur brut-net le plus précis des Pays-Bas. Inclut l\'impôt sur le revenu, l\'AOW et les crédits d\'impôt.',
    pl: 'Najbardziej dokładny kalkulator brutto-netto dla Holandii. Zawiera podatek dochodowy, AOW i ulgi podatkowe.',
  }

  return (
    <Layout pageKey="index">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div style={S.hero}>
        <div style={S.heroInner}>
          <div style={S.heroLeft} className="animate-up">
            <div style={S.eyebrow}><span style={S.eyebrowDot} />Belastingtarieven 2025–2026 · Gratis · Geen account</div>
            <h1 style={S.h1}>{heroTitle[lang] || heroTitle.nl}</h1>
            <p style={S.heroDesc}>{heroDesc[lang] || heroDesc.nl}</p>
            <div style={S.heroStats}>
              {[['36,97%', 'Belastingtarief schijf 1'], ['€3.362', 'Heffingskorting 2025'], ['8%', 'Vakantiegeld']].map(([v, l]) => (
                <div key={l} style={S.stat}><span style={S.statVal}>{v}</span><span style={S.statLabel}>{l}</span></div>
              ))}
            </div>
          </div>
          <div style={S.heroRight}><div style={S.quickBadge}>⚡ Direct resultaat</div></div>
        </div>
      </div>

      <div style={S.page}>
        <div style={S.grid}>
          <div style={S.calcCol}>
            <div style={S.calcCard}>
              <div style={S.calcTop}>
                <h2 style={S.calcTitle}>{lang === 'en' ? 'Gross to Net Calculator' : lang === 'de' ? 'Brutto-Netto-Rechner' : lang === 'fr' ? 'Calculateur Brut → Net' : lang === 'pl' ? 'Kalkulator Brutto → Netto' : 'Bruto naar Netto Calculator'}</h2>
                <span style={S.calcYear}>2025 / 2026</span>
              </div>
              <div style={S.calcBody}>
                <div style={S.row2}>
                  <Field label={t.gross_salary} hint="">
                    <AmountInput value={bruto} onChange={setBruto} placeholder="3.500" />
                  </Field>
                  <Field label={t.per_period}>
                    <NativeSelect value={periode} onChange={setPeriode}>
                      <option value="maand">{t.per_month}</option>
                      <option value="jaar">{t.per_year}</option>
                      <option value="week">{t.per_week}</option>
                    </NativeSelect>
                  </Field>
                </div>

                <Field label={t.employment}>
                  <SegmentedControl value={leeftijd} onChange={setLeeftijd} options={[
                    { value: 'jong',    label: t.age_under23 },
                    { value: 'normaal', label: t.age_23_66 },
                    { value: 'oud',     label: t.age_67plus },
                  ]} />
                </Field>

                <div style={{ margin: '4px 0 12px' }}>
                  <Toggle label={t.holiday_pay_label} sublabel={t.holiday_pay_sub} checked={vakantie} onChange={setVakantie} />
                  <Toggle label={t.expat_label}        sublabel={t.expat_sub}       checked={expat}    onChange={setExpat}    />
                  <Toggle label={t.pension_label}      sublabel={t.pension_sub}     checked={pensio}   onChange={setPensio}   />
                </div>

                <PrimaryButton onClick={bereken}>{t.calc_btn}</PrimaryButton>

                {result && (
                  <div style={S.results} key={calcKey} className="animate-up">
                    <div style={S.resultHero}>
                      <div style={S.rhTop}>
                        <span style={S.rhLabel}>{t.net_monthly}</span>
                        <span style={S.rhRate}>{result.effectief.toFixed(1)}% {t.effective_rate}</span>
                      </div>
                      <div style={S.rhAmount}>€{fmt(result.nettoMaand)}</div>
                      <div style={S.rhSub}>{t.after_tax} · {new Date().getFullYear()}</div>
                    </div>
                    <div style={S.resultGrid}>
                      <ResultCard label={t.net_yearly}       value={fmtEur(result.nettoJaar)} />
                      {result.showVakantie && <ResultCard label={t.holiday_result} value={fmtEur(result.vakGeld)} />}
                      <ResultCard label={t.total_deduction}  value={fmtEur(result.inhouding)} />
                      <ResultCard label={t.effective_rate}   value={result.effectief.toFixed(1) + '%'} />
                    </div>
                    <Breakdown rows={breakdownRows} />
                  </div>
                )}
              </div>
            </div>

            <div style={S.otherCalcs}>
              <p style={S.otherTitle}>{t.more_calcs}</p>
              <div style={S.otherGrid}>
                {MORE_TOOLS.map(c => (
                  <Link key={c.href} href={c.href} style={S.otherCard}>
                    <span style={S.otherIcon}>{c.icon}</span>
                    <div>
                      <div style={S.otherLabel}>{lang === 'en' ? c.en : c.nl}</div>
                      <div style={S.otherSub}>{lang === 'en' ? c.sub_en : c.sub_nl}</div>
                    </div>
                    <span style={S.otherArrow}>→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside style={S.sidebar}>
            <InfoBox title={t.trusted}><TrustBar /></InfoBox>
            <InfoBox title={t.tax_rates}>
              <RateTable rows={[
                ['Schijf 1 (t/m €75.518)', '36,97%'],
                ['Schijf 2 (boven €75.518)', '49,50%'],
                ['Heffingskorting (max)', '€ 3.362'],
                ['Arbeidskorting (max)', '€ 5.052'],
                ['AOW-premie', '17,90%'],
                ['Vakantiegeld', '8,00%'],
              ]} />
            </InfoBox>
          </aside>
        </div>
      </div>
    </Layout>
  )
}

const S = {
  hero: { background: 'linear-gradient(160deg, #0A1F54 0%, #0D2B6E 55%, #102F80 100%)', padding: '64px 24px 80px', overflow: 'hidden' },
  heroInner: { maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, alignItems: 'center' },
  heroLeft: { maxWidth: 620 },
  heroRight: { display: 'flex', alignItems: 'flex-start' },
  eyebrow: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', fontWeight: 500, color: 'rgba(255,255,255,0.55)', marginBottom: 20, letterSpacing: '0.3px' },
  eyebrowDot: { width: 6, height: 6, borderRadius: '50%', background: '#D4500A', flexShrink: 0, display: 'inline-block' },
  h1: { fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4.5vw,3.2rem)', fontWeight: 700, color: '#fff', lineHeight: 1.12, marginBottom: 18, letterSpacing: '-0.5px' },
  h1Em: { fontStyle: 'italic', color: '#E8956B', fontWeight: 400 },
  heroDesc: { fontSize: '1rem', color: 'rgba(255,255,255,0.62)', lineHeight: 1.65, marginBottom: 36, maxWidth: 520 },
  heroStats: { display: 'flex', gap: 32 },
  stat: { display: 'flex', flexDirection: 'column', gap: 2 },
  statVal: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: '#fff' },
  statLabel: { fontSize: '0.73rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.3px' },
  quickBadge: { background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.65)', padding: '8px 16px', borderRadius: 100, fontSize: '0.8rem', fontWeight: 500, whiteSpace: 'nowrap' },
  page: { maxWidth: 1160, margin: '0 auto', padding: '40px 24px 0' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: 28, marginBottom: 56, alignItems: 'start' },
  calcCol: { display: 'flex', flexDirection: 'column', gap: 20 },
  calcCard: { background: '#fff', borderRadius: 18, border: '1px solid #E8E4DE', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  calcTop: { padding: '20px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F2EFE9' },
  calcTitle: { fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: '#0E0E0E' },
  calcYear: { fontSize: '0.75rem', fontWeight: 600, color: '#D4500A', background: '#FDF0E8', padding: '3px 10px', borderRadius: 100, border: '1px solid #F5D5B8' },
  calcBody: { padding: '24px 28px' },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  results: { marginTop: 24 },
  resultHero: { background: 'linear-gradient(135deg, #0A1F54, #0D2B6E)', borderRadius: 14, padding: '22px 24px', marginBottom: 14 },
  rhTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  rhLabel: { fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'rgba(255,255,255,0.5)' },
  rhRate: { fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', background: 'rgba(255,255,255,0.08)', padding: '3px 8px', borderRadius: 100 },
  rhAmount: { fontFamily: 'var(--font-display)', fontSize: '2.8rem', fontWeight: 700, color: '#fff', letterSpacing: '-1px', lineHeight: 1, marginBottom: 6 },
  rhSub: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' },
  resultGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 },
  sidebar: { display: 'flex', flexDirection: 'column', gap: 16 },
  otherCalcs: {},
  otherTitle: { fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', color: '#aaa', marginBottom: 10 },
  otherGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
  otherCard: { display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', background: '#fff', borderRadius: 12, border: '1px solid #E8E4DE', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', textDecoration: 'none' },
  otherIcon: { fontSize: '1.2rem', flexShrink: 0 },
  otherLabel: { fontSize: '0.82rem', fontWeight: 600, color: '#0E0E0E' },
  otherSub: { fontSize: '0.73rem', color: '#aaa' },
  otherArrow: { marginLeft: 'auto', color: '#ccc', fontSize: '0.85rem', flexShrink: 0 },
}

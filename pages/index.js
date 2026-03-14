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
    { '@type': 'Question', name: 'Hoe bereken ik mijn netto salaris in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'U berekent uw netto salaris door van uw bruto salaris de loonheffing (36,97% of 49,50%), AOW-premie (17,90%) en ZVW-bijdrage af te trekken en de heffingskortingen op te tellen.' } },
    { '@type': 'Question', name: 'Wat zijn de belastingtarieven in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'In 2026 geldt een tarief van 36,97% voor inkomens tot €75.518. Voor het deel daarboven geldt 49,50%.' } },
    { '@type': 'Question', name: 'Hoeveel vakantiegeld krijg ik per maand?', acceptedAnswer: { '@type': 'Answer', text: 'U heeft recht op minimaal 8% vakantiegeld over uw bruto jaarsalaris. Bij €3.500/maand bruto ontvangt u circa €3.360 vakantiegeld per jaar.' } },
    { '@type': 'Question', name: 'Wat is de heffingskorting in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'De algemene heffingskorting bedraagt maximaal €3.362 in 2026. De arbeidskorting is maximaal €5.052.' } },
  ],
}

const MORE_TOOLS = [
  { href: '/vakantiegeld',  icon: '🏖', nl: 'Vakantiegeld',      en: 'Holiday Pay',    sub_nl: 'Bereken uw uitkering', sub_en: 'Calculate allowance' },
  { href: '/zzp',           icon: '💼', nl: 'ZZP Uurtarief',     en: 'Freelance Rate', sub_nl: 'Wat moet u vragen?',   sub_en: 'What to charge?' },
  { href: '/reiskosten',    icon: '🚗', nl: 'Reiskosten',        en: 'Travel Cost',    sub_nl: '€0,23 per km',         sub_en: '€0.23 per km' },
  { href: '/ontslag',       icon: '📋', nl: 'Ontslagvergoeding', en: 'Severance Pay',  sub_nl: 'Transitievergoeding',  sub_en: 'Transition pay' },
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
    { label: t.gross_month,    value: fmtEur(result.brutoMaand),         color: '#1A6B3C' },
    { label: t.income_tax,     value: '– ' + fmtEur(result.lhMaand),     color: '#B91C1C' },
    { label: t.aow,            value: '– ' + fmtEur(result.aowMaand),    color: '#B91C1C' },
    { label: t.ww,             value: '– ' + fmtEur(result.wwMaand),     color: '#B91C1C' },
    { label: t.zvw,            value: '– ' + fmtEur(result.zvwMaand),    color: '#B91C1C' },
    { label: t.work_credit,    value: '+ ' + fmtEur(result.arbeidMaand), color: '#1A6B3C' },
    { label: t.general_credit, value: '+ ' + fmtEur(result.ahkMaand),    color: '#1A6B3C' },
    { label: t.net_month_row,  value: fmtEur(result.nettoMaand), color: '#0D2B6E', bold: true },
  ] : []

  const heroTitle = {
    nl: <><em style={S.h1Em}>Netto salaris</em> berekenen 2026</>,
    en: <>Calculate your <em style={S.h1Em}>net salary</em> 2026</>,
    de: <><em style={S.h1Em}>Nettogehalt</em> berechnen 2026</>,
    fr: <>Calculez votre <em style={S.h1Em}>salaire net</em> 2026</>,
    pl: <>Oblicz swoje <em style={S.h1Em}>wynagrodzenie netto</em> 2026</>,
  }

  const heroDesc = {
    nl: 'Gratis bruto naar netto salaris calculator voor Nederland 2026. Inclusief loonheffing, AOW-premie, heffingskortingen, arbeidskorting en vakantiegeld berekening.',
    en: 'Free Netherlands gross-to-net salary calculator 2026. Includes income tax, AOW, tax credits and holiday allowance.',
    de: 'Kostenloser Brutto-Netto-Rechner für die Niederlande 2026. Inkl. Lohnsteuer, AOW, Steuervergünstigungen und Urlaubsgeld.',
    fr: 'Calculateur brut-net gratuit pour les Pays-Bas 2026. Inclut l\'impôt sur le revenu, l\'AOW et les crédits d\'impôt.',
    pl: 'Darmowy kalkulator brutto-netto dla Holandii 2026. Zawiera podatek dochodowy, AOW i ulgi podatkowe.',
  }

  return (
    <Layout pageKey="index">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div style={S.hero} className="hero-section">
        <div style={S.heroInner}>
          <div style={S.eyebrow} className="animate-up">
            <span style={S.eyebrowDot} />
            Belastingtarieven 2025–2026 · Gratis · Geen account nodig
          </div>
          <div style={S.heroTopRow}>
            <h1 style={S.h1} className="animate-up">
              {heroTitle[lang] || heroTitle.nl}
            </h1>
            <div style={S.quickBadge} className="hero-desktop-badge">⚡ Direct resultaat</div>
          </div>
          <p style={S.heroDesc} className="animate-up">
            {heroDesc[lang] || heroDesc.nl}
          </p>
          <div style={S.heroStats} className="animate-up">
            {[
              ['36,97%', 'Belastingtarief schijf 1'],
              ['€3.362', 'Heffingskorting 2026'],
              ['8%',     'Vakantiegeld'],
            ].map(([v, l]) => (
              <div key={l} style={S.stat}>
                <span style={S.statVal}>{v}</span>
                <span style={S.statLabel}>{l}</span>
              </div>
            ))}
          </div>
          <a href="#calculator" style={S.heroCta} className="animate-up hero-cta-mobile">
            Bereken mijn netto salaris →
          </a>
        </div>
      </div>

      <div style={S.page}>
        <div style={S.grid} className="main-grid">

          <div style={S.calcCol}>
            <div style={S.calcCard} id="calculator">
              <div style={S.calcTop}>
                <h2 style={S.calcTitle}>
                  {lang === 'en' ? 'Gross to Net Salary Calculator Netherlands'
                    : lang === 'de' ? 'Brutto-Netto-Rechner Niederlande'
                    : lang === 'fr' ? 'Calculateur Brut → Net Pays-Bas'
                    : lang === 'pl' ? 'Kalkulator Brutto → Netto Holandia'
                    : 'Bruto naar Netto Salaris Calculator Nederland'}
                </h2>
                <span style={S.calcYear}>2025 / 2026</span>
              </div>
              <div style={S.calcBody}>
                <div style={S.row2}>
                  <Field label={t.gross_salary}>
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
                  <SegmentedControl
                    value={leeftijd}
                    onChange={setLeeftijd}
                    options={[
                      { value: 'jong',    label: t.age_under23 },
                      { value: 'normaal', label: t.age_23_66 },
                      { value: 'oud',     label: t.age_67plus },
                    ]}
                  />
                </Field>
                <div style={S.toggleGroup}>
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
                      <ResultCard label={t.net_yearly}      value={fmtEur(result.nettoJaar)} />
                      {result.showVakantie && <ResultCard label={t.holiday_result} value={fmtEur(result.vakGeld)} />}
                      <ResultCard label={t.total_deduction} value={fmtEur(result.inhouding)} />
                      <ResultCard label={t.effective_rate}  value={result.effectief.toFixed(1) + '%'} />
                    </div>
                    <Breakdown rows={breakdownRows} />
                  </div>
                )}
              </div>
            </div>

            <div style={S.otherCalcs}>
              <p style={S.otherTitle}>{t.more_calcs}</p>
              <div style={S.otherGrid} className="other-grid">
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

          <aside style={S.sidebar} className="sidebar-col">
            <InfoBox title={t.trusted}><TrustBar /></InfoBox>
            <InfoBox title={t.tax_rates}>
              <RateTable rows={[
                ['Schijf 1 (t/m €75.518)',   '36,97%'],
                ['Schijf 2 (boven €75.518)', '49,50%'],
                ['Heffingskorting (max)',     '€ 3.362'],
                ['Arbeidskorting (max)',      '€ 5.052'],
                ['AOW-premie',               '17,90%'],
                ['ZVW-bijdrage werknemer',   '5,43%'],
                ['WW-premie (werkgever)',     '2,74%'],
                ['Vakantiegeld (minimum)',    '8,00%'],
              ]} />
            </InfoBox>
            <InfoBox title="Hoe werkt de berekening?">
              <p style={S.seoText}>
                Uw <strong>netto salaris</strong> wordt berekend door van uw bruto maandloon de
                loonheffing, AOW-premie en ZVW-bijdrage af te trekken, en daarna de
                heffingskortingen op te tellen. De <strong>arbeidskorting</strong> en
                <strong> algemene heffingskorting</strong> verlagen uw belastingdruk aanzienlijk.
              </p>
            </InfoBox>
          </aside>
        </div>

        <section style={S.faqSection}>
          <h2 style={S.faqTitle}>Veelgestelde vragen over netto salaris berekenen</h2>
          <div style={S.faqGrid} className="faq-grid">
            {[
              {
                q: 'Hoe bereken ik mijn netto salaris in 2026?',
                a: 'Trek van uw bruto maandloon de loonheffing (36,97% of 49,50%), AOW-premie (17,90%) en ZVW-bijdrage (5,43%) af. Tel daarna de heffingskorting (€3.362) en arbeidskorting (max €5.052) op. Het resultaat is uw netto maandloon.',
              },
              {
                q: 'Wat is het verschil tussen bruto en netto salaris?',
                a: 'Uw bruto salaris is wat uw werkgever betaalt vóór belastingen. Uw netto salaris is wat u na alle inhoudingen op uw rekening ontvangt. Het verschil bestaat uit loonheffing, premies en bijdragen.',
              },
              {
                q: 'Hoeveel vakantiegeld bouw ik op per maand?',
                a: 'U heeft recht op minimaal 8% vakantiegeld over uw bruto jaarsalaris. Bij een bruto maandloon van €3.500 is dat circa €3.360 per jaar, uitbetaald in mei of juni.',
              },
              {
                q: 'Wat is de 30%-regeling voor expats?',
                a: 'Met de 30%-regeling mag 30% van uw bruto salaris onbelast worden uitgekeerd als kostenvergoeding. Dit verlaagt uw effectieve belastingdruk aanzienlijk voor in aanmerking komende buitenlandse werknemers.',
              },
            ].map(({ q, a }) => (
              <div key={q} style={S.faqItem}>
                <h3 style={S.faqQ}>{q}</h3>
                <p style={S.faqA}>{a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  )
}

const S = {
  hero: {
    background: 'linear-gradient(160deg, #0A1F54 0%, #0D2B6E 55%, #102F80 100%)',
    padding: 'clamp(36px, 6vw, 64px) clamp(16px, 4vw, 40px) clamp(44px, 7vw, 80px)',
    overflow: 'hidden',
  },
  heroInner: {
    maxWidth: 760,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  heroTopRow: {
    width: '100%',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  eyebrow: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    fontSize: 'clamp(0.7rem, 2vw, 0.78rem)',
    fontWeight: 500, color: 'rgba(255,255,255,0.55)',
    marginBottom: 14, letterSpacing: '0.3px',
  },
  eyebrowDot: {
    width: 6, height: 6, borderRadius: '50%',
    background: '#D4500A', flexShrink: 0, display: 'inline-block',
  },
  h1: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(1.9rem, 5.5vw, 3.2rem)',
    fontWeight: 700, color: '#fff',
    lineHeight: 1.1, letterSpacing: '-0.5px',
    flex: '1 1 auto',
    margin: 0,
  },
  h1Em: { fontStyle: 'italic', color: '#E8956B', fontWeight: 400 },
  heroDesc: {
    fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
    color: 'rgba(255,255,255,0.62)',
    lineHeight: 1.65, marginBottom: 28,
    maxWidth: 580,
  },
  heroStats: {
    display: 'flex',
    gap: 'clamp(20px, 5vw, 40px)',
    flexWrap: 'wrap',
    marginBottom: 28,
  },
  stat: { display: 'flex', flexDirection: 'column', gap: 3 },
  statVal: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(1.25rem, 3.5vw, 1.6rem)',
    fontWeight: 700, color: '#fff',
  },
  statLabel: {
    fontSize: 'clamp(0.68rem, 1.5vw, 0.73rem)',
    color: 'rgba(255,255,255,0.45)', letterSpacing: '0.3px',
  },
  quickBadge: {
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: 'rgba(255,255,255,0.65)',
    padding: '7px 14px', borderRadius: 100,
    fontSize: '0.78rem', fontWeight: 500,
    whiteSpace: 'nowrap', alignSelf: 'flex-start',
    flexShrink: 0,
  },
  heroCta: {
    display: 'inline-block',
    background: '#D4500A',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: 100,
    fontSize: '0.95rem',
    fontWeight: 600,
    textDecoration: 'none',
    letterSpacing: '0.1px',
  },
  page: { maxWidth: 1160, margin: '0 auto', padding: 'clamp(20px,4vw,40px) 16px 0' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0,1fr) 300px',
    gap: 28, marginBottom: 56, alignItems: 'start',
  },
  calcCol: { display: 'flex', flexDirection: 'column', gap: 20 },
  calcCard: {
    background: '#fff', borderRadius: 18,
    border: '1px solid #E8E4DE', overflow: 'hidden',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  },
  calcTop: {
    padding: 'clamp(14px,2vw,20px) clamp(16px,2vw,28px)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    borderBottom: '1px solid #F2EFE9', flexWrap: 'wrap', gap: 8,
  },
  calcTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(0.9rem,2vw,1.1rem)',
    fontWeight: 600, color: '#0E0E0E',
  },
  calcYear: {
    fontSize: '0.75rem', fontWeight: 600, color: '#D4500A',
    background: '#FDF0E8', padding: '3px 10px',
    borderRadius: 100, border: '1px solid #F5D5B8', whiteSpace: 'nowrap',
  },
  calcBody: { padding: 'clamp(16px,3vw,24px) clamp(16px,3vw,28px)' },
  row2: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 },
  toggleGroup: { margin: '4px 0 12px' },
  results: { marginTop: 24 },
  resultHero: {
    background: 'linear-gradient(135deg, #0A1F54, #0D2B6E)',
    borderRadius: 14, padding: 'clamp(16px,3vw,22px) clamp(16px,3vw,24px)', marginBottom: 14,
  },
  rhTop: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6,
  },
  rhLabel: {
    fontSize: '0.72rem', fontWeight: 600,
    textTransform: 'uppercase', letterSpacing: '0.6px', color: 'rgba(255,255,255,0.5)',
  },
  rhRate: {
    fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)',
    background: 'rgba(255,255,255,0.08)', padding: '3px 8px', borderRadius: 100,
  },
  rhAmount: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(2rem, 6vw, 2.8rem)',
    fontWeight: 700, color: '#fff', letterSpacing: '-1px', lineHeight: 1, marginBottom: 6,
  },
  rhSub: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' },
  resultGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px,1fr))',
    gap: 10, marginBottom: 14,
  },
  sidebar: { display: 'flex', flexDirection: 'column', gap: 16 },
  seoText: { fontSize: '0.83rem', color: '#555', lineHeight: 1.65 },
  otherCalcs: {},
  otherTitle: {
    fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase',
    letterSpacing: '0.6px', color: '#aaa', marginBottom: 10,
  },
  otherGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))', gap: 10 },
  otherCard: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '14px 16px', background: '#fff', borderRadius: 12,
    border: '1px solid #E8E4DE', boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
    textDecoration: 'none',
  },
  otherIcon: { fontSize: '1.2rem', flexShrink: 0 },
  otherLabel: { fontSize: '0.82rem', fontWeight: 600, color: '#0E0E0E' },
  otherSub: { fontSize: '0.73rem', color: '#aaa' },
  otherArrow: { marginLeft: 'auto', color: '#ccc', fontSize: '0.85rem', flexShrink: 0 },
  faqSection: { padding: 'clamp(32px,5vw,56px) 0' },
  faqTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(1.2rem,3vw,1.6rem)',
    fontWeight: 700, color: '#0E0E0E',
    marginBottom: 28, letterSpacing: '-0.3px',
  },
  faqGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))',
    gap: 20,
  },
  faqItem: {
    background: '#fff', borderRadius: 14,
    border: '1px solid #E8E4DE', padding: 'clamp(16px,2vw,24px)',
    boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
  },
  faqQ: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(0.88rem,1.5vw,1rem)',
    fontWeight: 600, color: '#0D2B6E', marginBottom: 10,
  },
  faqA: { fontSize: '0.875rem', color: '#555', lineHeight: 1.65 },
}

if (typeof document !== 'undefined') {
  const style = document.createElement('style')
  style.textContent = `
    .hero-section { width: 100%; box-sizing: border-box; }
    .main-grid { display: grid; grid-template-columns: minmax(0,1fr) 300px; gap: 28px; align-items: start; }
    .hero-cta-mobile { display: none; }
    @media (max-width: 900px) {
      .main-grid { grid-template-columns: 1fr !important; }
      .sidebar-col { display: grid !important; grid-template-columns: 1fr 1fr; gap: 16px; }
    }
    @media (max-width: 600px) {
      .hero-section { padding-left: 16px !important; padding-right: 16px !important; }
      .hero-desktop-badge { display: none !important; }
      .hero-cta-mobile { display: inline-block !important; width: 100%; text-align: center; box-sizing: border-box; }
      .main-grid { grid-template-columns: 1fr !important; }
      .sidebar-col { display: flex !important; flex-direction: column !important; gap: 12px !important; }
      .other-grid { grid-template-columns: 1fr 1fr !important; }
      .faq-grid { grid-template-columns: 1fr !important; }
    }
    @media (max-width: 380px) {
      .other-grid { grid-template-columns: 1fr !important; }
    }
  `
  document.head.appendChild(style)
}
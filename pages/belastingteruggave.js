import { useState } from 'react'
import Layout from '../components/Layout'
import { Field, AmountInput, PrimaryButton } from '../components/UI'
import { fmtEur } from '../utils/tax'
import { useLang } from '../utils/langContext'
import { T } from '../utils/i18n'
import Link from 'next/link'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Wanneer moet ik belastingaangifte doen?', acceptedAnswer: { '@type': 'Answer', text: 'De aangifte over 2025 kunt u indienen tussen 1 maart en 1 mei 2026, met uitstel tot 1 september 2026.' } },
    { '@type': 'Question', name: 'Hoe lang duurt het voor ik belasting terugkrijg?', acceptedAnswer: { '@type': 'Answer', text: 'Doorgaans 3 tot 8 weken na het indienen van de aangifte via Mijn Belastingdienst.' } },
    { '@type': 'Question', name: 'Hoeveel belasting krijg ik terug?', acceptedAnswer: { '@type': 'Answer', text: 'Het gemiddelde teruggaafbedrag is circa 800 euro per jaar, afhankelijk van uw persoonlijke aftrekposten.' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('42000')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = v * 0.02
    setResult({ calc })
  }

  const h1Text = { nl: 'Belastingteruggave Calculator 2026', en: 'Tax Refund Calculator', de: 'Steuerrückerstattung Rechner', fr: 'Calculateur Remboursement Impot', pl: 'Kalkulator Zwrotu Podatku' }
  const descText = { nl: 'Bereken uw verwachte belastingteruggave. Gemiddeld krijgt 70% van de Nederlanders geld terug.', en: 'Estimate your tax refund. On average 70% of Dutch taxpayers receive money back.' }
  const labelText = { nl: 'Bruto jaarinkomen', en: 'Annual gross income' }
  const resultLabel = { nl: 'Geschatte teruggave per jaar', en: 'Estimated refund per year' }
  const eyebrowText = { nl: 'Belastingteruggave · Aangifte 2026', en: 'Tax refund · Return 2026' }

  return (
    <Layout pageKey="belastingteruggave">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>💸 {eyebrowText[lang] || eyebrowText.nl}</span>
          <h1 style={h1}><em style={em}>{h1Text[lang] || h1Text.nl}</em></h1>
          <p style={desc}>{descText[lang] || descText.nl}</p>
        </div>
      </div>
      <div style={page}>
        <div style={card}>
          <Field label={labelText[lang] || labelText.nl}>
            <AmountInput value={amount} onChange={setAmount} />
          </Field>
          <PrimaryButton onClick={bereken}>
            {lang === 'en' ? 'Calculate' : lang === 'de' ? 'Berechnen' : lang === 'fr' ? 'Calculer' : lang === 'pl' ? 'Oblicz' : 'Berekenen'} &rarr;
          </PrimaryButton>
          {result && (
            <div style={results}>
              <p style={rLabel}>{resultLabel[lang] || resultLabel.nl}</p>
              <div style={rBig}>{fmtEur(result.calc)}</div>
            </div>
          )}
          <div style={articleSection}>
            {lang === 'en' ? (
              <><h2 style={S.ah2}>Why do people get a tax refund?</h2>
          <p style={S.ap}>Approximately <strong>70% of Dutch taxpayers</strong> receive a refund due to deductible expenses, partial year worked, or fluctuating income. The average refund is &euro;500-&euro;1,500 per year. File your 2025 return from <strong>March 1, 2026</strong>. Deadline: May 1, 2026.</p></>
            ) : (
              <><h2 style={S.ah2}>Waarom krijgen mensen belasting terug?</h2>
          <p style={S.ap}>Circa <strong>70% van alle belastingbetalers</strong> ontvangt geld terug. Dit komt door aftrekposten, gedeeltelijk jaar gewerkt of wisselend inkomen. Gemiddeld teruggaafbedrag: &euro;500-&euro;1.500 per jaar. Aangifte 2025 indienen vanaf <strong>1 maart 2026</strong>, deadline 1 mei 2026.</p></>
            )}
          </div>
          <div style={links}>
            <p style={linksTitle}>{t.more_calcs}</p>
            <Link href="/" style={lnk}>&#128176; {lang === 'en' ? 'Gross to Net Calculator' : 'Bruto naar Netto Calculator'}</Link>
            <Link href="/vakantiegeld" style={lnk}>&#127958; {lang === 'en' ? 'Holiday Pay Calculator' : 'Vakantiegeld Calculator'}</Link>
            <Link href="/zzp" style={lnk}>&#128188; {lang === 'en' ? 'Freelance Rate Calculator' : 'ZZP Uurtarief Calculator'}</Link>
            <Link href="/netto-naar-bruto" style={lnk}>&#128260; {lang === 'en' ? 'Net to Gross Calculator' : 'Netto naar Bruto Calculator'}</Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}

const hero = { background: 'linear-gradient(160deg, #0A1F54, #0D2B6E)', padding: '56px 24px 72px' }
const heroInner = { maxWidth: 760, margin: '0 auto' }
const eyebrow = { display: 'inline-block', fontSize: '0.78rem', fontWeight: 500, color: 'rgba(255,255,255,0.55)', marginBottom: 16 }
const h1 = { fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700, color: '#fff', lineHeight: 1.15, marginBottom: 14 }
const em = { fontStyle: 'italic', color: '#E8956B', fontWeight: 400 }
const desc = { fontSize: '1rem', color: 'rgba(255,255,255,0.62)', lineHeight: 1.65 }
const page = { maxWidth: 780, margin: '0 auto', padding: '36px 24px 60px' }
const card = { background: '#fff', borderRadius: 18, border: '1px solid #E8E4DE', padding: '32px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }
const results = { marginTop: 24, background: 'linear-gradient(135deg, #0A1F54, #0D2B6E)', borderRadius: 14, padding: '22px 24px' }
const rLabel = { fontSize: '0.78rem', fontWeight: 500, color: 'rgba(255,255,255,0.5)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.4px' }
const rBig = { fontFamily: 'var(--font-display)', fontSize: '2.6rem', fontWeight: 700, color: '#fff', letterSpacing: '-1px' }
const articleSection = { marginTop: 32, paddingTop: 24, borderTop: '1px solid #F2EFE9' }
const links = { marginTop: 32, paddingTop: 24, borderTop: '1px solid #F2EFE9' }
const linksTitle = { fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#aaa', marginBottom: 12 }
const lnk = { display: 'block', padding: '10px 14px', background: '#F7F5F2', borderRadius: 8, fontSize: '0.87rem', fontWeight: 500, color: '#333', marginBottom: 8, textDecoration: 'none' }
const S = {
  ah2: { fontSize: '1rem', fontWeight: 700, color: '#0D2B6E', marginTop: 22, marginBottom: 8 },
  ap: { fontSize: '0.88rem', color: '#555', lineHeight: 1.75, marginBottom: 10 },
}

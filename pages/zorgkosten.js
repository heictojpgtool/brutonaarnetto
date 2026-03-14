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
    { '@type': 'Question', name: 'Welke zorgkosten kan ik aftrekken?', acceptedAnswer: { '@type': 'Answer', text: 'Kosten voor arts, tandarts, fysiotherapeut en hulpmiddelen zijn aftrekbaar als ze boven 1,65% van uw inkomen uitkomen.' } },
    { '@type': 'Question', name: 'Is het eigen risico aftrekbaar?', acceptedAnswer: { '@type': 'Answer', text: 'Nee, het eigen risico is niet aftrekbaar als specifieke zorgkosten.' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('2000')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = v * 0.3697
    setResult({ calc })
  }

  const h1Text = { nl: 'Zorgkosten Aftrek Calculator 2026', en: 'Healthcare Deduction Calculator', de: 'Krankheitskosten Rechner', fr: 'Calculateur Frais Medicaux', pl: 'Kalkulator Kosztow Zdrowotnych' }
  const descText = { nl: 'Bereken uw belastingaftrek voor specifieke zorgkosten. Aftrekbaar boven drempel van 1,65% inkomen.', en: 'Calculate tax deduction for healthcare costs. Deductible above threshold of 1.65% income.' }
  const labelText = { nl: 'Specifieke zorgkosten per jaar', en: 'Specific healthcare costs per year' }
  const resultLabel = { nl: 'Belastingvoordeel (indicatief)', en: 'Tax benefit (indicative)' }
  const eyebrowText = { nl: 'Zorgkosten · Specifieke aftrek', en: 'Healthcare · Specific deduction' }

  return (
    <Layout pageKey="zorgkosten">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>🏥 {eyebrowText[lang] || eyebrowText.nl}</span>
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
              <><h2 style={S.ah2}>Which healthcare costs are tax deductible?</h2>
          <p style={S.ap}>Specific medical costs are deductible above a <strong>threshold of 1.65% of your threshold income</strong>. Deductible costs include: doctor, dentist, physiotherapy, medical aids, and medical transport. Your health insurance own-risk (eigen risico) is not deductible.</p></>
            ) : (
              <><h2 style={S.ah2}>Welke zorgkosten zijn aftrekbaar?</h2>
          <p style={S.ap}>Specifieke zorgkosten zijn aftrekbaar als ze boven de <strong>drempel van 1,65% van uw drempelinkomen</strong> uitkomen. Aftrekbare kosten zijn: arts, tandarts, fysiotherapeut, hulpmiddelen en medisch vervoer. Het eigen risico is niet aftrekbaar.</p></>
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

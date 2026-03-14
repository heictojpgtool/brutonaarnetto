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
    { '@type': 'Question', name: 'Hoe wordt de maximale hypotheek berekend?', acceptedAnswer: { '@type': 'Answer', text: 'Geldverstrekkers gebruiken de Nibud-normen op basis van uw bruto jaarinkomen. Als vuistregel circa 4 tot 4,5 keer uw inkomen.' } },
    { '@type': 'Question', name: 'Kan ik hypotheekrenteaftrek gebruiken in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, hypotheekrenteaftrek is in 2026 nog mogelijk, beperkt tot het tarief van de eerste schijf (36,97%).' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('55000')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = v * 4.5
    setResult({ calc })
  }

  const h1Text = { nl: 'Hypotheek Calculator 2026', en: 'Mortgage Calculator', de: 'Hypothekenrechner', fr: 'Calculateur Hypotheque', pl: 'Kalkulator Hipoteki' }
  const descText = { nl: 'Bereken uw maximale hypotheek op basis van uw bruto inkomen. Indicatieve berekening normen 2026.', en: 'Calculate your maximum mortgage based on gross income. Indicative 2026 standards.' }
  const labelText = { nl: 'Bruto jaarinkomen', en: 'Annual gross income' }
  const resultLabel = { nl: 'Maximale hypotheek (indicatief)', en: 'Maximum mortgage (indicative)' }
  const eyebrowText = { nl: 'Hypotheek · Maximale hypotheek 2026', en: 'Mortgage · Maximum mortgage 2026' }

  return (
    <Layout pageKey="hypotheek">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>🏠 {eyebrowText[lang] || eyebrowText.nl}</span>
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
              <><h2 style={S.ah2}>How much mortgage can I get?</h2>
          <p style={S.ap}>You can borrow approximately <strong>4 to 4.5 times your annual gross income</strong>. For &euro;55,000 income, the indicative maximum is &euro;247,500. The exact amount depends on mortgage rates and Dutch Nibud standards 2026.</p></>
            ) : (
              <><h2 style={S.ah2}>Hoeveel hypotheek kan ik krijgen?</h2>
          <p style={S.ap}>Als vuistregel kunt u ruwweg <strong>4 tot 4,5 keer uw bruto jaarinkomen</strong> lenen. Bij &euro;55.000/jaar is de maximale hypotheek indicatief circa &euro;247.500. De exacte hoogte hangt af van de rente en de Nibud-normen 2026.</p></>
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

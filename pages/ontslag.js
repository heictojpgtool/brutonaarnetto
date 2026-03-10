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
    { '@type': 'Question', name: 'Heb ik altijd recht op transitievergoeding?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, als uw werkgever het dienstverband beëindigt. Uitzondering: bij ernstig verwijtbaar handelen van de werknemer.' } },
    { '@type': 'Question', name: 'Wat is het maximum in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'In 2026 is het maximum 98.000 euro bruto, of één jaarsalaris als dat hoger is.' } },
    { '@type': 'Question', name: 'Is de transitievergoeding belast?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, de transitievergoeding is belast als loon. U kunt overwegen het in een stamrecht te storten om belasting uit te stellen.' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('3500')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = Math.min(v * 12 * (5/12), 98000)
    setResult({ calc })
  }

  const h1Text = { nl: 'Ontslagvergoeding Calculator 2026', en: 'Severance Pay Calculator', de: 'Abfindungsrechner', fr: 'Calculateur Indemnite Licenciement', pl: 'Kalkulator Odprawy' }
  const descText = { nl: 'Bereken uw transitievergoeding bij ontslag. 1/3 maandsalaris per dienstjaar (max 98.000 euro).', en: 'Calculate your transition allowance. 1/3 month salary per year of service (max 98,000 euro).' }
  const labelText = { nl: 'Bruto maandsalaris', en: 'Gross monthly salary' }
  const resultLabel = { nl: 'Transitievergoeding (5 jaar dienst)', en: 'Transition allowance (5 yrs service)' }
  const eyebrowText = { nl: 'Ontslag · Transitievergoeding 2026', en: 'Dismissal · Transition allowance 2026' }

  return (
    <Layout pageKey="ontslag">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>📋 {eyebrowText[lang] || eyebrowText.nl}</span>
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
              <><h2 style={S.ah2}>What is the transitievergoeding?</h2>
          <p style={S.ap}>The transition allowance equals <strong>1/3 of monthly salary per year worked</strong>, capped at &euro;98,000 (2026). For &euro;3,500/month and 5 years of service: &euro;5,833. You are entitled to it after just 1 month of employment.</p></>
            ) : (
              <><h2 style={S.ah2}>Wat is de transitievergoeding?</h2>
          <p style={S.ap}>De transitievergoeding bedraagt <strong>1/3 bruto maandsalaris per gewerkt jaar</strong>, maximaal &euro;98.000 (2026). Bij &euro;3.500/maand en 5 jaar dienst ontvangt u: 5 x (&euro;3.500 x 1/3) = &euro;5.833.</p>
          <h2 style={S.ah2}>Wanneer heeft u geen recht op transitievergoeding?</h2>
          <p style={S.ap}>U heeft geen recht als u zelf ontslag neemt, wegens ernstig verwijtbaar gedrag wordt ontslagen, of als u de AOW-leeftijd heeft bereikt.</p></>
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

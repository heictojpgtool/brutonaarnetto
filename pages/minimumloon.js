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
    { '@type': 'Question', name: 'Wat is het minimumloon per uur in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'Het wettelijk minimumloon bedraagt 14,40 euro per uur voor werknemers van 21 jaar en ouder per 1 januari 2026.' } },
    { '@type': 'Question', name: 'Hoe vaak wordt het minimumloon verhoogd?', acceptedAnswer: { '@type': 'Answer', text: 'Het minimumloon wordt twee keer per jaar verhoogd: per 1 januari en per 1 juli.' } },
    { '@type': 'Question', name: 'Geldt het minimumloon ook voor ZZP-ers?', acceptedAnswer: { '@type': 'Answer', text: 'Nee, het wettelijk minimumloon geldt alleen voor werknemers in loondienst.' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('40')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = v * 14.40 * 52 / 12
    setResult({ calc })
  }

  const h1Text = { nl: 'Minimumloon Calculator 2026', en: 'Minimum Wage Calculator 2026', de: 'Mindestlohn Rechner 2026', fr: 'Calculateur Salaire Minimum 2026', pl: 'Kalkulator Placy Minimalnej 2026' }
  const descText = { nl: 'Wettelijk minimumloon 2026: 14,40 euro per uur voor werknemers van 21 jaar en ouder.', en: 'Statutory minimum wage 2026: 14.40 euro per hour for workers aged 21 and older.' }
  const labelText = { nl: 'Contracturen per week', en: 'Contract hours per week' }
  const resultLabel = { nl: 'Minimumloon per maand (23+)', en: 'Minimum wage per month (23+)' }
  const eyebrowText = { nl: 'Minimumloon · Bijgewerkt 1 januari 2026', en: 'Minimum Wage · Updated January 2026' }

  return (
    <Layout pageKey="minimumloon">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>📊 {eyebrowText[lang] || eyebrowText.nl}</span>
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
              <><h2 style={S.ah2}>Dutch minimum wage 2026</h2>
          <p style={S.ap}>From January 1, 2026, the statutory minimum wage is <strong>&euro;14.40 per hour</strong> for workers aged 21 and older. For a 40-hour week this equals approximately &euro;2,496 gross per month. Workers under 21 receive a percentage of the adult minimum wage.</p></>
            ) : (
              <><h2 style={S.ah2}>Wettelijk minimumloon 2026</h2>
          <p style={S.ap}>Per 1 januari 2026 bedraagt het wettelijk minimumloon <strong>&euro;14,40 per uur</strong> voor werknemers van 21 jaar en ouder. Voor een fulltime werkweek van 40 uur is dat circa &euro;2.496 bruto per maand. Het minimumloon wordt twee keer per jaar geïndexeerd.</p>
          <p style={S.ap}>Jongeren onder 21 jaar ontvangen een percentage: 20-jarigen 80%, 19-jarigen 60% en 18-jarigen 50% van het volwassen minimumloon.</p></>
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

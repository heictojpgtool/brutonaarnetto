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
    { '@type': 'Question', name: 'Hoe hoog moet mijn uurtarief zijn als ZZP-er?', acceptedAnswer: { '@type': 'Answer', text: 'Formule: (gewenst nettoloon x 1,7 + vaste kosten) / declarabele uren. Gemiddeld 1.200-1.400 declarabele uren per jaar.' } },
    { '@type': 'Question', name: 'Moet ik BTW rekenen als ZZP-er?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, de meeste ZZP-ers rekenen 21% BTW bovenop hun uurtarief. U draagt deze BTW af via de BTW-aangifte.' } },
    { '@type': 'Question', name: 'Wat is de zelfstandigenaftrek in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'De zelfstandigenaftrek bedraagt 3.750 euro in 2026 als u minimaal 1.225 uur per jaar aan uw onderneming besteedt.' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('45000')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = (v / 0.62 + 5000) / (52 * 5 * 8 * 0.80)
    setResult({ calc })
  }

  const h1Text = { nl: 'ZZP Uurtarief Calculator 2026', en: 'Freelance Rate Calculator', de: 'Freelancer Stundensatz', fr: 'Taux Horaire Freelance', pl: 'Stawka Godzinowa ZZP' }
  const descText = { nl: 'Bereken uw minimale uurtarief als ZZP-er op basis van uw gewenste netto inkomen.', en: 'Calculate your minimum hourly rate as a freelancer based on desired net income.' }
  const labelText = { nl: 'Gewenst netto inkomen per jaar', en: 'Desired net income per year' }
  const resultLabel = { nl: 'Minimaal uurtarief (excl. BTW)', en: 'Min. hourly rate (excl. VAT)' }
  const eyebrowText = { nl: 'ZZP · Uurtarief berekenen', en: 'Freelance · Hourly rate calculator' }

  return (
    <Layout pageKey="zzp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>💼 {eyebrowText[lang] || eyebrowText.nl}</span>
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
              <><h2 style={S.ah2}>How to calculate your freelance rate?</h2>
          <p style={S.ap}>Your rate must cover income tax, healthcare, AOW pension, vacation and business costs. Rule of thumb: multiply desired net salary by 1.6 to 2.0. Average Dutch rates in 2026: IT <strong>&euro;75-&euro;125/hr</strong>, marketing &euro;55-&euro;85/hr.</p></>
            ) : (
              <><h2 style={S.ah2}>Hoe berekent u uw ZZP uurtarief?</h2>
          <p style={S.ap}>Als ZZP-er moet uw uurtarief meer zijn dan uw gewenste nettoloon. U betaalt <strong>inkomstenbelasting, zorgverzekering en AOW-premies</strong> zelf. Vuistregel: vermenigvuldig uw gewenste nettosalaris met 1,6 tot 2,0.</p>
          <h2 style={S.ah2}>Realistisch ZZP uurtarief in 2026</h2>
          <p style={S.ap}>Het gemiddelde ZZP uurtarief in Nederland ligt tussen <strong>&euro;60 en &euro;120 per uur</strong>. IT-freelancers vragen gemiddeld &euro;85-&euro;120/uur, marketing &euro;55-&euro;80/uur.</p></>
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

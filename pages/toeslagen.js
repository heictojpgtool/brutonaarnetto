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
    { '@type': 'Question', name: 'Hoeveel zorgtoeslag krijg ik in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'De maximale zorgtoeslag voor alleenstaanden is circa 127 euro per maand. U heeft recht als uw inkomen onder circa 37.000 euro per jaar blijft.' } },
    { '@type': 'Question', name: 'Hoe vraag ik toeslagen aan?', acceptedAnswer: { '@type': 'Answer', text: 'Via Mijn Toeslagen op toeslagen.nl, met terugwerkende kracht tot 1 september van het jaar daarna.' } },
    { '@type': 'Question', name: 'Verlies ik toeslag als mijn inkomen stijgt?', acceptedAnswer: { '@type': 'Answer', text: 'Mogelijk ja. Geef inkomensstijgingen direct door aan de Belastingdienst om terugvordering te voorkomen.' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('35000')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = Math.max(0, (40000 - v)) * 0.1 / 12
    setResult({ calc })
  }

  const h1Text = { nl: 'Toeslagen Check 2026', en: 'Benefits Check 2026', de: 'Alle Zuschusse 2026', fr: 'Verificateur Aides 2026', pl: 'Weryfikator Swiadczen 2026' }
  const descText = { nl: 'Check welke toeslagen u ontvangt in 2026. Zorgtoeslag, huurtoeslag, kindgebonden budget.', en: 'Check which allowances you receive in 2026. Healthcare, rent, and child benefit.' }
  const labelText = { nl: 'Bruto jaarinkomen', en: 'Annual gross income' }
  const resultLabel = { nl: 'Geschatte zorgtoeslag per maand', en: 'Estimated healthcare allowance/month' }
  const eyebrowText = { nl: 'Toeslagen · Alle vergoedingen 2026', en: 'Benefits · All allowances 2026' }

  return (
    <Layout pageKey="toeslagen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>✅ {eyebrowText[lang] || eyebrowText.nl}</span>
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
              <><h2 style={S.ah2}>Which allowances exist in 2026?</h2>
          <p style={S.ap}>The Dutch government offers four main allowances: <strong>zorgtoeslag</strong> (healthcare), <strong>huurtoeslag</strong> (rent), <strong>kinderbijslag</strong> (child benefit), and <strong>kinderopvangtoeslag</strong> (childcare). The maximum zorgtoeslag for single persons is approximately <strong>&euro;127/month</strong> in 2026. Apply at toeslagen.nl.</p></>
            ) : (
              <><h2 style={S.ah2}>Welke toeslagen bestaan er in 2026?</h2>
          <p style={S.ap}>De Nederlandse overheid kent vier toeslagen: <strong>zorgtoeslag, huurtoeslag, kinderbijslag</strong> en <strong>kinderopvangtoeslag</strong>. De maximale zorgtoeslag voor alleenstaanden is circa <strong>&euro;127 per maand</strong> in 2026. Alle toeslagen aanvragen via toeslagen.nl.</p></>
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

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
    { '@type': 'Question', name: 'Wat is de bijtelling voor een elektrische auto in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'Voor een volledig elektrische leaseauto geldt 16% bijtelling over de eerste 30.000 euro cataloguswaarde en 22% over het meerdere.' } },
    { '@type': 'Question', name: 'Hoe vermijd ik bijtelling?', acceptedAnswer: { '@type': 'Answer', text: 'Door maximaal 500 kilometer privé per jaar te rijden en dit bij te houden in een rittenadministratie.' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('45000')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = v * 0.22 / 12 * 0.3697
    setResult({ calc })
  }

  const h1Text = { nl: 'Leaseauto Bijtelling Calculator 2026', en: 'Lease Car Tax Calculator', de: 'Dienstwagensteuer Rechner', fr: 'Calculateur Voiture Societe', pl: 'Kalkulator Samochodu Sluzbowego' }
  const descText = { nl: 'Bereken de fiscale bijtelling van uw leaseauto. Elektrisch: 16% tot 30.000 euro, benzine/diesel: 22%.', en: 'Calculate lease car tax (bijtelling). Electric: 16% up to 30,000 euro, petrol/diesel: 22%.' }
  const labelText = { nl: 'Cataloguswaarde leaseauto', en: 'Catalogue value of lease car' }
  const resultLabel = { nl: 'Netto bijtelling per maand (22%)', en: 'Net tax addition per month (22%)' }
  const eyebrowText = { nl: 'Leaseauto · Bijtelling berekenen', en: 'Lease car · Benefit-in-kind' }

  return (
    <Layout pageKey="leaseauto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>🚙 {eyebrowText[lang] || eyebrowText.nl}</span>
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
              <><h2 style={S.ah2}>How does company car tax (bijtelling) work?</h2>
          <p style={S.ap}>Driving a company car privately adds <strong>bijtelling</strong> to your taxable income: 22% for petrol/diesel cars and <strong>16% on the first &euro;30,000</strong> for fully electric cars in 2026. No bijtelling applies if you drive fewer than 500 km privately per year.</p></>
            ) : (
              <><h2 style={S.ah2}>Hoe werkt de bijtelling?</h2>
          <p style={S.ap}>Als u privé rijdt in een leaseauto van de zaak, betaalt u <strong>bijtelling</strong>: een percentage van de cataloguswaarde belast als inkomen. Voor benzine- en dieselauto-s geldt in 2026 een bijtelling van <strong>22%</strong>. Voor volledig elektrische auto-s geldt <strong>16% over de eerste &euro;30.000</strong>.</p>
          <p style={S.ap}>U betaalt geen bijtelling als u maximaal 500 kilometer privé per jaar rijdt, aantoonbaar via een rittenadministratie.</p></>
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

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
    { '@type': 'Question', name: 'Hoeveel kinderopvangtoeslag krijg ik?', acceptedAnswer: { '@type': 'Answer', text: 'Bij een laag inkomen vergoedt de overheid tot 96% van de kosten tot het maximum uurtarief van 10,25 euro.' } },
    { '@type': 'Question', name: 'Moeten beide partners werken voor toeslag?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, beide ouders moeten werken, studeren of in een re-integratietraject zitten.' } },
    { '@type': 'Question', name: 'Hoe vraag ik kinderopvangtoeslag aan?', acceptedAnswer: { '@type': 'Answer', text: 'Via Mijn Toeslagen op toeslagen.nl, met terugwerkende kracht tot maximaal 3 maanden.' } }
  ],
}

export default function Page() {
  const { lang } = useLang()
  const t = T[lang] || T.nl
  const [amount, setAmount] = useState('55000')
  const [result, setResult] = useState(null)

  function bereken() {
    const v = parseFloat(amount) || 0
    const calc = 10.25 * 230 * 0.70
    setResult({ calc })
  }

  const h1Text = { nl: 'Kinderopvangtoeslag Calculator 2026', en: 'Childcare Allowance Calculator', de: 'Kinderbetreuungszuschuss 2026', fr: 'Allocation Garde Enfants 2026', pl: 'Dofinansowanie Opieki nad Dziecmi' }
  const descText = { nl: 'Bereken uw kinderopvangtoeslag. Max uurtarief dagopvang: 10,25 euro. Tot 96% vergoed.', en: 'Calculate childcare allowance. Max hourly rate: 10.25 euro. Up to 96% reimbursed.' }
  const labelText = { nl: 'Bruto jaarinkomen (huishouden)', en: 'Annual gross household income' }
  const resultLabel = { nl: 'Geschatte toeslag per maand', en: 'Estimated allowance per month' }
  const eyebrowText = { nl: 'Kinderopvangtoeslag · 2026', en: 'Childcare allowance · 2026' }

  return (
    <Layout pageKey="kinderopvangtoeslag">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div style={hero}>
        <div style={heroInner}>
          <span style={eyebrow}>👶 {eyebrowText[lang] || eyebrowText.nl}</span>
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
              <><h2 style={S.ah2}>How does childcare allowance work?</h2>
          <p style={S.ap}>In 2026, the maximum hourly rate for daycare is <strong>&euro;10.25</strong>. Between <strong>33% and 96%</strong> of costs are reimbursed depending on household income. Both parents must be working, studying, or in a reintegration program. Apply via toeslagen.nl.</p></>
            ) : (
              <><h2 style={S.ah2}>Hoe werkt kinderopvangtoeslag?</h2>
          <p style={S.ap}>In 2026 bedraagt het maximum uurtarief voor dagopvang <strong>&euro;10,25 per uur</strong>. Afhankelijk van uw huishoudinkomen ontvangt u <strong>33% tot 96%</strong> van de kosten vergoed. Beide ouders moeten werken, studeren of een re-integratietraject volgen. Aanvragen via toeslagen.nl.</p></>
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

import Layout from '../components/Layout'
import { useLang } from '../utils/langContext'
import Link from 'next/link'

export default function Page() {
  const { lang } = useLang()
  return (
    <Layout pageKey="index">
      <div style={hero}>
        <div style={heroInner}>
          <h1 style={h1}>Disclaimer</h1>
          <p style={desc}>BrutoNaarNet.nl — Juridische informatie</p>
        </div>
      </div>
      <div style={page}>
        <div style={card}>
          <h2 style={h2}>Indicatieve berekeningen</h2>
          <p style={p}>Alle berekeningen op BrutoNaarNet.nl zijn <strong>indicatief</strong> en bedoeld als algemene richtlijn. De uitkomsten zijn gebaseerd op officiële belastingtarieven voor 2025–2026, maar kunnen afwijken van uw persoonlijke situatie. Persoonlijke omstandigheden zoals aftrekposten, toeslagen en bijzondere regelingen zijn niet altijd meegenomen.</p>

          <h2 style={h2}>Geen fiscaal of juridisch advies</h2>
          <p style={p}>De informatie op deze website vormt <strong>geen fiscaal, financieel of juridisch advies</strong>. Voor een nauwkeurige berekening van uw persoonlijke belastingsituatie verwijzen wij u naar een erkend belastingadviseur, uw werkgever of de Belastingdienst (belastingdienst.nl).</p>

          <h2 style={h2}>Aansprakelijkheid</h2>
          <p style={p}>BrutoNaarNet.nl is niet aansprakelijk voor eventuele onjuistheden in de berekeningen of voor beslissingen die worden genomen op basis van de informatie op deze website. Gebruik de tools altijd als aanvulling, niet als vervanging voor professioneel advies.</p>

          <h2 style={h2}>Actualisering</h2>
          <p style={p}>Wij streven ernaar alle calculators actueel te houden met de meest recente belastingtarieven. Tarieven worden doorgaans bijgewerkt per 1 januari van elk jaar. Controleer altijd de officiële bronnen voor de meest actuele cijfers.</p>

          <div style={back}>
            <Link href="/" style={backLink}>← Terug naar de calculator</Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}

const hero = { background: 'linear-gradient(160deg, #0A1F54, #0D2B6E)', padding: '48px 24px 60px' }
const heroInner = { maxWidth: 760, margin: '0 auto' }
const h1 = { fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 700, color: '#fff', marginBottom: 10 }
const desc = { fontSize: '1rem', color: 'rgba(255,255,255,0.55)' }
const page = { maxWidth: 780, margin: '0 auto', padding: '36px 24px 80px' }
const card = { background: '#fff', borderRadius: 18, border: '1px solid #E8E4DE', padding: '36px 40px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }
const h2 = { fontSize: '1.1rem', fontWeight: 700, color: '#0D2B6E', marginTop: 28, marginBottom: 10 }
const p = { fontSize: '0.95rem', color: '#444', lineHeight: 1.75, marginBottom: 8 }
const back = { marginTop: 36, paddingTop: 24, borderTop: '1px solid #F2EFE9' }
const backLink = { fontSize: '0.88rem', color: '#0D2B6E', fontWeight: 600, textDecoration: 'none' }

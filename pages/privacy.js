import Layout from '../components/Layout'
import { useLang } from '../utils/langContext'
import Link from 'next/link'

export default function Page() {
  const { lang } = useLang()
  return (
    <Layout pageKey="index">
      <div style={hero}>
        <div style={heroInner}>
          <h1 style={h1}>Privacybeleid</h1>
          <p style={desc}>BrutoNaarNet.nl — Hoe wij omgaan met uw gegevens</p>
        </div>
      </div>
      <div style={page}>
        <div style={card}>
          <h2 style={h2}>Geen persoonlijke gegevens opgeslagen</h2>
          <p style={p}>BrutoNaarNet.nl slaat <strong>geen persoonlijke gegevens op</strong>. Alle berekeningen worden volledig in uw browser uitgevoerd. Wij ontvangen of bewaren geen salarisgegevens, persoonsgegevens of andere invoer die u in de calculators invult.</p>

          <h2 style={h2}>Geen account vereist</h2>
          <p style={p}>U kunt alle tools op BrutoNaarNet.nl gebruiken zonder account aan te maken of in te loggen. Wij vragen nooit om uw naam, e-mailadres of andere persoonlijke informatie.</p>

          <h2 style={h2}>Cookies en analytics</h2>
          <p style={p}>Wij kunnen gebruik maken van anonieme analytics (zoals Google Analytics) om het gebruik van de website te begrijpen. Hierbij worden <strong>geen persoonlijk identificeerbare gegevens</strong> verzameld. IP-adressen worden geanonimiseerd. U kunt cookies weigeren via uw browserinstellingen.</p>

          <h2 style={h2}>Externe links</h2>
          <p style={p}>BrutoNaarNet.nl bevat links naar externe websites zoals belastingdienst.nl. Wij zijn niet verantwoordelijk voor het privacybeleid van deze externe websites.</p>

          <h2 style={h2}>Contact</h2>
          <p style={p}>Heeft u vragen over ons privacybeleid? Neem contact met ons op via de website. Wij reageren binnen 5 werkdagen.</p>

          <h2 style={h2}>Wijzigingen</h2>
          <p style={p}>Wij behouden ons het recht voor dit privacybeleid te wijzigen. Wijzigingen worden op deze pagina gepubliceerd. Laatste update: januari 2026.</p>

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

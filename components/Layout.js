import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState, useEffect, useRef } from 'react'
import { useLang } from '../utils/langContext'
import { LANGUAGES, T, PAGE_SEO } from '../utils/i18n'

export const ALL_TOOLS = [
  { href: '/',                      nl: 'Bruto Netto',           en: 'Gross Net Calc',           icon: '💰' },
  { href: '/vakantiegeld',          nl: 'Vakantiegeld',          en: 'Holiday Pay',              icon: '🏖️' },
  { href: '/zzp',                   nl: 'ZZP Uurtarief',         en: 'Freelance Rate',           icon: '💼' },
  { href: '/reiskosten',            nl: 'Reiskosten',            en: 'Travel Cost',              icon: '🚗' },
  { href: '/ontslag',               nl: 'Ontslagvergoeding',     en: 'Severance Pay',            icon: '📋' },
  { href: '/minimumloon',           nl: 'Minimumloon',           en: 'Minimum Wage',             icon: '📊' },
  { href: '/netto-naar-bruto',      nl: 'Netto naar Bruto',      en: 'Net to Gross',             icon: '🔄' },
  { href: '/pensioen',              nl: 'Pensioen',              en: 'Pension',                  icon: '🏦' },
  { href: '/hypotheek',             nl: 'Hypotheek',             en: 'Mortgage',                 icon: '🏠' },
  { href: '/box3',                  nl: 'Box 3 Vermogen',        en: 'Box 3 Wealth',             icon: '📈' },
  { href: '/dividend',              nl: 'Dividend Belasting',    en: 'Dividend Tax',             icon: '💹' },
  { href: '/bv-salaris',            nl: 'BV Salaris DGA',        en: 'BV Salary DGA',            icon: '🏢' },
  { href: '/overwerk',              nl: 'Overwerk',              en: 'Overtime Pay',             icon: '⏰' },
  { href: '/dertiende-maand',       nl: '13e Maand',             en: '13th Month',               icon: '🎁' },
  { href: '/ww-uitkering',          nl: 'WW Uitkering',          en: 'Unemployment Benefit',     icon: '🛡️' },
  { href: '/zorgkosten',            nl: 'Zorgkosten Aftrek',     en: 'Healthcare Deduction',     icon: '🏥' },
  { href: '/studieschuld',          nl: 'Studieschuld',          en: 'Student Debt',             icon: '🎓' },
  { href: '/leaseauto',             nl: 'Leaseauto Bijtelling',  en: 'Lease Car Tax',            icon: '🚙' },
  { href: '/loonsverhoging',        nl: 'Loonsverhoging',        en: 'Salary Raise',             icon: '📉' },
  { href: '/cao-calculator',        nl: 'CAO Calculator',        en: 'CAO Agreement',            icon: '📝' },
  { href: '/kinderopvangtoeslag',   nl: 'Kinderopvangtoeslag',   en: 'Childcare Allowance',      icon: '👶' },
  { href: '/toeslagen',             nl: 'Toeslagen Check',       en: 'Benefits Check',           icon: '✅' },
  { href: '/belastingteruggave',    nl: 'Belastingteruggave',    en: 'Tax Refund',               icon: '💸' },
  { href: '/freelance-tarief',      nl: 'Freelance Tarief',      en: 'Freelance Rate Calc',      icon: '🖥️' },
  { href: '/nettoloon-vergelijker', nl: 'Salaris Vergelijker',   en: 'Salary Comparer',          icon: '⚖️' },
]

const MAIN_NAV = ALL_TOOLS.slice(0, 5)

function toolLabel(tool, lang) {
  if (lang === 'en') return tool.en
  if (lang === 'de') return tool.de || tool.nl
  if (lang === 'fr') return tool.fr || tool.nl
  if (lang === 'pl') return tool.pl || tool.nl
  return tool.nl
}

const BASE_URL = 'https://brutonaarnet.nl'

export default function Layout({ children, pageKey = 'index' }) {
  const { lang, setLang } = useLang()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const megaRef = useRef(null)
  const langRef = useRef(null)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    function handleClick(e) {
      if (megaRef.current && !megaRef.current.contains(e.target)) setMegaOpen(false)
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(false)
  }, [router.pathname])

  const t = T[lang] || T.nl
  const seoData = (PAGE_SEO[pageKey] && PAGE_SEO[pageKey][lang]) || (PAGE_SEO[pageKey] && PAGE_SEO[pageKey]['nl']) || { title: 'BrutoNaarNet.nl', desc: '' }
  const canonical = BASE_URL + router.pathname
  const currentLangObj = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0]

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: seoData.title || 'BrutoNaarNet.nl',
    url: canonical,
    description: seoData.desc,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    inLanguage: lang,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    publisher: {
      '@type': 'Organization',
      name: 'BrutoNaarNet.nl',
      url: BASE_URL,
    },
  }

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.desc} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="nl" href={BASE_URL + router.pathname} />
        <link rel="alternate" hrefLang="en" href={BASE_URL + router.pathname} />
        <link rel="alternate" hrefLang="de" href={BASE_URL + router.pathname} />
        <link rel="alternate" hrefLang="fr" href={BASE_URL + router.pathname} />
        <link rel="alternate" hrefLang="pl" href={BASE_URL + router.pathname} />
        <link rel="alternate" hrefLang="x-default" href={BASE_URL + router.pathname} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.desc} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="BrutoNaarNet.nl" />
        <meta property="og:locale" content={lang === 'nl' ? 'nl_NL' : lang === 'en' ? 'en_GB' : lang === 'de' ? 'de_DE' : lang === 'fr' ? 'fr_FR' : 'pl_PL'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.desc} />
        <meta name="theme-color" content="#0D2B6E" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>

      <header style={S.header} suppressHydrationWarning>
        <div style={S.headerInner}>
          {/* LOGO */}
          <Link href="/" style={S.logo}>
            <svg width="28" height="28" viewBox="0 0 32 32" style={{ borderRadius: 6, flexShrink: 0 }}>
              <rect width="32" height="32" rx="6" fill="#0D2B6E"/>
              <rect x="7" y="6" width="18" height="7" rx="2" fill="#D4500A"/>
              <rect x="9" y="8" width="8" height="3" rx="1" fill="white" opacity="0.9"/>
              <rect x="9" y="16" width="4" height="3" rx="1" fill="white" opacity="0.7"/>
              <rect x="14" y="16" width="4" height="3" rx="1" fill="white" opacity="0.7"/>
              <rect x="19" y="16" width="4" height="3" rx="1" fill="white" opacity="0.7"/>
              <rect x="9" y="21" width="4" height="3" rx="1" fill="white" opacity="0.7"/>
              <rect x="14" y="21" width="4" height="3" rx="1" fill="white" opacity="0.7"/>
              <rect x="19" y="21" width="4" height="3" rx="1" fill="#D4500A"/>
            </svg>
            <span style={S.logoText}>brutonaarnet</span>
            <span style={S.logoDot}>.nl</span>
          </Link>

          {/* DESKTOP NAV */}
          <nav style={S.nav}>
            {MAIN_NAV.map(tool => {
              const active = router.pathname === tool.href
              return (
                <Link key={tool.href} href={tool.href}
                  style={{ ...S.navLink, ...(active ? S.navActive : {}) }}>
                  {toolLabel(tool, lang)}
                  {active && <span style={S.navDot} />}
                </Link>
              )
            })}

            {/* MORE DROPDOWN */}
            <div ref={megaRef} style={{ position: 'relative' }}>
              <button style={{ ...S.navLink, ...S.moreBtn, ...(megaOpen ? S.navActive : {}) }}
                onClick={() => setMegaOpen(o => !o)}>
                {t.more} <span style={{ fontSize: '0.65rem', display: 'inline-block', transform: megaOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>&#9660;</span>
              </button>
              {megaOpen && (
                <div style={S.megaMenu}>
                  <div style={S.megaGrid}>
                    {ALL_TOOLS.slice(5).map(tool => (
                      <Link key={tool.href} href={tool.href}
                        style={{ ...S.megaItem, ...(router.pathname === tool.href ? S.megaActive : {}) }}
                        onClick={() => setMegaOpen(false)}>
                        <span>{tool.icon}</span>
                        <span style={{ fontSize: '0.79rem', lineHeight: 1.3 }}>{toolLabel(tool, lang)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* RIGHT SIDE */}
          <div style={S.headerRight}>
            {/* LANGUAGE SWITCHER */}
            <div ref={langRef} style={{ position: 'relative' }}>
              <button style={S.langBtn} onClick={() => setLangOpen(o => !o)}>
                <span style={{ fontSize: '1rem' }}>{currentLangObj.flag}</span>
                <span style={{ fontWeight: 600, fontSize: '0.78rem', color: '#0E0E0E' }}>{currentLangObj.name}</span>
                <span style={{ fontSize: '0.55rem', opacity: 0.5 }}>&#9660;</span>
              </button>
              {langOpen && (
                <div style={S.langDropdown}>
                  {LANGUAGES.map(lng => (
                    <button key={lng.code}
                      style={{ ...S.langOption, ...(lang === lng.code ? S.langOptionActive : {}) }}
                      onClick={() => { setLang(lng.code); setLangOpen(false) }}>
                      <span style={{ fontSize: '1rem' }}>{lng.flag}</span>
                      <span>{lng.label}</span>
                      {lang === lng.code && <span style={{ marginLeft: 'auto', color: '#0D2B6E' }}>&#10003;</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* BURGER */}
            <button style={S.burger} onClick={() => setMobileOpen(o => !o)}>
              <span style={{ ...S.burgerLine, transform: mobileOpen ? 'rotate(45deg) translate(4px,4px)' : 'none' }} />
              <span style={{ ...S.burgerLine, opacity: mobileOpen ? 0 : 1 }} />
              <span style={{ ...S.burgerLine, transform: mobileOpen ? 'rotate(-45deg) translate(4px,-4px)' : 'none' }} />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div style={S.mobileMenu}>
            {ALL_TOOLS.map(tool => (
              <Link key={tool.href} href={tool.href}
                style={{ ...S.mobileLink, ...(router.pathname === tool.href ? S.mobileLinkActive : {}) }}
                onClick={() => setMobileOpen(false)}>
                <span style={{ marginRight: 10 }}>{tool.icon}</span>
                {toolLabel(tool, lang)}
              </Link>
            ))}
            <div style={S.mobileLangRow}>
              {LANGUAGES.map(lng => (
                <button key={lng.code}
                  style={{ ...S.mobileLangBtn, ...(lang === lng.code ? S.mobileLangActive : {}) }}
                  onClick={() => { setLang(lng.code); setMobileOpen(false) }}>
                  {lng.flag} {lng.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main suppressHydrationWarning>{children}</main>

      <footer style={S.footer} suppressHydrationWarning>
        <div style={S.footerInner}>
          <div style={S.footerTop}>
            <div>
              <div style={S.footerLogo}>brutonaarnet<span style={{ color: '#D4500A' }}>.nl</span></div>
              <p style={S.footerTagline}>{t.tagline}</p>
              <div style={S.footerBadges}>
                {['Privacy', 'Gratis', 'NL', '25+ Tools'].map(b => (
                  <span key={b} style={S.badge}>{b}</span>
                ))}
              </div>
            </div>
            <div>
              <p style={S.footerColTitle}>{t.all_tools} 1</p>
              {ALL_TOOLS.slice(0, 9).map(l => (
                <Link key={l.href} href={l.href} style={S.footerLink}>{toolLabel(l, lang)}</Link>
              ))}
            </div>
            <div>
              <p style={S.footerColTitle}>{t.all_tools} 2</p>
              {ALL_TOOLS.slice(9, 18).map(l => (
                <Link key={l.href} href={l.href} style={S.footerLink}>{toolLabel(l, lang)}</Link>
              ))}
            </div>
            <div>
              <p style={S.footerColTitle}>{t.language}</p>
              {LANGUAGES.map(lng => (
                <button key={lng.code}
                  style={{ ...S.footerLink, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', padding: 0, ...(lang === lng.code ? { color: '#D4500A', fontWeight: 600 } : {}) }}
                  onClick={() => setLang(lng.code)}>
                  {lng.flag} {lng.label}
                </button>
              ))}
              <p style={{ ...S.footerColTitle, marginTop: 20 }}>{t.info}</p>
              <Link href="/disclaimer" style={S.footerLink}>Disclaimer</Link>
              <Link href="/privacy" style={S.footerLink}>Privacy</Link>
            </div>
          </div>
          <div style={S.footerBottom}>
            <p style={S.footerCopy}>© {new Date().getFullYear()} BrutoNaarNet.nl</p>
            <p style={S.footerCopy}>{t.updated}</p>
          </div>
        </div>
      </footer>
    </>
  )
}

const S = {
  header: { position: 'sticky', top: 0, zIndex: 200, background: 'rgba(247,245,242,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E8E4DE' },
  headerInner: { maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  logo: { display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, textDecoration: 'none' },
  logoText: { fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: '#0E0E0E', letterSpacing: '-0.3px' },
  logoDot: { fontSize: '1.05rem', fontWeight: 600, color: '#D4500A' },
  nav: { display: 'flex', gap: 2, alignItems: 'center', flex: 1, justifyContent: 'center' },
  navLink: { position: 'relative', padding: '7px 11px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 500, color: '#555', whiteSpace: 'nowrap', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', textDecoration: 'none', transition: 'color 0.15s, background 0.15s', display: 'inline-flex', alignItems: 'center' },
  navActive: { color: '#0E0E0E', background: '#EDEAE4', fontWeight: 600 },
  navDot: { position: 'absolute', bottom: 3, left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: '50%', background: '#D4500A' },
  moreBtn: { gap: 5 },
  megaMenu: { position: 'absolute', top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)', background: '#fff', border: '1px solid #E8E4DE', borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,0.12)', padding: 14, minWidth: 560, zIndex: 300 },
  megaGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 3 },
  megaItem: { display: 'flex', alignItems: 'center', gap: 7, padding: '8px 10px', borderRadius: 8, color: '#333', textDecoration: 'none', transition: 'background 0.15s' },
  megaActive: { background: '#F2EFE9', color: '#0D2B6E' },
  headerRight: { display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 },
  langBtn: { display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 8, border: '1px solid #E8E4DE', background: '#F7F5F2', cursor: 'pointer', fontFamily: 'inherit' },
  langDropdown: { position: 'absolute', top: 'calc(100% + 6px)', right: 0, background: '#fff', border: '1px solid #E8E4DE', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', minWidth: 175, zIndex: 300, overflow: 'hidden' },
  langOption: { display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', fontSize: '0.85rem', color: '#444', width: '100%', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500 },
  langOptionActive: { background: '#F2EFE9', color: '#0D2B6E', fontWeight: 700 },
  burger: { display: 'none', flexDirection: 'column', gap: 5, background: 'none', border: 'none', padding: 8, cursor: 'pointer' },
  burgerLine: { display: 'block', width: 22, height: 2, background: '#0E0E0E', borderRadius: 2, transition: 'transform 0.2s, opacity 0.2s' },
  mobileMenu: { background: '#fff', borderTop: '1px solid #E8E4DE', padding: '12px 24px 20px', maxHeight: '80vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 },
  mobileLink: { padding: '10px 14px', borderRadius: 8, fontSize: '0.9rem', fontWeight: 500, color: '#444', display: 'flex', alignItems: 'center', textDecoration: 'none' },
  mobileLinkActive: { background: '#F2EFE9', color: '#0E0E0E', fontWeight: 600 },
  mobileLangRow: { display: 'flex', gap: 8, flexWrap: 'wrap', padding: '12px 0 0', borderTop: '1px solid #F2EFE9', marginTop: 12 },
  mobileLangBtn: { padding: '6px 12px', borderRadius: 8, border: '1px solid #E8E4DE', background: '#F7F5F2', fontSize: '0.8rem', fontWeight: 500, color: '#555', cursor: 'pointer', fontFamily: 'inherit' },
  mobileLangActive: { background: '#0D2B6E', color: '#fff', borderColor: '#0D2B6E' },
  footer: { background: '#0E0E0E', marginTop: 80, padding: '56px 24px 28px' },
  footerInner: { maxWidth: 1200, margin: '0 auto' },
  footerTop: { display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 },
  footerLogo: { fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: 12 },
  footerTagline: { fontSize: '0.84rem', color: '#888', lineHeight: 1.65, maxWidth: 280, marginBottom: 16 },
  footerBadges: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  badge: { padding: '4px 10px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, fontSize: '0.73rem', color: '#aaa' },
  footerColTitle: { fontSize: '0.72rem', fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 14 },
  footerLink: { display: 'block', fontSize: '0.81rem', color: '#666', marginBottom: 8, textDecoration: 'none' },
  footerBottom: { borderTop: '1px solid #1e1e1e', paddingTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  footerCopy: { fontSize: '0.77rem', color: '#555' },
}

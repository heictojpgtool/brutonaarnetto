const pages = [
  { path: '/',                      priority: '1.0', freq: 'weekly'  },
  { path: '/vakantiegeld',          priority: '0.9', freq: 'monthly' },
  { path: '/zzp',                   priority: '0.9', freq: 'monthly' },
  { path: '/reiskosten',            priority: '0.9', freq: 'monthly' },
  { path: '/ontslag',               priority: '0.9', freq: 'monthly' },
  { path: '/minimumloon',           priority: '0.9', freq: 'monthly' },
  { path: '/netto-naar-bruto',      priority: '0.8', freq: 'monthly' },
  { path: '/pensioen',              priority: '0.8', freq: 'monthly' },
  { path: '/hypotheek',             priority: '0.8', freq: 'monthly' },
  { path: '/box3',                  priority: '0.8', freq: 'monthly' },
  { path: '/dividend',              priority: '0.8', freq: 'monthly' },
  { path: '/bv-salaris',            priority: '0.8', freq: 'monthly' },
  { path: '/overwerk',              priority: '0.7', freq: 'monthly' },
  { path: '/dertiende-maand',       priority: '0.7', freq: 'monthly' },
  { path: '/ww-uitkering',          priority: '0.7', freq: 'monthly' },
  { path: '/zorgkosten',            priority: '0.7', freq: 'monthly' },
  { path: '/studieschuld',          priority: '0.7', freq: 'monthly' },
  { path: '/leaseauto',             priority: '0.7', freq: 'monthly' },
  { path: '/loonsverhoging',        priority: '0.7', freq: 'monthly' },
  { path: '/cao-calculator',        priority: '0.7', freq: 'monthly' },
  { path: '/kinderopvangtoeslag',   priority: '0.7', freq: 'monthly' },
  { path: '/toeslagen',             priority: '0.7', freq: 'monthly' },
  { path: '/belastingteruggave',    priority: '0.7', freq: 'monthly' },
  { path: '/freelance-tarief',      priority: '0.7', freq: 'monthly' },
  { path: '/nettoloon-vergelijker', priority: '0.7', freq: 'monthly' },
]

export default function Sitemap(req, res) {
  const base = 'https://brutonaarnetto.org'
  const today = new Date().toISOString().split('T')[0]
  const urls = pages.map(p => `
  <url>
    <loc>${base}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.freq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}\n</urlset>`
  res.setHeader('Content-Type', 'text/xml')
  res.setHeader('Cache-Control', 'public, max-age=86400')
  res.write(xml)
  res.end()
}
export default function Robots(req, res) {
  const txt = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /_next/\n\nSitemap: https://brutonaarnetto.org/sitemap.xml\nHost: https://brutonaarnetto.org`
  res.setHeader('Content-Type', 'text/plain')
  res.write(txt)
  res.end()
}
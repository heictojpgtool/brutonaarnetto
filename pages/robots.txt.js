export default function Robots(req, res) {
  const txt = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /_next/\n\nSitemap: https://brutonaarnet.nl/sitemap.xml\nHost: https://brutonaarnet.nl`
  res.setHeader('Content-Type', 'text/plain')
  res.write(txt)
  res.end()
}

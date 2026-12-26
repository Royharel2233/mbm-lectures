// Writes one HTML file per route so search engines get each page's own
// title, description, canonical and content without running JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { render, routes } from '../dist-ssr/entry-server.js'

const SITE_URL = 'https://www.mbmlectures.com'
const template = readFileSync('dist/index.html', 'utf8')

function page(url) {
  const { html, head } = render(url)
  return template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('</head>', () => `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
}

for (const url of [...routes, '/404']) {
  const file = url === '/' ? 'dist/index.html' : `dist${url}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(url))
}

const urls = routes.map((r) => `  <url><loc>${SITE_URL}${r}</loc></url>`).join('\n')
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${routes.length} pages`)

import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import { lectures } from './data/lectures.js'

export const routes = [
  '/',
  '/lectures',
  '/organizations',
  '/book',
  '/whoami',
  '/contact',
  ...lectures.map((l) => `/lectures/${l.slug}`),
]

export function render(url) {
  const context = {}
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  )
  const { helmet } = context
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map((t) => t.toString()).join('\n    ')
  return { html, head }
}

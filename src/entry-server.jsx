import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export * from './data/seo.js'

export const render = (ruta) =>
  renderToString(
    <StaticRouter location={ruta}>
      <App />
    </StaticRouter>,
  )

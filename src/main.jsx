import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)

// En producción el HTML ya viene prerenderizado; en `npm run dev` no.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

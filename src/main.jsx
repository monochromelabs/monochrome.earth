import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.jsx'
import Milieu from './Milieu.jsx'
import Support from './Support.jsx'
import TermsOfService from './TermsOfService.jsx'
import PrivacyPolicy from './PrivacyPolicy.jsx'

const path = window.location.pathname.replace(/\/+$/, '') || '/'

const routes = {
  '/': App,
  '/milieu': Milieu,
  '/support': Support,
  '/terms-of-service': TermsOfService,
  '/privacy-policy': PrivacyPolicy,
}

const Page = routes[path] ?? App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)

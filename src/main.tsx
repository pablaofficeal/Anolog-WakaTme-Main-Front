import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Router from './Router'
import TelemetryManager from './components/TelemetryManager'
import SeoManager from './SeoManager'
import './assets/css/main.css'
import './lib/logo2'
import './lib/logo'
import './test.ts'

if (typeof window !== 'undefined') {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <HelmetProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <TelemetryManager />
          <SeoManager />
          <Router />
          <script src="./test.ts"></script>
        </BrowserRouter>
      </HelmetProvider>
    </StrictMode>,
  )
}
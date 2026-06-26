import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Router from './Router'
import TelemetryManager from './components/TelemetryManager'
import SeoManager from './SeoManager'
import './assets/css/main.css'

if (typeof window !== 'undefined') {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <TelemetryManager />
        <SeoManager />
        <Router />
      </BrowserRouter>
    </StrictMode>,
  )
}
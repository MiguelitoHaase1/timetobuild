import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import posthog from 'posthog-js'
import { PostHogProvider } from '@posthog/react'
import App from './App.tsx'
import { Hej } from './pages/Hej.tsx'
import { ImpactPrototypes } from './pages/ImpactPrototypes.tsx'
import { Listen } from './pages/Listen.tsx'
import { PageViewTracker } from './components/analytics'
import { posthogConfig } from './lib/analytics'
import './index.css'

// Before the first render. Left to the provider it starts after the page's own effects, and what they count is thrown away.
posthog.init(posthogConfig.apiKey, { api_host: posthogConfig.apiHost, ...posthogConfig.options })

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PostHogProvider client={posthog}>
      <BrowserRouter>
        <PageViewTracker />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/hej/:length?" element={<Hej />} />
          <Route path="/listen" element={<Listen />} />
          <Route path="/prototype-impact" element={<ImpactPrototypes />} />
        </Routes>
      </BrowserRouter>
    </PostHogProvider>
  </React.StrictMode>,
)

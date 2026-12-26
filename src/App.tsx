import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { MobileStickyBar } from '@/components/MobileStickyBar'
import { OmegaConcierge } from '@/components/OmegaConcierge'
import { ConciergeProvider } from '@/context/ConciergeContext'
import { Home } from '@/pages/Home'
import { Services } from '@/pages/Services'
import { Portfolio } from '@/pages/Portfolio'
import { Contact } from '@/pages/Contact'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '')
      const frame = window.requestAnimationFrame(() => {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
      return () => window.cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  return null
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1A1714]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0E]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
      <OmegaConcierge />
      <MobileStickyBar />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ConciergeProvider>
        <BrowserRouter>
          <ScrollManager />
          <AppShell />
        </BrowserRouter>
      </ConciergeProvider>
    </MotionConfig>
  )
}

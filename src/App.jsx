import { useState, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { translations } from './data/translations'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import MarqueeStrip from './components/MarqueeStrip'
import ComparisonSection from './components/ComparisonSection'
import ProcessSection from './components/ProcessSection'
import PortfolioSection from './components/PortfolioSection'
import EstimatorSection from './components/EstimatorSection'
import LeadFormSection from './components/LeadFormSection'
import FaqSection from './components/FaqSection'
import FooterAndModals from './components/FooterAndModals'

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('huurbaken-lang')
      if (saved === 'nl' || saved === 'en') return saved
    } catch {
      // ignore storage access issues
    }
    return 'nl'
  })

  const [prefill, setPrefill] = useState(null)
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    try {
      localStorage.setItem('huurbaken-lang', lang)
    } catch {
      // ignore storage access issues
    }
  }, [lang, t.meta.title])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#131C1A]">
        <Navbar lang={lang} setLang={setLang} t={t} />
        <main className="flex-1">
          <HeroSection t={t} />
          <MarqueeStrip items={t.marquee} />
          <ComparisonSection t={t} />
          <ProcessSection t={t} />
          <PortfolioSection t={t} />
          <EstimatorSection t={t} onApplyEstimate={(data) => setPrefill({ ...data, ts: Date.now() })} />
          <LeadFormSection t={t} lang={lang} prefill={prefill} />
          <FaqSection t={t} />
        </main>
        <FooterAndModals t={t} />
      </div>
    </MotionConfig>
  )
}

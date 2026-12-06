import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react'
import HuurbakenLogo from './HuurbakenLogo'

export default function Navbar({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '#why', label: t.nav.why },
    { href: '#process', label: t.nav.process },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#estimator', label: t.nav.estimator },
    { href: '#faq', label: t.nav.faq },
  ]

  const handleLinkClick = () => setMobileOpen(false)

  return (
    <>
      {/* Top Beacon Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#D98A2B] via-[#F2B863] to-[#D98A2B] origin-left z-50"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B2B26]/95 backdrop-blur-md shadow-[0_10px_35px_rgba(6,24,21,0.22)] border-b border-white/10 py-3'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a href="#top" className="focus:outline-none">
            <HuurbakenLogo variant="light" tagline={t.nav.tagline} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#D6E1DD] hover:text-[#F2B863] transition-colors relative group py-1"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#D98A2B] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions: Language Switcher + CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Animated NL / EN Language Switcher */}
            <div
              className="inline-flex items-center bg-[#143D36]/90 border border-white/15 rounded-full p-1 shadow-inner"
              role="group"
              aria-label="Language switch"
            >
              <Globe className="w-3.5 h-3.5 text-[#F2B863] ml-2 mr-1 hidden sm:block" />
              {['nl', 'en'].map((code) => {
                const active = lang === code
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={active}
                    className={`relative px-2.5 sm:px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                      active ? 'text-[#0B2B26]' : 'text-[#CFE0DA] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 bg-[#F2B863] rounded-full shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{code.toUpperCase()}</span>
                  </button>
                )
              })}
            </div>

            <motion.a
              href="#contact-form"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#D98A2B] hover:bg-[#e59838] text-[#0B2B26] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-[0_8px_20px_rgba(217,138,43,0.3)] transition-colors"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl bg-[#143D36] text-[#F7F5F0] border border-white/15 hover:bg-[#1C5248] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden bg-[#0B2B26]/98 border-t border-white/10 mt-3 backdrop-blur-lg"
            >
              <div className="px-5 py-5 flex flex-col gap-3">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="text-base font-medium text-[#E5ECE9] hover:text-[#F2B863] py-2 border-b border-white/10"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact-form"
                  onClick={handleLinkClick}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-[#D98A2B] text-[#0B2B26] font-bold py-3 px-5 rounded-xl"
                >
                  <span>{t.nav.cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

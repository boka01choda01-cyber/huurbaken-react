import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Palette, Shield, Copy, Check } from 'lucide-react'
import HuurbakenLogo from './HuurbakenLogo'

const BRAND_COLORS = [
  { name: 'Deep Forest Emerald', hex: '#0B2B26', role: 'Primary Brand & Hero Surface' },
  { name: 'Deep Architectural Moss', hex: '#143D36', role: 'Elevated Dark Cards' },
  { name: 'Beacon Amber Gold', hex: '#D98A2B', role: 'Primary CTA & Accent Light' },
  { name: 'Soft Warm Gold', hex: '#F2B863', role: 'Highlights & Active Pills' },
  { name: 'Warm Alabaster Cream', hex: '#F7F5F0', role: 'Primary Light Canvas' },
  { name: 'Charcoal Ink', hex: '#131C1A', role: 'Primary Editorial Copy' },
]

export default function FooterAndModals({ t }) {
  const [modal, setModal] = useState(null) // 'brand' | 'privacy' | null
  const [copiedHex, setCopiedHex] = useState(null)

  const copyHex = (hex) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex(null), 1500)
    }
  }

  return (
    <>
      <footer className="bg-[#08201C] text-[#D6E1DD] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <HuurbakenLogo variant="light" tagline={t.nav.tagline} />
              <p className="text-sm text-[#9EB3AC] leading-relaxed max-w-md">
                {t.footer.blurb}
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <div className="text-xs font-mono-num uppercase tracking-widest text-[#F2B863]">
                {t.footer.navTitle}
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#why" className="hover:text-[#F2B863] transition-colors">
                    {t.nav.why}
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#F2B863] transition-colors">
                    {t.nav.process}
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#F2B863] transition-colors">
                    {t.nav.portfolio}
                  </a>
                </li>
                <li>
                  <a href="#contact-form" className="hover:text-[#F2B863] transition-colors">
                    {t.nav.cta}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <div className="text-xs font-mono-num uppercase tracking-widest text-[#F2B863]">
                {t.footer.contactTitle}
              </div>
              <p className="text-sm text-[#9EB3AC] leading-relaxed">
                {t.leadForm.officeAddress}
              </p>
              <div className="text-sm">
                <a
                  href={`mailto:${t.leadForm.officeEmail}`}
                  className="text-[#F2B863] hover:underline"
                >
                  {t.leadForm.officeEmail}
                </a>
              </div>
              <div className="text-sm font-mono-num text-[#D6E1DD]">
                {t.leadForm.officePhone}
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <div className="text-xs font-mono-num uppercase tracking-widest text-[#F2B863]">
                {t.footer.brandTitle}
              </div>
              <div className="flex flex-col items-start gap-2.5 text-sm">
                <button
                  type="button"
                  onClick={() => setModal('brand')}
                  className="inline-flex items-center gap-1.5 text-left text-[#D6E1DD] hover:text-[#F2B863] transition-colors cursor-pointer"
                >
                  <Palette className="w-4 h-4 text-[#F2B863]" />
                  <span>{t.footer.brandLink}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModal('privacy')}
                  className="inline-flex items-center gap-1.5 text-left text-[#D6E1DD] hover:text-[#F2B863] transition-colors cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-[#F2B863]" />
                  <span>{t.footer.privacyLink}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#889E97]">
            <span>{t.footer.copyright}</span>
            <span>{t.footer.note}</span>
          </div>
        </div>
      </footer>

      {/* Brand Identity & Privacy Modals */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#131C1A] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E3E6E1] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B2B26]">
                    {modal === 'brand' ? t.brandModal.title : t.privacyModal.title}
                  </h3>
                  {modal === 'brand' && (
                    <p className="text-sm text-[#52605C] mt-1">{t.brandModal.subtitle}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="p-2 rounded-full bg-[#F7F5F0] text-[#0B2B26] hover:bg-[#EAE5DA] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {modal === 'brand' ? (
                <div className="space-y-6">
                  <div>
                    <div className="text-xs font-mono-num uppercase tracking-wider text-[#D98A2B] font-semibold mb-3">
                      {t.brandModal.logoTitle}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-[#0B2B26] flex items-center justify-center">
                        <HuurbakenLogo variant="light" tagline={t.nav.tagline} />
                      </div>
                      <div className="p-5 rounded-2xl bg-[#F7F5F0] border border-[#E3E6E1] flex items-center justify-center">
                        <HuurbakenLogo variant="dark" tagline={t.nav.tagline} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-mono-num uppercase tracking-wider text-[#D98A2B] font-semibold mb-3">
                      {t.brandModal.colorsTitle}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {BRAND_COLORS.map((c) => (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => copyHex(c.hex)}
                          className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F5F0] border border-[#E3E6E1] hover:border-[#0B2B26]/40 text-left cursor-pointer"
                        >
                          <span
                            className="w-10 h-10 rounded-lg border border-black/10 shrink-0"
                            style={{ backgroundColor: c.hex }}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-[#0B2B26] flex items-center justify-between">
                              <span className="font-mono-num">{c.hex}</span>
                              {copiedHex === c.hex ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5 text-[#828F8A]" />
                              )}
                            </div>
                            <div className="text-xs text-[#52605C] truncate">{c.name}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-mono-num uppercase tracking-wider text-[#D98A2B] font-semibold mb-2">
                      {t.brandModal.fontsTitle}
                    </div>
                    <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#E3E6E1] text-sm space-y-1.5">
                      <div>
                        <strong className="text-[#0B2B26]">Display:</strong>{' '}
                        <span className="font-display">Fraunces (Google Fonts)</span>
                      </div>
                      <div>
                        <strong className="text-[#0B2B26]">Body & UI:</strong>{' '}
                        <span>Plus Jakarta Sans (Google Fonts)</span>
                      </div>
                      <div>
                        <strong className="text-[#0B2B26]">Metrics / Monospace:</strong>{' '}
                        <span className="font-mono-num">JetBrains Mono (Google Fonts)</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm sm:text-base text-[#52605C] leading-relaxed">
                  {t.privacyModal.body}
                </p>
              )}

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#0B2B26] text-[#F2B863] font-bold text-sm cursor-pointer"
                >
                  {modal === 'brand' ? t.brandModal.close : t.privacyModal.close}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

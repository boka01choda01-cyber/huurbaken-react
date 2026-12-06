import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ShieldCheck, Building2, Clock, Sparkles } from 'lucide-react'
import heroBuilding from '../assets/hero-building.jpg'

export default function HeroSection({ t }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B2B26] text-[#F7F5F0] pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Architectural Grid & Animated Beacon Ambient Light */}
      <div className="absolute inset-0 bg-arch-grid pointer-events-none" />
      <div
        className="absolute top-[22%] left-[55%] w-[680px] h-[680px] rounded-full pointer-events-none animate-beacon-sweep"
        style={{
          background:
            'radial-gradient(circle, rgba(217,138,43,0.18) 0%, rgba(20,61,54,0.12) 45%, rgba(11,43,38,0) 72%)',
        }}
      />
      <div
        className="absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(35,107,93,0.28) 0%, rgba(11,43,38,0) 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#143D36] border border-[#D98A2B]/35 text-[#F2B863] text-xs font-semibold tracking-wide mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#F2B863] animate-pulse" />
              <span>{t.hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] font-semibold leading-[1.08] tracking-tight text-[#F7F5F0]"
            >
              {t.hero.titleStart}{' '}
              <span className="relative inline-block text-[#F2B863] italic font-medium">
                {t.hero.titleHighlight}
                <motion.svg
                  viewBox="0 0 320 14"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full h-3 overflow-visible"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.55, ease: 'easeOut' }}
                >
                  <motion.path
                    d="M2 10C90 3 210 2 318 9"
                    stroke="#D98A2B"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: 'easeOut' }}
              className="mt-6 text-base sm:text-lg text-[#C9D8D3] leading-relaxed max-w-2xl"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: 'easeOut' }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <motion.a
                href="#contact-form"
                whileHover={{ scale: 1.03, boxShadow: '0 16px 36px rgba(217,138,43,0.35)' }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 bg-[#D98A2B] hover:bg-[#e59838] text-[#0B2B26] font-bold text-base px-7 py-4 rounded-xl transition-colors cursor-pointer"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#process"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-[#143D36]/80 hover:bg-[#1A4B42] text-[#F7F5F0] border border-white/15 font-semibold text-base px-6 py-4 rounded-xl transition-colors"
              >
                <span>{t.hero.ctaSecondary}</span>
              </motion.a>
            </motion.div>

            {/* Trust KPI Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46 }}
              className="mt-11 pt-8 border-t border-white/12 grid grid-cols-3 gap-4 sm:gap-8"
            >
              {t.hero.trustItems.map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-mono-num text-2xl sm:text-3xl font-semibold text-[#F2B863]">
                    {item.value}
                  </span>
                  <span className="mt-1 text-xs sm:text-sm text-[#B7C9C3] leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Architectural Showcase Column */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Decorative brass corner accent */}
              <div className="absolute -inset-3 rounded-[28px] border border-[#D98A2B]/25 pointer-events-none" />

              {/* Main Building Photo with Parallax */}
              <div className="relative rounded-3xl overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.45)] border border-white/15 aspect-[4/5] bg-[#143D36]">
                <motion.img
                  style={{ y: imageY }}
                  src={heroBuilding}
                  alt="Huurbaken European residential acquisition"
                  className="w-full h-[112%] -top-[6%] relative object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2B26]/85 via-[#0B2B26]/15 to-transparent" />

                {/* Floating Top Pill */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-4 left-4 right-4 sm:right-auto inline-flex items-center gap-2 bg-[#0B2B26]/88 backdrop-blur-md border border-[#F2B863]/35 text-[#F7F5F0] text-xs font-semibold px-3.5 py-2 rounded-full shadow-lg"
                >
                  <ShieldCheck className="w-4 h-4 text-[#F2B863] shrink-0" />
                  <span>{t.hero.floatingTopBadge}</span>
                </motion.div>
              </div>

              {/* Floating Glassmorphic Deal Card */}
              <motion.div
                style={{ y: cardY }}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="relative sm:absolute sm:-bottom-7 sm:-left-8 sm:right-8 mt-4 sm:mt-0 bg-[#143D36]/95 backdrop-blur-xl border border-[#F2B863]/30 rounded-2xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-[#F2B863]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.hero.floatingCardTitle}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white">
                      <Building2 className="w-4 h-4 text-[#A5B8B2]" />
                      <span>{t.hero.floatingCardLocation}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] text-[#B7C9C3]">{t.hero.floatingCardMetricLabel}</div>
                    <div className="font-mono-num text-sm sm:text-base font-bold text-[#F2B863] flex items-center justify-end gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{t.hero.floatingCardMetricValue}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-[#D6E1DD]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span>{t.hero.floatingCardStatus}</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

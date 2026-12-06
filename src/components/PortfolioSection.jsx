import { motion } from 'framer-motion'
import { Home, Building, Store, Layers, CheckCircle2 } from 'lucide-react'
import portfolioCorner from '../assets/portfolio-corner.jpg'

const categoryIcons = {
  single: Home,
  multifamily: Building,
  mixed: Store,
  portfolio: Layers,
}

export default function PortfolioSection({ t }) {
  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-[#F7F5F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split Intro + Architectural Showcase Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <span className="inline-block font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-[#D98A2B] mb-3">
              {t.portfolio.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0B2B26] leading-tight">
              {t.portfolio.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#52605C] leading-relaxed">
              {t.portfolio.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_55px_rgba(11,43,38,0.16)] border border-[#E3E6E1] group aspect-[16/9]">
              <img
                src={portfolioCorner}
                alt="Huurbaken corner residential asset"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2B26]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-[#D98A2B] text-[#0B2B26]">
                  {t.portfolio.imageBadge}
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#F7F5F0] bg-[#0B2B26]/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                  {t.portfolio.imageCaption}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.portfolio.categories.map((cat, idx) => {
            const Icon = categoryIcons[cat.id] || Home
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-7 sm:p-8 border border-[#E3E6E1] hover:border-[#D98A2B]/60 shadow-[0_10px_28px_rgba(11,43,38,0.04)] hover:shadow-[0_18px_42px_rgba(11,43,38,0.09)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#0B2B26] text-[#F2B863] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-num text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F5F0] text-[#0B2B26] border border-[#E3E6E1]">
                      {cat.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#0B2B26]">
                    {cat.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#52605C] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#EFECE4] flex flex-wrap gap-2">
                  {cat.criteria.map((c, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#143D36] bg-[#F7F5F0] px-3 py-1.5 rounded-lg"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D98A2B]" />
                      <span>{c}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

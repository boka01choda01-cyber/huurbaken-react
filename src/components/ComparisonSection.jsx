import { motion } from 'framer-motion'
import { Check, X, Sparkles } from 'lucide-react'

export default function ComparisonSection({ t }) {
  return (
    <section id="why" className="py-20 sm:py-28 bg-[#F7F5F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="inline-block font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-[#D98A2B] mb-3">
            {t.comparison.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0B2B26] leading-tight">
            {t.comparison.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#52605C] leading-relaxed">
            {t.comparison.subtitle}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Traditional Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-3xl p-7 sm:p-9 border border-[#E3E6E1] shadow-[0_10px_30px_rgba(11,43,38,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h3 className="font-display text-2xl font-semibold text-[#2A3734]">
                  {t.comparison.traditionalTitle}
                </h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F2EFE8] text-[#6B736E] border border-[#E3DFD6]">
                  {t.comparison.traditionalBadge}
                </span>
              </div>

              <ul className="space-y-4">
                {t.comparison.traditionalPoints.map((point, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.07 }}
                    className="flex items-start gap-3.5 text-[#52605C]"
                  >
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Huurbaken Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            whileHover={{ y: -6 }}
            className="relative bg-[#0B2B26] text-[#F7F5F0] rounded-3xl p-7 sm:p-9 border border-[#D98A2B]/45 shadow-[0_24px_60px_rgba(11,43,38,0.22)] overflow-hidden flex flex-col justify-between"
          >
            {/* Subtle corner glow */}
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(217,138,43,0.24) 0%, rgba(11,43,38,0) 70%)',
              }}
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {t.comparison.huurbakenTitle}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1 rounded-full bg-[#D98A2B] text-[#0B2B26]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.comparison.huurbakenBadge}</span>
                </span>
              </div>

              <ul className="space-y-4">
                {t.comparison.huurbakenPoints.map((point, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + idx * 0.08 }}
                    className="flex items-start gap-3.5 text-[#E5ECE9]"
                  >
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-[#D98A2B]/20 border border-[#F2B863]/50 text-[#F2B863] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed font-medium">
                      {point}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

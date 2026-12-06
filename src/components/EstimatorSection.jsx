import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Sparkles, CheckCircle2 } from 'lucide-react'

export default function EstimatorSection({ t, onApplyEstimate }) {
  const [units, setUnits] = useState(6)
  const [annualRent, setAnnualRent] = useState(84000)
  const [region, setRegion] = useState('randstad')

  // Estimate broker fee savings assuming ~16x-18x gross rent multiplier and 2% traditional commission
  const multiplier = region === 'randstad' ? 17.5 : region === 'de_major' ? 16.5 : 15.5
  const estimatedGrossValue = annualRent * multiplier
  const lowSaving = Math.round((estimatedGrossValue * 0.015) / 500) * 500
  const highSaving = Math.round((estimatedGrossValue * 0.022) / 500) * 500

  const formatEuro = (val) =>
    new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(val)

  const handleApply = () => {
    onApplyEstimate({
      units: String(units),
      annualRent: String(annualRent),
    })
    const el = document.getElementById('contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="estimator"
      className="py-20 sm:py-24 bg-[#EAE5DA] relative border-y border-[#D7D2C6] bg-arch-grid-light"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-[#D98A2B] mb-3">
            {t.estimator.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2B26] leading-tight">
            {t.estimator.title}
          </h2>
          <p className="mt-3 text-base text-[#52605C] leading-relaxed">
            {t.estimator.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_24px_60px_rgba(11,43,38,0.09)] border border-[#E3E6E1] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Controls */}
          <div className="lg:col-span-7 space-y-7">
            {/* Units Slider */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label
                  htmlFor="est-units"
                  className="text-sm font-semibold text-[#0B2B26]"
                >
                  {t.estimator.unitsLabel}
                </label>
                <span className="font-mono-num text-lg font-bold text-[#0B2B26] bg-[#F7F5F0] px-3 py-1 rounded-lg border border-[#E3E6E1]">
                  {units === 40 ? '40+' : units}
                </span>
              </div>
              <input
                id="est-units"
                type="range"
                min="1"
                max="40"
                value={units}
                onChange={(e) => setUnits(Number(e.target.value))}
                className="w-full hb-slider"
              />
            </div>

            {/* Annual Rent Slider */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label
                  htmlFor="est-rent"
                  className="text-sm font-semibold text-[#0B2B26]"
                >
                  {t.estimator.rentLabel}
                </label>
                <span className="font-mono-num text-lg font-bold text-[#0B2B26] bg-[#F7F5F0] px-3 py-1 rounded-lg border border-[#E3E6E1]">
                  {formatEuro(annualRent)}
                </span>
              </div>
              <input
                id="est-rent"
                type="range"
                min="12000"
                max="500000"
                step="4000"
                value={annualRent}
                onChange={(e) => setAnnualRent(Number(e.target.value))}
                className="w-full hb-slider"
              />
            </div>

            {/* Region Selector */}
            <div>
              <div className="text-sm font-semibold text-[#0B2B26] mb-3">
                {t.estimator.regionLabel}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {t.estimator.regions.map((reg) => {
                  const active = region === reg.id
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setRegion(reg.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#0B2B26] text-[#F2B863] border-[#0B2B26] shadow-md'
                          : 'bg-[#F7F5F0] text-[#52605C] border-[#E3E6E1] hover:border-[#0B2B26]/40'
                      }`}
                    >
                      {reg.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-5 bg-[#0B2B26] text-[#F7F5F0] rounded-2xl p-6 sm:p-7 border border-[#D98A2B]/35">
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B7C9C3]">
                {t.estimator.resultTitle}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <CheckCircle2 className="w-3 h-3" />
                <span>{t.estimator.matchBadge}</span>
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#143D36] border border-white/10">
                <div className="text-xs text-[#A5B8B2]">{t.estimator.metrics.feeSavings}</div>
                <div className="font-mono-num text-xl sm:text-2xl font-bold text-[#F2B863] mt-1">
                  {formatEuro(lowSaving)} – {formatEuro(highSaving)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#143D36]/80 border border-white/10">
                  <div className="text-[11px] text-[#A5B8B2]">{t.estimator.metrics.offerSpeed}</div>
                  <div className="text-sm font-bold text-white mt-1">
                    {t.estimator.metrics.offerSpeedVal}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#143D36]/80 border border-white/10">
                  <div className="text-[11px] text-[#A5B8B2]">
                    {t.estimator.metrics.closingWindow}
                  </div>
                  <div className="text-sm font-bold text-white mt-1">
                    {t.estimator.metrics.closingWindowVal}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-[11px] text-[#9FB3AD] leading-relaxed">
              {t.estimator.disclaimer}
            </p>

            <motion.button
              type="button"
              onClick={handleApply}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#D98A2B] hover:bg-[#e59838] text-[#0B2B26] font-bold text-sm py-3.5 px-5 rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.estimator.applyBtn}</span>
              <ArrowDownRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

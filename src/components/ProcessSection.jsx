import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, PhoneCall, FileCheck2, Landmark } from 'lucide-react'

const stepIcons = [FileText, PhoneCall, FileCheck2, Landmark]

export default function ProcessSection({ t }) {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section
      id="process"
      className="py-20 sm:py-28 bg-[#0B2B26] text-[#F7F5F0] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-arch-grid pointer-events-none opacity-65" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <span className="inline-block font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-[#F2B863] mb-3">
            {t.process.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight">
            {t.process.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#B7C9C3] leading-relaxed">
            {t.process.subtitle}
          </p>
        </motion.div>

        {/* Interactive 4-Step Cards */}
        <div className="mt-14 relative">
          {/* Connecting Beam Line (desktop) */}
          <div className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-[2px] bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#D98A2B] to-[#F2B863]"
              initial={{ width: '0%' }}
              animate={{ width: `${(activeStep / 3) * 100}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 26 }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {t.process.steps.map((step, idx) => {
              const Icon = stepIcons[idx]
              const isActive = activeStep === idx
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`relative rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-[#143D36] border-[#F2B863]/70 shadow-[0_20px_45px_rgba(0,0,0,0.35)] -translate-y-1.5'
                      : 'bg-[#10342E]/75 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-[#D98A2B] text-[#0B2B26]'
                            : 'bg-[#0B2B26] text-[#F2B863] border border-white/15'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono-num text-xs font-semibold px-2.5 py-1 rounded-full bg-white/8 text-[#F2B863]">
                        {step.duration}
                      </span>
                    </div>

                    <div className="font-mono-num text-xs tracking-widest text-[#8DA8A0] mb-1.5">
                      STEP {step.number}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#C3D3CD] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-[#F2B863]">
                    {step.highlight}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

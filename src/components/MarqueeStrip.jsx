import { motion } from 'framer-motion'

export default function MarqueeStrip({ items }) {
  const repeated = [...items, ...items]

  return (
    <div className="relative bg-[#EAE5DA] border-y border-[#D7D2C6] py-3.5 overflow-hidden select-none">
      <motion.div
        className="flex items-center gap-8 whitespace-nowrap w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
      >
        {repeated.map((text, idx) => (
          <div key={idx} className="inline-flex items-center gap-8">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#0B2B26]">
              {text}
            </span>
            <span className="w-2 h-2 rotate-45 bg-[#D98A2B] inline-block shrink-0" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

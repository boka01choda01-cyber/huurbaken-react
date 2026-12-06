import { motion } from 'framer-motion'

/**
 * Custom animated SVG logo mark & wordmark for Huurbaken.
 * Supports 'light' (for dark headers/footers) and 'dark' (for light surfaces).
 */
export default function HuurbakenLogo({
  variant = 'light',
  tagline = 'Directe Vastgoed Aankoop',
  showWordmark = true,
  className = '',
}) {
  const isLight = variant === 'light'
  const textColor = isLight ? 'text-[#F7F5F0]' : 'text-[#0B2B26]'
  const subColor = isLight ? 'text-[#A5B8B2]' : 'text-[#52605C]'

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          className="w-full h-full drop-shadow-md"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="14"
            fill={isLight ? '#143D36' : '#0B2B26'}
          />
          <rect
            x="4.5"
            y="4.5"
            width="55"
            height="55"
            rx="11.5"
            stroke={isLight ? '#286459' : '#1E5248'}
            strokeWidth="1.2"
          />
          {/* Animated beacon rays */}
          <motion.path
            d="M22 14L17 10M42 14L47 10M32 9V6"
            stroke="#F2B863"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Open gable eaves */}
          <path
            d="M14 31L26 20M50 31L38 20"
            stroke="#F7F5F0"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Architectural H pillars & crossbar */}
          <path
            d="M19 27V48M45 27V48M19 37.5H45"
            stroke="#F7F5F0"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Foundation threshold */}
          <path
            d="M14 48H50"
            stroke="#D98A2B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Glowing Beacon Diamond */}
          <motion.g
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '32px 19.5px' }}
          >
            <path d="M32 12L37.5 19.5L32 27L26.5 19.5L32 12Z" fill="#D98A2B" />
            <path d="M32 15.5L34.8 19.5L32 23.5L29.2 19.5L32 15.5Z" fill="#FCE0A6" />
          </motion.g>
        </svg>
      </motion.div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-xl sm:text-[22px] font-bold tracking-tight ${textColor}`}
          >
            Huurbaken
          </span>
          <span
            className={`text-[9.5px] font-semibold uppercase tracking-[0.2em] mt-1 ${subColor}`}
          >
            {tagline}
          </span>
        </div>
      )}
    </div>
  )
}

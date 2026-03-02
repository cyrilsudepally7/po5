'use client'

import { motion, useReducedMotion } from 'framer-motion'

interface ProgressBarProps {
  completed: number
  total: number
  className?: string
}

export function ProgressBar({ completed, total, className }: ProgressBarProps) {
  const shouldReduceMotion = useReducedMotion()
  const pct = Math.round((completed / total) * 100)

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-[#9AA4B2] font-display">Progress</span>
        <span className="text-sm font-semibold text-[#FFB347] font-display">
          {completed}/{total} steps
        </span>
      </div>
      <div className="relative h-2.5 rounded-full bg-[#1B2430] overflow-hidden">
        {/* Glow layer */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #FF6A00, #FF7A18, #FFB347)',
            boxShadow: '0 0 12px rgba(255,122,24,0.6)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }
          }
        />
        {/* Shimmer */}
        {!shouldReduceMotion && pct > 0 && (
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full overflow-hidden"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="absolute inset-0 animate-shimmer"
              style={{
                background:
                  'linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.2) 50%, transparent 75%)',
                backgroundSize: '200% 100%',
              }}
            />
          </motion.div>
        )}
      </div>
      <p className="mt-1.5 text-xs text-[#5A6478]">{pct}% complete</p>
    </div>
  )
}

'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { Badge } from './Badge'
import { ArrowRight, Clock } from 'lucide-react'
import type { Step } from '@/lib/steps'
import { cn } from '@/lib/utils'

interface StepCardProps {
  step: Step
  index: number
}

export function StepCard({ step, index }: StepCardProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/dashboard/step/${step.slug}`} className="block group">
        <motion.div
          className={cn(
            'relative rounded-xl2 border overflow-hidden shine-effect',
            'bg-[#0B0F14] border-[#1B2430]',
            step.status === 'complete' && 'border-emerald-500/20',
            step.status === 'in_progress' && 'border-orange-500/30 glow-border'
          )}
          whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.012 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
        >
          {/* Top accent for in-progress */}
          {step.status === 'in_progress' && (
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: 'linear-gradient(90deg, #FF6A00, #FFB347, transparent)' }}
            />
          )}
          {step.status === 'complete' && (
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-emerald-500/40" />
          )}

          <div className="p-5">
            <div className="flex items-start gap-4">
              {/* Step number / icon */}
              <div
                className={cn(
                  'flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg',
                  'bg-[#07080A] border border-[#1B2430]',
                  step.status === 'complete' && 'bg-emerald-500/10 border-emerald-500/30',
                  step.status === 'in_progress' && 'border-orange-500/30'
                )}
              >
                {step.status === 'complete' ? (
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4 9L7.5 12.5L14 6" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <span>{step.icon}</span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs font-mono text-[#5A6478]">Step {step.number}</span>
                  <Badge status={step.status} />
                </div>
                <h3 className="font-display font-semibold text-[#EDEFF2] text-base leading-snug mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#9AA4B2] leading-relaxed line-clamp-2">{step.description}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#1B2430]">
              <div className="flex items-center gap-1.5 text-xs text-[#5A6478]">
                <Clock size={12} />
                <span>{step.estimatedTime}</span>
              </div>
              <motion.span
                className={cn(
                  'inline-flex items-center gap-1.5 text-sm font-medium font-display',
                  step.status === 'not_started' ? 'text-[#9AA4B2]' : 'text-[#FFB347]'
                )}
                animate={
                  shouldReduceMotion
                    ? {}
                    : { x: [0, 3, 0] }
                }
                transition={
                  step.status === 'in_progress'
                    ? { repeat: Infinity, duration: 1.5, delay: index * 0.2 }
                    : {}
                }
              >
                {step.status === 'complete' ? 'Review' : step.status === 'in_progress' ? 'Continue' : 'Start'}
                <ArrowRight size={14} />
              </motion.span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

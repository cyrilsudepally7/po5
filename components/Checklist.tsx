'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ChecklistItem {
  id: string
  label: string
  description?: string
}

interface ChecklistProps {
  items: ChecklistItem[]
  title?: string
}

export function Checklist({ items, title }: ChecklistProps) {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const shouldReduceMotion = useReducedMotion()

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const allDone = checked.size === items.length

  return (
    <div className="rounded-xl2 border border-[#1B2430] bg-[#0B0F14] overflow-hidden">
      {title && (
        <div className="px-5 py-3.5 border-b border-[#1B2430] flex items-center justify-between">
          <h4 className="font-display font-semibold text-sm text-[#EDEFF2]">{title}</h4>
          <span className="text-xs font-mono text-[#5A6478]">
            {checked.size}/{items.length}
          </span>
        </div>
      )}
      <div className="divide-y divide-[#1B2430]">
        {items.map((item, i) => {
          const isChecked = checked.has(item.id)
          return (
            <motion.button
              key={item.id}
              onClick={() => toggle(item.id)}
              initial={shouldReduceMotion ? {} : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className={cn(
                'w-full flex items-start gap-3 px-5 py-3.5 text-left transition-colors duration-200',
                isChecked ? 'bg-emerald-500/5' : 'hover:bg-white/3'
              )}
            >
              {/* Checkbox */}
              <div
                className={cn(
                  'mt-0.5 flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200',
                  isChecked
                    ? 'bg-emerald-500 border-emerald-500'
                    : 'border-[#2a3545] hover:border-orange-500/60'
                )}
              >
                <AnimatePresence>
                  {isChecked && (
                    <motion.svg
                      width="10"
                      height="8"
                      viewBox="0 0 10 8"
                      fill="none"
                      initial={shouldReduceMotion ? {} : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ pathLength: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <motion.path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.25 }}
                      />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </div>
              <div>
                <p
                  className={cn(
                    'text-sm font-display font-medium transition-colors duration-200',
                    isChecked ? 'text-[#5A6478] line-through' : 'text-[#EDEFF2]'
                  )}
                >
                  {item.label}
                </p>
                {item.description && (
                  <p className="text-xs text-[#5A6478] mt-0.5">{item.description}</p>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="px-5 py-3 bg-emerald-500/10 border-t border-emerald-500/20"
          >
            <p className="text-sm text-emerald-400 font-display font-medium text-center">
              🎉 All done! Ready for the next step.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

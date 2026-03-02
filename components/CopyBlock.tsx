'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CopyBlockProps {
  code: string
  language?: string
  label?: string
  className?: string
}

export function CopyBlock({ code, language = 'bash', label, className }: CopyBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={cn(
        'rounded-xl2 border border-[#1B2430] overflow-hidden',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#07080A] border-b border-[#1B2430]">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57] opacity-70" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E] opacity-70" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28C840] opacity-70" />
          </div>
          {label && <span className="text-xs font-mono text-[#5A6478]">{label}</span>}
          {!label && <span className="text-xs font-mono text-[#5A6478]">{language}</span>}
        </div>
        <motion.button
          onClick={handleCopy}
          whileTap={{ scale: 0.93 }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className={cn(
            'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-display font-medium transition-all duration-200',
            copied
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
              : 'bg-white/5 text-[#9AA4B2] border border-[#1B2430] hover:text-[#EDEFF2] hover:bg-white/8 hover:border-orange-500/30'
          )}
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.div
                key="check"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5"
              >
                <Check size={11} />
                Copied!
              </motion.div>
            ) : (
              <motion.div
                key="copy"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5"
              >
                <Copy size={11} />
                Copy
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Code */}
      <div className="bg-[#07080A] p-4 overflow-x-auto">
        <pre className="text-sm font-mono text-[#EDEFF2] leading-relaxed whitespace-pre-wrap break-words">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}

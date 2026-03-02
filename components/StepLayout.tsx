'use client'

import { useReducedMotion, motion } from 'framer-motion'
import { ExternalLink, CheckCircle2 } from 'lucide-react'
import type { HelpfulLink } from '@/lib/stepContent'

interface StepLayoutProps {
  videoUrl?: string
  bullets: string[]
  helpfulLinks?: HelpfulLink[]
  children: React.ReactNode
}

const ease = [0.22, 1, 0.36, 1]

function VideoSkeleton() {
  return (
    <div className="w-full aspect-video rounded-2xl overflow-hidden relative" style={{ background: '#07080A' }}>
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,122,24,0.07) 50%, transparent 100%)',
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPosition: ['-200% 0', '200% 0'] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
        <div className="w-12 h-12 rounded-2xl" style={{ background: 'rgba(255,122,24,0.1)' }} />
        <div className="flex flex-col gap-2 items-center w-full">
          <div className="h-2 rounded-full w-1/2" style={{ background: 'rgba(255,255,255,0.05)' }} />
          <div className="h-2 rounded-full w-1/3" style={{ background: 'rgba(255,255,255,0.03)' }} />
        </div>
      </div>
    </div>
  )
}

function VideoPanel({ videoUrl, bullets, helpfulLinks }: Omit<StepLayoutProps, 'children'>) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease, delay: 0.05 }}
      className="flex flex-col gap-5"
    >
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#FF7A18' }} />
          <p
            className="text-[10px] uppercase tracking-[0.14em] font-semibold"
            style={{ color: '#FF7A18', fontFamily: "'DM Sans',system-ui" }}
          >
            Watch First
          </p>
        </div>
        <p className="text-sm font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
          Do this before you start.
        </p>
      </div>

      {/* Video embed */}
      <div
        className="w-full aspect-video rounded-2xl overflow-hidden border"
        style={{ borderColor: '#1B2430', background: '#07080A' }}
      >
        {videoUrl ? (
          <iframe
            src={videoUrl}
            title="Step walkthrough"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
            style={{ border: 'none', display: 'block' }}
          />
        ) : (
          <VideoSkeleton />
        )}
      </div>

      {/* Bullets */}
      <div
        className="rounded-2xl border p-5 flex flex-col gap-3"
        style={{
          background: 'rgba(14,18,24,0.7)',
          borderColor: '#1B2430',
        }}
      >
        <p
          className="text-[10px] uppercase tracking-[0.12em] font-semibold"
          style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}
        >
          In this step
        </p>
        <div className="flex flex-col gap-2.5">
          {bullets.map((bullet, i) => (
            <motion.div
              key={i}
              initial={reduce ? {} : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.35, ease }}
              className="flex items-start gap-2.5"
            >
              <CheckCircle2 size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#FF7A18' }} />
              <span
                className="text-sm leading-relaxed"
                style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}
              >
                {bullet}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Helpful links */}
      {helpfulLinks && helpfulLinks.length > 0 && (
        <div className="flex flex-col gap-2">
          <p
            className="text-[10px] uppercase tracking-[0.12em] font-semibold"
            style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}
          >
            Helpful Links
          </p>
          <div className="flex flex-col gap-1.5">
            {helpfulLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={reduce ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.06, duration: 0.3 }}
                whileHover={{ x: 3 }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200"
                style={{
                  background: 'rgba(255,122,24,0.05)',
                  border: '1px solid rgba(255,122,24,0.12)',
                  color: '#FFB347',
                  fontFamily: "'DM Sans',system-ui",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255,122,24,0.1)'
                  e.currentTarget.style.borderColor = 'rgba(255,122,24,0.25)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,122,24,0.05)'
                  e.currentTarget.style.borderColor = 'rgba(255,122,24,0.12)'
                }}
              >
                <ExternalLink size={11} style={{ color: '#FF7A18', flexShrink: 0 }} />
                {link.label}
              </motion.a>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

export function StepLayout({ videoUrl, bullets, helpfulLinks, children }: StepLayoutProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="w-full"
    >
      {/* True 50/50 split on desktop, stacked on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-56px)]">

        {/* LEFT — video panel, sticky so it stays in view while right side scrolls */}
        <div
          className="lg:sticky lg:top-14 lg:h-[calc(100vh-56px)] lg:overflow-y-auto px-8 py-10 border-b lg:border-b-0 lg:border-r"
          style={{ borderColor: '#1B2430' }}
        >
          <VideoPanel videoUrl={videoUrl} bullets={bullets} helpfulLinks={helpfulLinks} />
        </div>

        {/* RIGHT — step action content */}
        <motion.div
          className="px-8 py-10"
          initial={reduce ? {} : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease, delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </motion.div>
  )
}

'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { steps } from '@/lib/steps'
import { getCompletedSlugs } from '@/lib/stepProgress'
import { ProgressBar } from '@/components/ProgressBar'
import { StepCard } from '@/components/StepCard'
import { ArrowRight, Globe, Zap, BookOpen, CheckSquare } from 'lucide-react'

const mockOutputs = {
  claudePrompt: 'https://claude.ai/chat/....',
  vercelUrl: 'https://orgutd.vercel.app',
  domain: 'orgutd.com',
  liveUrl: '',
}

const quickLinks = [
  { label: 'Fixes & Troubleshooting', href: '/dashboard/fixes', icon: Zap, desc: 'Common issues, solved.' },
  { label: 'Prompt Library', href: '#', icon: BookOpen, desc: 'Pre-written Claude prompts.' },
  { label: 'Deploy Checklist', href: '/dashboard/step/deploy', icon: CheckSquare, desc: 'Launch readiness checklist.' },
]

export default function DashboardPage() {
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([])

  useEffect(() => {
    const load = () => setCompletedSlugs(getCompletedSlugs())
    load()
    window.addEventListener('focus', load)
    window.addEventListener('storage', load)
    return () => { window.removeEventListener('focus', load); window.removeEventListener('storage', load) }
  }, [])

  const completed = completedSlugs.length
  const firstIncomplete = steps.find(s => !completedSlugs.includes(s.slug))

  return (
    <div className="px-8 py-8 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-xs font-mono text-[#FF7A18] mb-2 tracking-widest uppercase">Your dashboard</p>
        <h1 className="font-display font-bold text-3xl text-[#EDEFF2] leading-tight mb-1">
          Build Your{' '}
          <span className="text-gradient">Org Site</span>
        </h1>
      </motion.div>

      {/* Progress + Continue CTA */}
      <motion.div
        className="relative rounded-xl3 border border-[#1B2430] bg-[#0B0F14] p-6 mb-6 overflow-hidden"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
      >
        {/* Background blobs */}
        <div
          className="orange-blob absolute -top-16 -right-16 w-64 h-64 opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(255,106,0,0.12) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1 w-full">
            <ProgressBar completed={completed} total={steps.length} />
          </div>

          {firstIncomplete && (
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 360, damping: 26 }}>
              <Link
                href={`/dashboard/step/${firstIncomplete.slug}`}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl font-display font-semibold text-sm text-white whitespace-nowrap"
                style={{
                  background: 'linear-gradient(135deg, #FF6A00, #FF7A18, #FFB347)',
                  boxShadow: '0 0 24px rgba(255,106,0,0.35)',
                }}
              >
                Continue Step {firstIncomplete.number}
                <ArrowRight size={15} />
              </Link>
            </motion.div>
          )}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Steps list */}
        <div className="lg:col-span-2">
          <motion.h2
            className="font-display font-semibold text-sm text-[#9AA4B2] mb-3 uppercase tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            All Steps
          </motion.h2>
          <div className="flex flex-col gap-3">
            {steps.map((step, i) => (
              <StepCard key={step.slug} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="flex flex-col gap-4">
          {/* Outputs */}
          <motion.div
            className="rounded-xl2 border border-[#1B2430] bg-[#0B0F14] overflow-hidden"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-4 py-3 border-b border-[#1B2430] flex items-center gap-2">
              <Globe size={13} className="text-orange-400" />
              <h3 className="font-display font-semibold text-sm text-[#EDEFF2]">Your Outputs</h3>
            </div>
            <div className="p-4 flex flex-col gap-3">
              {[
                { label: 'Claude Prompt', value: mockOutputs.claudePrompt, href: true },
                { label: 'Vercel URL', value: mockOutputs.vercelUrl, href: true },
                { label: 'Domain', value: mockOutputs.domain, href: false },
                { label: 'Live URL', value: mockOutputs.liveUrl || '—', href: false },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-mono text-[#5A6478] mb-1">{item.label}</p>
                  <p
                    className={`text-xs font-mono truncate ${
                      item.href && item.value !== '—'
                        ? 'text-[#FF7A18] hover:text-[#FFB347] cursor-pointer'
                        : 'text-[#9AA4B2]'
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            className="rounded-xl2 border border-[#1B2430] bg-[#0B0F14] overflow-hidden"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.32, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-4 py-3 border-b border-[#1B2430]">
              <h3 className="font-display font-semibold text-sm text-[#EDEFF2]">Quick Links</h3>
            </div>
            <div className="p-2">
              {quickLinks.map(({ label, href, icon: Icon, desc }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-orange-500/15 transition-colors">
                    <Icon size={13} className="text-orange-400" />
                  </div>
                  <div>
                    <p className="text-xs font-display font-medium text-[#EDEFF2]">{label}</p>
                    <p className="text-[11px] text-[#5A6478]">{desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

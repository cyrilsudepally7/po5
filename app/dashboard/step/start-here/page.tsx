'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Monitor, Clock, ExternalLink } from 'lucide-react'
import { StepLayout } from '@/components/StepLayout'
import { stepContent } from '@/lib/stepContent'
import { markStepComplete } from '@/lib/stepProgress'

const ease = [0.22, 1, 0.36, 1]

const videoTabs = [
  {
    id: 'vscode',
    label: 'VS Code',
    mac: { url: 'https://www.youtube.com/embed/LN9T-bWmaf8', title: 'Install VS Code on Mac' },
    windows: { url: 'https://www.youtube.com/embed/bN6DE-4uFNo', title: 'Install VS Code on Windows' },
  },
  {
    id: 'node',
    label: 'Node',
    mac: { url: 'https://www.youtube.com/embed/Ue6g4udgbdI', title: 'Install Node on Mac' },
    windows: { url: 'https://www.youtube.com/embed/kC56yUZCKu4', title: 'Install Node on Windows' },
  },
  {
    id: 'git',
    label: 'Git',
    mac: { url: 'https://www.youtube.com/embed/U6D_dPlsSmY', title: 'Install Git on Mac' },
    windows: { url: 'https://www.youtube.com/embed/WWi5QCpoqw4', title: 'Install Git on Windows' },
  },
]

const downloadLinks = [
  {
    label: 'Download VS Code',
    sub: 'Free code editor',
    href: 'https://code.visualstudio.com/download',
    icon: '🖥️',
    color: 'rgba(0,122,255,0.12)',
    border: 'rgba(0,122,255,0.2)',
  },
  {
    label: 'Download Node',
    sub: 'Choose LTS version',
    href: 'https://nodejs.org/en/download',
    icon: '⬡',
    color: 'rgba(104,211,145,0.1)',
    border: 'rgba(104,211,145,0.2)',
  },
  {
    label: 'Download Git',
    sub: 'Optional but recommended',
    href: 'https://git-scm.com/downloads',
    icon: '⎇',
    color: 'rgba(255,106,0,0.08)',
    border: 'rgba(255,106,0,0.2)',
  },
]

const checkItems = [
  { id: 'time', label: 'I have 60–90 minutes' },
  { id: 'device', label: 'I have access to a computer (not phone/tablet)' },
  { id: 'tools', label: 'I have installed VS Code + Node + Git' },
]

function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`rounded-xl overflow-hidden relative ${className}`} style={{ background: '#0E1218' }}>
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,122,24,0.06) 50%, transparent 100%)',
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPosition: ['-200% 0', '200% 0'] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

function TransitionScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 px-6"
      style={{ background: '#07080A' }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease }}
    >
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(255,106,0,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative z-10 flex flex-col items-center gap-6 w-full max-w-md">
        <div className="relative flex items-center justify-center">
          <motion.div
            className="absolute w-16 h-16 rounded-full border-2 border-transparent"
            style={{ borderTopColor: '#FF7A18', borderRightColor: 'rgba(255,122,24,0.3)' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
          <div className="w-8 h-8 rounded-lg flex items-center justify-center relative z-10" style={{ background: 'linear-gradient(135deg, #FF6A00, #FFB347)' }}>
            <span className="text-white font-bold text-sm" style={{ fontFamily: "'Syne',system-ui" }}>P</span>
          </div>
        </div>
        <div className="text-center">
          <motion.p
            className="font-semibold text-lg mb-1"
            style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            Creating your workspace…
          </motion.p>
          <p className="text-sm" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            Setting up Step 1 of 7
          </p>
        </div>
        <div className="w-full flex flex-col gap-3">
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-36 w-full" />
          <div className="flex gap-3">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 flex-1" />
          </div>
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </motion.div>
  )
}

export default function StartHerePage() {
  const router = useRouter()
  const reduce = useReducedMotion()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('vscode')
  const [activePlatform, setActivePlatform] = useState<'mac' | 'windows'>('mac')
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const allChecked = checkItems.every((i) => checked[i.id])

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), reduce ? 0 : 650)
    return () => clearTimeout(t)
  }, [reduce])

  const currentTab = videoTabs.find((t) => t.id === activeTab)!
  const currentVideo = activePlatform === 'mac' ? currentTab.mac : currentTab.windows
  const content = stepContent['start-here']

  return (
    <>
      <AnimatePresence>{loading && <TransitionScreen />}</AnimatePresence>

      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={reduce ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease }}
          >
            <StepLayout
              videoUrl={content.videoUrl}
              bullets={content.bullets}
              helpfulLinks={content.helpfulLinks}
            >
              <div className="flex flex-col gap-7 pb-10">

                {/* ── Header ── */}
                <motion.div
                  initial={reduce ? {} : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease, delay: 0.05 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-mono" style={{ color: '#5A6478' }}>Step 1 of 7</span>
                    <span style={{ color: '#1B2430' }}>·</span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
                      style={{ background: 'rgba(255,122,24,0.15)', color: '#FF9A3C', borderColor: 'rgba(255,122,24,0.25)', fontFamily: "'DM Sans',system-ui" }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                      In Progress
                    </span>
                  </div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border border-orange-500/25"
                      style={{ background: 'rgba(255,106,0,0.08)' }}>
                      🚀
                    </div>
                    <div>
                      <h1 className="font-bold text-2xl leading-tight" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
                        Start Here
                      </h1>
                      <p className="text-sm mt-1 leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                        In this step, you&apos;ll install what you need and confirm you&apos;re ready.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 px-4 py-3 rounded-xl border" style={{ borderColor: '#1B2430', background: '#0B0F14' }}>
                    <div className="flex items-center gap-2 text-xs" style={{ color: '#9AA4B2' }}>
                      <Clock size={13} style={{ color: '#FF7A18' }} />
                      <span>10–15 min</span>
                    </div>
                  </div>
                </motion.div>

                {/* ── Install videos (tool-specific) ── */}
                <motion.div
                  initial={reduce ? {} : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease, delay: 0.1 }}
                  className="rounded-[18px] border overflow-hidden"
                  style={{ background: 'rgba(14,18,24,0.9)', borderColor: '#1B2430', boxShadow: '0 8px 40px rgba(0,0,0,0.5)' }}
                >
                  {/* Tab bar */}
                  <div className="flex items-center gap-0 border-b px-4 pt-3" style={{ borderColor: '#1B2430' }}>
                    <div className="flex gap-1 flex-1">
                      {videoTabs.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className="relative px-3 pb-3 text-xs font-medium transition-colors duration-200"
                          style={{ fontFamily: "'DM Sans',system-ui", color: activeTab === tab.id ? '#EDEFF2' : '#5A6478' }}
                        >
                          {tab.label}
                          {activeTab === tab.id && (
                            <motion.div
                              layoutId="tab-underline"
                              className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                              style={{ background: 'linear-gradient(90deg, #FF6A00, #FFB347)' }}
                              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="flex rounded-xl p-0.5 mb-3" style={{ background: '#07080A', border: '1px solid #1B2430' }}>
                      {(['mac', 'windows'] as const).map((p) => (
                        <button
                          key={p}
                          onClick={() => setActivePlatform(p)}
                          className="px-3 py-1 rounded-[10px] text-xs font-medium transition-colors duration-200 capitalize"
                          style={{
                            fontFamily: "'DM Sans',system-ui",
                            color: activePlatform === p ? '#EDEFF2' : '#5A6478',
                            background: activePlatform === p ? 'rgba(255,122,24,0.15)' : 'transparent',
                          }}
                        >
                          {p === 'mac' ? '🍎 Mac' : '🪟 Windows'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeTab}-${activePlatform}`}
                      initial={reduce ? {} : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.3, ease }}
                      className="relative w-full"
                      style={{ aspectRatio: '16/9' }}
                    >
                      <iframe
                        src={currentVideo.url}
                        title={currentVideo.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                        style={{ border: 'none' }}
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="px-4 py-2.5 border-t flex items-center gap-2" style={{ borderColor: '#1B2430' }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#FF7A18' }} />
                    <p className="text-xs" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>{currentVideo.title}</p>
                  </div>
                </motion.div>

                {/* ── Download buttons ── */}
                <motion.div
                  initial={reduce ? {} : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.15 }}
                  className="flex flex-col gap-3"
                >
                  <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>Download Tools</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {downloadLinks.map((link) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -3, boxShadow: `0 8px 32px ${link.color}, 0 0 0 1px ${link.border}` }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border transition-colors duration-200"
                        style={{ background: link.color, borderColor: link.border, boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}
                      >
                        <span className="text-xl flex-shrink-0">{link.icon}</span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate" style={{ color: '#EDEFF2', fontFamily: "'DM Sans',system-ui" }}>{link.label}</p>
                          <p className="text-[10px] truncate" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>{link.sub}</p>
                        </div>
                        <ExternalLink size={11} className="ml-auto flex-shrink-0" style={{ color: '#5A6478' }} />
                      </motion.a>
                    ))}
                  </div>
                </motion.div>

                {/* ── Checklist ── */}
                <motion.div
                  initial={reduce ? {} : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.2 }}
                  className="rounded-[18px] border p-5 flex flex-col gap-4"
                  style={{ background: 'rgba(14,18,24,0.9)', borderColor: '#1B2430', boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
                >
                  <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                    Before you continue
                  </p>
                  <div className="flex flex-col gap-2">
                    {checkItems.map((item, i) => {
                      const isChecked = !!checked[item.id]
                      return (
                        <motion.button
                          key={item.id}
                          onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                          initial={reduce ? {} : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.28 + i * 0.07, duration: 0.35, ease }}
                          whileHover={{ x: 2 }}
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors duration-200"
                          style={{
                            background: isChecked ? 'rgba(52,211,153,0.06)' : 'rgba(255,255,255,0.02)',
                            border: `1px solid ${isChecked ? 'rgba(52,211,153,0.2)' : '#1B2430'}`,
                          }}
                        >
                          <div
                            className="flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200"
                            style={{ background: isChecked ? '#34D399' : 'transparent', borderColor: isChecked ? '#34D399' : '#2a3545' }}
                          >
                            <AnimatePresence>
                              {isChecked && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 0, opacity: 0 }}
                                  transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                                >
                                  <Check size={11} color="white" strokeWidth={3} />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                          <p
                            className="text-sm transition-colors duration-200"
                            style={{
                              color: isChecked ? '#9AA4B2' : '#EDEFF2',
                              textDecoration: isChecked ? 'line-through' : 'none',
                              fontFamily: "'DM Sans',system-ui",
                            }}
                          >
                            {item.label}
                          </p>
                        </motion.button>
                      )
                    })}
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col gap-2 pt-1">
                    <motion.button
                      onClick={() => { if (allChecked) { markStepComplete('start-here'); router.push('/dashboard/step/org-form') } }}
                      whileHover={allChecked && !reduce ? { scale: 1.02 } : {}}
                      whileTap={allChecked && !reduce ? { scale: 0.97 } : {}}
                      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                      className="relative w-full overflow-hidden py-3.5 rounded-xl flex items-center justify-center gap-2.5 text-sm font-semibold transition-all duration-300"
                      style={{
                        fontFamily: "'Syne',system-ui",
                        background: allChecked ? 'linear-gradient(135deg, #FF6A00 0%, #FF7A18 50%, #FFB347 100%)' : '#0E1218',
                        color: allChecked ? '#fff' : '#3A4455',
                        border: allChecked ? 'none' : '1px solid #1B2430',
                        boxShadow: allChecked ? '0 0 28px rgba(255,106,0,0.35)' : 'none',
                        cursor: allChecked ? 'pointer' : 'not-allowed',
                      }}
                    >
                      {allChecked && (
                        <motion.span
                          className="pointer-events-none absolute inset-0"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '160%' }}
                          transition={{ duration: 0.55, ease }}
                          style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)', width: '60%' }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        {allChecked ? (
                          <>Continue → Fill Out Org Form <ArrowRight size={15} strokeWidth={2.2} /></>
                        ) : (
                          <><Monitor size={14} />Check all boxes to continue</>
                        )}
                      </span>
                    </motion.button>

                    <motion.button
                      onClick={() => router.push('/dashboard')}
                      whileHover={{ color: '#9AA4B2' }}
                      className="text-xs text-center py-2 transition-colors duration-200"
                      style={{ color: '#3A4455', fontFamily: "'DM Sans',system-ui" }}
                    >
                      I&apos;ll do this later → Back to Dashboard
                    </motion.button>
                  </div>
                </motion.div>

              </div>
            </StepLayout>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Copy, Check, RefreshCw, ArrowRight, ChevronDown, ChevronUp,
  AlertTriangle, Sparkles, ClipboardPaste, ImageIcon, Star
} from 'lucide-react'
import { StepLayout } from '@/components/StepLayout'
import { stepContent } from '@/lib/stepContent'
import { getOrgFormData } from '@/lib/storage'
import { buildClaudePrompt, buildImageAttachmentList } from '@/lib/buildClaudePrompt'
import type { OrgFormData } from '@/lib/orgFormTypes'

const ease = [0.22, 1, 0.36, 1]

// ─── Copy Block ───────────────────────────────────────────────────

function PromptCopyBlock({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const preview = prompt.slice(0, 600)
  const hasMore = prompt.length > 600

  return (
    <div className="rounded-2xl border overflow-hidden" style={{ borderColor: '#1B2430' }}>
      {/* Header bar */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ background: '#07080A', borderColor: '#1B2430' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full opacity-70" style={{ background: '#FF5F57' }} />
            <div className="w-2.5 h-2.5 rounded-full opacity-70" style={{ background: '#FEBC2E' }} />
            <div className="w-2.5 h-2.5 rounded-full opacity-70" style={{ background: '#28C840' }} />
          </div>
          <span className="text-xs font-mono" style={{ color: '#5A6478' }}>
            claude-prompt.txt — {prompt.length.toLocaleString()} chars
          </span>
        </div>
        <motion.button
          onClick={handleCopy}
          whileTap={{ scale: 0.93 }}
          whileHover={{ scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
          style={copied
            ? { background: 'rgba(52,211,153,0.12)', color: '#34D399', border: '1px solid rgba(52,211,153,0.25)' }
            : { background: 'rgba(255,255,255,0.05)', color: '#9AA4B2', border: '1px solid #1B2430' }
          }
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span key="check" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="flex items-center gap-1.5">
                <Check size={11} />Copied!
              </motion.span>
            ) : (
              <motion.span key="copy" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="flex items-center gap-1.5">
                <Copy size={11} />Copy Prompt
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Prompt text */}
      <div style={{ background: '#07080A' }}>
        <div className="p-4 overflow-x-auto">
          <pre
            className="text-xs font-mono leading-relaxed whitespace-pre-wrap break-words"
            style={{ color: '#EDEFF2', maxHeight: expanded ? 'none' : '320px', overflow: expanded ? 'visible' : 'hidden' }}
          >
            {expanded ? prompt : preview}
            {!expanded && hasMore && '…'}
          </pre>
        </div>
        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded(e => !e)}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium border-t transition-all hover:bg-white/5"
            style={{ borderColor: '#1B2430', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}
          >
            {expanded ? <><ChevronUp size={13} />Collapse</> : <><ChevronDown size={13} />Show full prompt ({Math.ceil(prompt.length / 4).toLocaleString()} tokens est.)</>}
          </button>
        )}
      </div>
    </div>
  )
}

// ─── ImageAttachmentPanel ─────────────────────────────────────────────────
function ImageAttachmentPanel({ imgs }: { imgs: { index: number; label: string; filename: string; usage: string }[] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'rgba(129,140,248,0.25)' }}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-2.5 px-4 py-3 transition-colors hover:bg-white/5"
        style={{ background: 'rgba(129,140,248,0.06)' }}
      >
        <ImageIcon size={14} style={{ color: '#818CF8' }} />
        <p className="text-xs font-semibold uppercase tracking-widest flex-1 text-left"
          style={{ color: '#818CF8', fontFamily: "'DM Sans',system-ui" }}>
          Attach These Images In Order
        </p>
        <span className="text-[10px] px-2 py-0.5 rounded-full font-mono mr-2"
          style={{ background: 'rgba(129,140,248,0.12)', color: '#818CF8', border: '1px solid rgba(129,140,248,0.2)' }}>
          {imgs.length} image{imgs.length !== 1 ? 's' : ''}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
          <ChevronDown size={14} style={{ color: '#818CF8' }} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-4 py-2.5 border-t border-b"
              style={{ background: 'rgba(14,18,24,0.5)', borderColor: '#1B2430' }}>
              <p className="text-xs" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                In Claude, click the <strong style={{ color: '#EDEFF2' }}>paperclip / attach</strong> icon and add these files one by one in this exact order, then paste the prompt.
              </p>
            </div>

            <div>
              {imgs.map((img) => (
                <div
                  key={img.index}
                  className="flex items-start gap-3 px-4 py-3 border-b last:border-b-0"
                  style={{ background: 'rgba(7,8,10,0.6)', borderColor: '#1B2430' }}
                >
                  <div
                    className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-bold mt-0.5"
                    style={{ background: 'rgba(129,140,248,0.15)', color: '#818CF8', border: '1px solid rgba(129,140,248,0.25)', fontFamily: 'monospace' }}
                  >
                    {img.index}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: '#EDEFF2', fontFamily: "'DM Sans',system-ui" }}>{img.label}</p>
                    <p className="text-[11px] mt-0.5 truncate font-mono" style={{ color: '#5A6478' }}>{img.filename}</p>
                    <p className="text-[11px] mt-0.5 leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{img.usage}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-4 py-2.5 border-t" style={{ background: 'rgba(14,18,24,0.5)', borderColor: '#1B2430' }}>
              <p className="text-[10px]" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                💡 After Claude gives you the project, put these files in{' '}
                <code className="text-[10px]" style={{ color: '#9AA4B2' }}>/public/images/</code>{' '}
                using the same filenames.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Stat pill ─────────────────────────────────────────────────────

function StatPill({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center px-4 py-3 rounded-xl border" style={{ background: 'rgba(14,18,24,0.7)', borderColor: '#1B2430' }}>
      <span className="text-lg font-bold" style={{ color: '#FF7A18', fontFamily: "'Syne',system-ui" }}>{value}</span>
      <span className="text-[10px] mt-0.5" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>{label}</span>
    </div>
  )
}

// ─── Step indicator ────────────────────────────────────────────────

function StepIndicator({ label, done }: { label: string; done: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold"
        style={{ background: done ? '#FF7A18' : 'rgba(255,122,24,0.12)', color: done ? 'white' : '#FF7A18', border: done ? 'none' : '1px solid rgba(255,122,24,0.3)' }}
      >
        {done ? <Check size={12} strokeWidth={3} /> : '→'}
      </div>
      <span className="text-sm" style={{ color: done ? '#EDEFF2' : '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{label}</span>
    </div>
  )
}

// ─── Main component ────────────────────────────────────────────────

export default function GenerateV1Page() {
  const router = useRouter()
  const [formData, setFormData] = useState<OrgFormData | null>(null)
  const [prompt, setPrompt] = useState('')
  const [pastedOutput, setPastedOutput] = useState('')
  const [regenerating, setRegenerating] = useState(false)
  const [noData, setNoData] = useState(false)

  const buildPrompt = useCallback((data: OrgFormData) => {
    return buildClaudePrompt(data)
  }, [])

  useEffect(() => {
    const data = getOrgFormData()
    // Check if form has any real data (orgName is a reliable indicator)
    if (!data.orgName) {
      setNoData(true)
      return
    }
    setFormData(data)
    setPrompt(buildPrompt(data))
  }, [buildPrompt])

  const regenerate = () => {
    setRegenerating(true)
    setTimeout(() => {
      const data = getOrgFormData()
      setFormData(data)
      setPrompt(buildPrompt(data))
      setRegenerating(false)
    }, 400)
  }

  const sc = stepContent['generate-v1']

  const pageCount = formData ? [
    'Homepage', 'About', 'Team', 'Membership', 'Events',
    formData.pages?.sponsorships && 'Sponsorships',
    formData.pages?.competitions && 'Competitions',
    'Contact',
  ].filter(Boolean).length : 0

  const teamCount = formData?.team?.filter(m => m.name)?.length ?? 0

  return (
    <StepLayout videoUrl={sc.videoUrl} bullets={sc.bullets} helpfulLinks={sc.helpfulLinks}>
      <div className="flex flex-col gap-7 pb-10">

        {/* ── Page header ── */}
        <div className="flex flex-col gap-1 pb-5 border-b" style={{ borderColor: '#1B2430' }}>
          <p className="text-[10px] font-mono tracking-widest uppercase" style={{ color: '#FF7A18' }}>
            Step 3 of 7 · Generate
          </p>
          <h1 className="text-2xl font-bold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
            Generate Your V1
          </h1>
          <p className="text-sm mt-1" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            Your personalized Claude prompt is ready. Copy it, paste it into Claude, and let it build your site.
          </p>
        </div>

        {/* ── No data state ── */}
        <AnimatePresence>
          {noData && (
            <motion.div
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-4 py-12 text-center rounded-2xl border"
              style={{ borderColor: '#1B2430', background: 'rgba(248,113,113,0.04)' }}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(248,113,113,0.1)' }}>
                <AlertTriangle size={22} style={{ color: '#F87171' }} />
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
                  No form data found
                </p>
                <p className="text-xs mt-1" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                  Complete Step 2 first to fill in your org details.
                </p>
              </div>
              <motion.button
                onClick={() => router.push('/dashboard/step/org-form')}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg,#FF6A00,#FF7A18,#FFB347)', fontFamily: "'Syne',system-ui" }}
              >
                Go to Step 2 — Fill Org Form
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Main content (when data present) ── */}
        {formData && prompt && (
          <>
            {/* Org summary pills */}
            <div className="grid grid-cols-3 gap-3">
              <StatPill label="Pages" value={pageCount} />
              <StatPill label="Team Members" value={teamCount || '—'} />
              <StatPill label="Theme" value={formData.orgTheme || '—'} />
            </div>

            {/* How it works */}
            <div className="rounded-2xl border p-5 flex flex-col gap-3" style={{ background: 'rgba(14,18,24,0.6)', borderColor: '#1B2430' }}>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={14} style={{ color: '#FF7A18' }} />
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#FF7A18', fontFamily: "'DM Sans',system-ui" }}>How to use this</p>
              </div>
              <div className="flex flex-col gap-2.5">
                <StepIndicator label="Copy the prompt below" done={false} />
                <StepIndicator label="Go to claude.ai — make sure you're on Claude Pro" done={false} />
                <StepIndicator label="Start a new chat and attach your images in the order shown below" done={false} />
                <StepIndicator label="Paste the prompt and hit Enter" done={false} />
                <StepIndicator label="Wait ~2–4 min for Claude to generate your full site" done={false} />
                <StepIndicator label="Copy Claude's output and paste it below" done={false} />
              </div>

              {/* Claude Pro note */}
              <div className="flex items-start gap-2.5 mt-1 p-3 rounded-xl border" style={{ background: 'rgba(251,191,36,0.05)', borderColor: 'rgba(251,191,36,0.2)' }}>
                <Star size={12} className="flex-shrink-0 mt-0.5" style={{ color: '#FBBF24' }} />
                <p className="text-xs leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                  <strong style={{ color: '#FBBF24' }}>Claude Pro is required</strong> to attach multiple images and generate long outputs without hitting limits. At $20/mo it pays for itself in the first site you ship.
                </p>
              </div>
            </div>

                {/* Image attachment order panel */}
            {buildImageAttachmentList(formData).length > 0 && (
              <ImageAttachmentPanel imgs={buildImageAttachmentList(formData)} />
            )}

                        {/* Prompt block */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
                  Your Claude Prompt
                </h2>
                <motion.button
                  type="button"
                  onClick={regenerate}
                  disabled={regenerating}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all"
                  style={{ borderColor: '#1B2430', color: '#9AA4B2', background: 'transparent', fontFamily: "'DM Sans',system-ui" }}
                >
                  <motion.div animate={regenerating ? { rotate: 360 } : { rotate: 0 }} transition={{ duration: 0.6, repeat: regenerating ? Infinity : 0, ease: 'linear' }}>
                    <RefreshCw size={12} />
                  </motion.div>
                  Regenerate
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={prompt.slice(0, 40)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <PromptCopyBlock prompt={prompt} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Paste Claude output */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ClipboardPaste size={14} style={{ color: '#5A6478' }} />
                <h2 className="text-sm font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
                  Paste Claude Output <span className="font-normal text-xs ml-1" style={{ color: '#5A6478' }}>(optional — for your records)</span>
                </h2>
              </div>
              <textarea
                value={pastedOutput}
                onChange={e => setPastedOutput(e.target.value)}
                placeholder="Paste Claude's full response here after it generates your site code…"
                rows={6}
                className="w-full px-4 py-3 rounded-2xl text-sm outline-none transition-all duration-200 resize-none"
                style={{ background: '#07080A', border: '1px solid #1B2430', color: '#EDEFF2', fontFamily: 'JetBrains Mono, monospace' }}
                onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.1)' }}
                onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }}
              />
              {pastedOutput.length > 0 && (
                <p className="text-xs mt-1.5" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                  {pastedOutput.length.toLocaleString()} characters saved locally.
                </p>
              )}
            </div>

            {/* Divider */}
            <div className="border-t" style={{ borderColor: '#1B2430' }} />

            {/* Nav row */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => router.push('/dashboard/step/org-form')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all hover:bg-white/5"
                style={{ borderColor: '#1B2430', color: '#9AA4B2', background: 'transparent', fontFamily: "'DM Sans',system-ui" }}
              >
                ← Edit Form
              </button>

              <motion.button
                type="button"
                onClick={() => router.push('/dashboard/step/run-locally')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                className="relative flex-1 overflow-hidden flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg,#FF6A00,#FF7A18,#FFB347)', boxShadow: '0 0 28px rgba(255,106,0,0.3)', fontFamily: "'Syne',system-ui" }}
              >
                <motion.span
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '160%' }}
                  transition={{ duration: 0.55, ease }}
                  style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.15) 50%,transparent 100%)', width: '60%' }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Continue → Run Locally <ArrowRight size={14} strokeWidth={2.2} />
                </span>
              </motion.button>
            </div>
          </>
        )}

      </div>
    </StepLayout>
  )
}

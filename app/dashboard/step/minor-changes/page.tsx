'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Copy, Check, ArrowRight, ArrowLeft, CheckCircle2,
  ExternalLink, Monitor, Terminal, Camera, Wrench,
  Lightbulb, RefreshCw, ChevronDown
} from 'lucide-react'
import { StepLayout } from '@/components/StepLayout'

const ease = [0.22, 1, 0.36, 1]

const EXAMPLE_LIST = `1. Move the hero background image down so the subject isn't cut off.
2. Change the "Learn More" button text color to navy (#0F172A), keep white background.
3. Remove the "Our Mission" section from the About page entirely.
4. Update the favicon to /public/icon.png (file already placed there).
5. Change the primary CTA button color from orange to #1E3A8A (dark blue), keep white text.`

const PROMPT_RULES = `You are editing an existing Next.js 14 App Router project (TypeScript + Tailwind + Framer Motion).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STRICT RULES — FOLLOW EXACTLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Do NOT change routing, project structure, or file names.
- Do NOT add or remove pages.
- Apply ONLY the changes listed below — nothing else.
- Output the ENTIRE updated codebase, file by file, with full content.
- No truncation. No "// rest of file unchanged". Full files only.
- If a request is unclear, ask before assuming.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROJECT CONTEXT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Framework: Next.js 14 App Router (TypeScript + Tailwind + Framer Motion)
Output: Full updated project files, starting with package.json.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHANGE LIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`

function buildPrompt(changeList: string): string {
  const trimmed = changeList.trim()
  if (!trimmed) {
    return PROMPT_RULES + '\n[Paste your numbered change list here]'
  }
  return PROMPT_RULES + '\n' + trimmed
}

// ─── CopyBlock ────────────────────────────────────────────────────

function CopyBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const reduce = useReducedMotion()
  const lines = code.split('\n')
  const preview = lines.slice(0, 22).join('\n')
  const hasMore = lines.length > 22

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <motion.div
      whileHover={reduce ? {} : { boxShadow: '0 0 0 1px rgba(255,122,24,0.25), 0 8px 40px rgba(255,106,0,0.14)' }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border overflow-hidden"
      style={{ borderColor: '#1B2430' }}
    >
      {/* bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b"
        style={{ background: '#07080A', borderColor: '#1B2430' }}>
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full opacity-70" style={{ background: '#FF5F57' }} />
            <div className="w-2.5 h-2.5 rounded-full opacity-70" style={{ background: '#FEBC2E' }} />
            <div className="w-2.5 h-2.5 rounded-full opacity-70" style={{ background: '#28C840' }} />
          </div>
          <span className="text-xs font-mono" style={{ color: '#5A6478' }}>
            {label ?? 'claude-prompt.txt'}
          </span>
        </div>
        <motion.button
          onClick={handleCopy}
          whileTap={{ scale: 0.92 }} whileHover={{ scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
          style={copied
            ? { background: 'rgba(52,211,153,0.12)', color: '#34D399', border: '1px solid rgba(52,211,153,0.25)' }
            : { background: 'rgba(255,255,255,0.05)', color: '#9AA4B2', border: '1px solid #1B2430' }}
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span key="y" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} className="flex items-center gap-1.5">
                <Check size={11} />Copied!
              </motion.span>
            ) : (
              <motion.span key="n" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} className="flex items-center gap-1.5">
                <Copy size={11} />Copy Prompt
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* body */}
      <div style={{ background: 'linear-gradient(160deg,#0A0D12 0%,#07080A 100%)' }}>
        <pre
          className="px-5 py-4 text-xs font-mono leading-relaxed whitespace-pre-wrap break-words"
          style={{ color: '#EDEFF2', maxHeight: expanded ? 'none' : '320px', overflow: expanded ? 'visible' : 'hidden' }}
        >
          {expanded ? code : preview}
          {!expanded && hasMore && '\n\n…'}
        </pre>
        {hasMore && (
          <button type="button" onClick={() => setExpanded(e => !e)}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium border-t transition-all hover:bg-white/5"
            style={{ borderColor: '#1B2430', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
            <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown size={13} />
            </motion.div>
            {expanded ? 'Collapse' : `Show full prompt (${lines.length} lines)`}
          </button>
        )}
      </div>
    </motion.div>
  )
}

// ─── Workflow step card ───────────────────────────────────────────

function WStep({ n, title, body, delay }: { n: number; title: string; body: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease, delay }}
      className="flex gap-4 px-4 py-4 rounded-2xl border"
      style={{ background: 'rgba(14,18,24,0.7)', borderColor: '#1B2430' }}
    >
      <div className="flex-shrink-0 w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold"
        style={{ background: 'linear-gradient(135deg,#FF6A00,#FFB347)', color: 'white', fontFamily: "'Syne',system-ui" }}>
        {n}
      </div>
      <div className="flex flex-col gap-1 pt-0.5">
        <p className="text-sm font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>{title}</p>
        <div className="text-sm" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{body}</div>
      </div>
    </motion.div>
  )
}

// ─── Error card ───────────────────────────────────────────────────

function ErrCard({ icon: Icon, title, instruction, msg, accent, delay }: {
  icon: React.ElementType; title: string; instruction: string; msg: string; accent: string; delay: number
}) {
  const [copied, setCopied] = useState(false)
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease, delay }}
      className="flex-1 rounded-2xl border p-5 flex flex-col gap-4"
      style={{ background: 'rgba(14,18,24,0.7)', borderColor: '#1B2430' }}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accent}18`, border: `1px solid ${accent}28` }}>
          <Icon size={15} style={{ color: accent }} />
        </div>
        <p className="text-sm font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>{title}</p>
      </div>
      <div className="flex items-start gap-2 p-3 rounded-xl"
        style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid #1B2430' }}>
        <Camera size={12} className="flex-shrink-0 mt-0.5" style={{ color: accent }} />
        <p className="text-xs leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{instruction}</p>
      </div>
      <div className="rounded-xl border overflow-hidden" style={{ borderColor: '#1B2430' }}>
        <div className="px-4 py-3 text-xs italic leading-relaxed"
          style={{ background: '#07080A', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
          "{msg}"
        </div>
        <button type="button"
          onClick={async () => { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
          className="w-full flex items-center justify-center gap-2 py-2 text-xs font-medium border-t transition-all hover:bg-white/5"
          style={{ borderColor: '#1B2430', color: copied ? '#34D399' : accent, fontFamily: "'DM Sans',system-ui" }}>
          {copied ? <><Check size={11} />Copied!</> : <><Copy size={11} />Copy message</>}
        </button>
      </div>
      <p className="text-[11px] px-3 py-2 rounded-xl text-center"
        style={{ background: `${accent}08`, color: accent, border: `1px solid ${accent}1A`, fontFamily: "'DM Sans',system-ui" }}>
        Paste into: <strong>{accent === '#FF7A18' ? 'Claude (claude.ai)' : 'ChatGPT or Claude'}</strong>
      </p>
    </motion.div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────

export default function MinorChangesPage() {
  const router = useRouter()
  const reduce = useReducedMotion()
  const [changeList, setChangeList] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const prompt = useMemo(() => buildPrompt(changeList), [changeList])
  const hasContent = changeList.trim().length > 0

  return (
    <StepLayout
      videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
      bullets={[
        'Open your Change List Google Doc',
        'Write edits as a numbered list',
        'Paste into Claude and request the full updated site output',
      ]}
      helpfulLinks={[
        { label: 'Open Claude.ai', href: 'https://claude.ai' },
        { label: 'Go to Fixes', href: '/dashboard/fixes' },
      ]}
    >
      <div className="flex flex-col gap-8 pb-10">

        {/* Header */}
        <div className="flex flex-col gap-1.5 pb-5 border-b" style={{ borderColor: '#1B2430' }}>
          <p className="text-[10px] font-mono tracking-widest uppercase" style={{ color: '#FF7A18' }}>
            Step 5 of 7 · Minor Changes
          </p>
          <h1 className="text-2xl font-bold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
            Minor Changes
          </h1>
          <p className="text-sm" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            In this step, you'll tell Claude what to change and get the entire updated site back.
          </p>
        </div>

        {/* Workflow */}
        <div className="flex flex-col gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            The workflow
          </p>
          <WStep n={1} title="Open your Google Doc" delay={0.04}
            body={<span>Open the <strong style={{ color: '#EDEFF2' }}>PlinthOS Change Log</strong> doc you used earlier.</span>} />
          <WStep n={2} title="Write a numbered change list" delay={0.08}
            body="Be specific — include exact text, hex colors, file names, and what to add or remove. Vague = bad output." />
          <WStep n={3} title="Paste into Claude → get full updated site" delay={0.12}
            body={<span>Use the prompt below. Claude will output <strong style={{ color: '#EDEFF2' }}>every changed file in full</strong> — no shortcuts.</span>} />
        </div>

        {/* Change list textarea */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Your change list
            </p>
            <motion.button
              type="button"
              onClick={() => setChangeList(EXAMPLE_LIST)}
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all"
              style={{ borderColor: 'rgba(255,122,24,0.25)', color: '#FFB347', background: 'rgba(255,122,24,0.07)', fontFamily: "'DM Sans',system-ui" }}
            >
              <RefreshCw size={11} />Insert example list
            </motion.button>
          </div>

          <div className="relative rounded-2xl border overflow-hidden transition-all duration-200"
            style={{ borderColor: hasContent ? 'rgba(255,122,24,0.3)' : '#1B2430' }}>
            <textarea
              value={changeList}
              onChange={e => setChangeList(e.target.value)}
              rows={8}
              placeholder={`1. Move the hero background image down.\n2. Change the Learn More button text color to navy, keep white background.\n3. Remove the "Our Mission" section.\n4. Update favicon to the new logo.`}
              className="w-full px-5 py-4 text-sm font-mono outline-none resize-none transition-all duration-200"
              style={{
                background: hasContent ? 'rgba(255,122,24,0.03)' : '#07080A',
                color: '#EDEFF2',
                fontFamily: 'ui-monospace,monospace',
                lineHeight: '1.7',
              }}
              onFocus={e => { e.currentTarget.parentElement!.style.borderColor = '#FF7A18'; e.currentTarget.parentElement!.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.1)' }}
              onBlur={e => { e.currentTarget.parentElement!.style.borderColor = hasContent ? 'rgba(255,122,24,0.3)' : '#1B2430'; e.currentTarget.parentElement!.style.boxShadow = 'none' }}
            />
            {changeList.length > 0 && (
              <div className="flex items-center justify-between px-4 py-2 border-t"
                style={{ background: 'rgba(255,122,24,0.04)', borderColor: 'rgba(255,122,24,0.15)' }}>
                <span className="text-[10px] font-mono" style={{ color: '#FF7A18' }}>
                  {changeList.split('\n').filter(l => l.trim()).length} change{changeList.split('\n').filter(l => l.trim()).length !== 1 ? 's' : ''} detected
                </span>
                <button type="button" onClick={() => setChangeList('')}
                  className="text-[10px] transition-opacity hover:opacity-70"
                  style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                  clear
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Prompt builder */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Claude prompt — auto-built from your list
            </p>
            <AnimatePresence>
              {hasContent && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(52,211,153,0.1)', color: '#34D399', border: '1px solid rgba(52,211,153,0.2)', fontFamily: "'DM Sans',system-ui" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Your changes injected
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <CopyBlock code={prompt} />

          <p className="flex items-center gap-1.5 mt-2.5 text-xs"
            style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            <ExternalLink size={11} style={{ color: '#FF7A18', flexShrink: 0 }} />
            Copy this prompt → open{' '}
            <a href="https://claude.ai" target="_blank" rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-orange-400" style={{ color: '#FFB347' }}>
              claude.ai
            </a>{' '}
            → paste → wait for full codebase output.
          </p>
        </div>

        {/* Tips */}
        <div className="rounded-2xl border p-4 flex flex-col gap-3"
          style={{ background: 'rgba(255,122,24,0.04)', borderColor: 'rgba(255,122,24,0.15)' }}>
          <div className="flex items-center gap-2">
            <Lightbulb size={13} style={{ color: '#FF7A18' }} />
            <p className="text-xs font-semibold" style={{ color: '#FFB347', fontFamily: "'DM Sans',system-ui" }}>Tips for best results</p>
          </div>
          <div className="flex flex-col gap-2">
            {[
              'Keep each change small and specific — one clear action per numbered item.',
              'If a request feels big or complex, break it into 2–3 smaller requests.',
              'Include exact text, hex colors, and file names where relevant.',
              "Don't ask Claude to change routing, rename files, or restructure the project.",
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: '#FF7A18' }} />
                <p className="text-xs leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Error guidance */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            Something not right?
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <ErrCard
              icon={Monitor}
              title="Website looks wrong"
              instruction="Screenshot the broken page or browser error. Paste the image directly into Claude."
              msg="Here's a screenshot. Fix this in my code and tell me exactly which files and lines to change."
              accent="#FF7A18"
              delay={0.05}
            />
            <ErrCard
              icon={Terminal}
              title="Terminal shows red errors"
              instruction="Screenshot the VS Code terminal showing the red error. Paste into ChatGPT or Claude."
              msg="Fix this terminal error. Give me exact commands to run."
              accent="#F87171"
              delay={0.1}
            />
          </div>
        </div>

        {/* Completion gate */}
        <AnimatePresence mode="wait">
          {!confirmed ? (
            <motion.div key="gate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -6 }}>
              <p className="text-xs text-center mb-3" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                Once Claude has returned your updated site files:
              </p>
              <motion.button
                type="button"
                onClick={() => setConfirmed(true)}
                whileHover={reduce ? {} : { scale: 1.02, boxShadow: '0 0 32px rgba(52,211,153,0.22)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-semibold text-white"
                style={{
                  background: 'linear-gradient(135deg,#059669,#10B981)',
                  border: '1px solid rgba(52,211,153,0.3)',
                  boxShadow: '0 0 20px rgba(52,211,153,0.1)',
                  fontFamily: "'Syne',system-ui",
                }}
              >
                <CheckCircle2 size={20} />
                I got my updated site from Claude
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={reduce ? {} : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex items-center gap-3 p-4 rounded-2xl border"
              style={{ background: 'rgba(52,211,153,0.05)', borderColor: 'rgba(52,211,153,0.2)' }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(52,211,153,0.1)' }}>
                <CheckCircle2 size={18} style={{ color: '#34D399' }} />
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: '#34D399', fontFamily: "'Syne',system-ui" }}>
                  Updated site received 🎉
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                  Continue when your changes look correct on localhost.
                </p>
              </div>
              <button type="button" onClick={() => setConfirmed(false)}
                className="ml-auto text-xs transition-opacity hover:opacity-60"
                style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Nav */}
        <div className="flex flex-col gap-3 pt-5 border-t" style={{ borderColor: '#1B2430' }}>
          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              onClick={() => router.push('/dashboard/step/run-locally')}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all hover:bg-white/5"
              style={{ borderColor: '#1B2430', color: '#9AA4B2', background: 'transparent', fontFamily: "'DM Sans',system-ui" }}
            >
              <ArrowLeft size={14} />Back
            </motion.button>

            <motion.button
              type="button"
              onClick={() => confirmed && router.push('/dashboard/step/deploy')}
              disabled={!confirmed}
              whileHover={confirmed ? { scale: 1.02 } : {}}
              whileTap={confirmed ? { scale: 0.97 } : {}}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              className="relative flex-1 overflow-hidden flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300"
              style={confirmed
                ? { background: 'linear-gradient(135deg,#FF6A00,#FF7A18,#FFB347)', boxShadow: '0 0 28px rgba(255,106,0,0.28)', fontFamily: "'Syne',system-ui", cursor: 'pointer' }
                : { background: '#0E1218', border: '1px solid #1B2430', color: '#3A4455', fontFamily: "'Syne',system-ui", cursor: 'not-allowed' }
              }
            >
              {confirmed && (
                <motion.span
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: '-100%' }} whileHover={{ x: '160%' }}
                  transition={{ duration: 0.55, ease }}
                  style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent)', width: '60%' }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {confirmed
                  ? <><span>Continue → Deploy</span><ArrowRight size={14} strokeWidth={2.2} /></>
                  : '✅ Confirm you received your site first'}
              </span>
            </motion.button>
          </div>

          <div className="flex justify-center">
            <button type="button" onClick={() => router.push('/dashboard/fixes')}
              className="flex items-center gap-1.5 text-xs transition-opacity hover:opacity-70"
              style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              <Wrench size={11} />Go to Fixes page<ExternalLink size={10} />
            </button>
          </div>
        </div>

      </div>
    </StepLayout>
  )
}

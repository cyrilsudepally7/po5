'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Copy, Check, Terminal, FolderOpen, ArrowRight, ArrowLeft,
  CheckCircle2, ExternalLink, AlertTriangle, Monitor, Wrench,
  Archive, Camera
} from 'lucide-react'
import { StepLayout } from '@/components/StepLayout'
import { Accordion } from '@/components/Accordion'

const ease = [0.22, 1, 0.36, 1]

// ─── CopyCommand block ────────────────────────────────────────────

function CopyCommand({ command, label }: { command: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const reduce = useReducedMotion()

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <motion.div
      whileHover={reduce ? {} : { y: -2, boxShadow: '0 8px 32px rgba(255,106,0,0.18)' }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border overflow-hidden"
      style={{ borderColor: '#1B2430' }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b"
        style={{ background: '#07080A', borderColor: '#1B2430' }}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full opacity-60" style={{ background: '#FF5F57' }} />
            <div className="w-2.5 h-2.5 rounded-full opacity-60" style={{ background: '#FEBC2E' }} />
            <div className="w-2.5 h-2.5 rounded-full opacity-60" style={{ background: '#28C840' }} />
          </div>
          <span className="text-[11px] font-mono" style={{ color: '#5A6478' }}>{label}</span>
        </div>
        <motion.button
          onClick={handleCopy}
          whileTap={{ scale: 0.92 }}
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
              <motion.span key="check"
                initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}
                className="flex items-center gap-1.5">
                <Check size={11} />Copied!
              </motion.span>
            ) : (
              <motion.span key="copy"
                initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}
                className="flex items-center gap-1.5">
                <Copy size={11} />Copy
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
      {/* Command */}
      <div
        className="px-5 py-5"
        style={{ background: 'linear-gradient(135deg, #0A0D12 0%, #07080A 100%)' }}
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono flex-shrink-0" style={{ color: '#FF7A18' }}>$</span>
          <code className="text-xl font-mono font-semibold tracking-tight" style={{ color: '#EDEFF2' }}>
            {command}
          </code>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Setup step card ──────────────────────────────────────────────

function SetupCard({
  number, icon: Icon, title, children, delay
}: {
  number: number
  icon: React.ElementType
  title: string
  children: React.ReactNode
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease, delay: delay ?? 0 }}
      className="flex gap-4 p-5 rounded-2xl border"
      style={{ background: 'rgba(14,18,24,0.7)', borderColor: '#1B2430' }}
    >
      <div className="flex-shrink-0 flex flex-col items-center gap-2">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold"
          style={{ background: 'linear-gradient(135deg,#FF6A00,#FFB347)', color: 'white' }}
        >
          {number}
        </div>
        <div className="w-px flex-1" style={{ background: '#1B2430', minHeight: 16 }} />
      </div>
      <div className="flex flex-col gap-1.5 flex-1 pb-1">
        <div className="flex items-center gap-2">
          <Icon size={14} style={{ color: '#FF7A18' }} />
          <span className="text-sm font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
            {title}
          </span>
        </div>
        <div style={{ fontFamily: "'DM Sans',system-ui" }}>
          {children}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Error card ───────────────────────────────────────────────────

function ErrorCard({
  type, icon: Icon, title, instruction, prompt, accentColor, delay
}: {
  type: 'browser' | 'terminal'
  icon: React.ElementType
  title: string
  instruction: string
  prompt: string
  accentColor: string
  delay?: number
}) {
  const [copied, setCopied] = useState(false)
  const reduce = useReducedMotion()

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease, delay: delay ?? 0 }}
      className="flex-1 rounded-2xl border p-5 flex flex-col gap-4"
      style={{ background: 'rgba(14,18,24,0.7)', borderColor: '#1B2430' }}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accentColor}18`, border: `1px solid ${accentColor}30` }}>
          <Icon size={15} style={{ color: accentColor }} />
        </div>
        <p className="text-sm font-semibold leading-snug" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
          {title}
        </p>
      </div>

      <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid #1B2430' }}>
        <Camera size={13} className="flex-shrink-0 mt-0.5" style={{ color: accentColor }} />
        <p className="text-xs leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
          {instruction}
        </p>
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-widest font-semibold mb-2" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
          Suggested message to paste
        </p>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: '#1B2430' }}>
          <div className="px-4 py-3 text-xs italic leading-relaxed" style={{ background: '#07080A', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
            "{prompt}"
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-medium border-t transition-all hover:bg-white/5"
            style={{ borderColor: '#1B2430', color: copied ? '#34D399' : '#FF7A18', fontFamily: "'DM Sans',system-ui" }}
          >
            {copied ? <><Check size={11} />Copied!</> : <><Copy size={11} />Copy message</>}
          </button>
        </div>
      </div>

      <div className="text-[11px] px-3 py-2 rounded-xl" style={{ background: `${accentColor}08`, color: accentColor, border: `1px solid ${accentColor}20`, fontFamily: "'DM Sans',system-ui" }}>
        Paste into: <strong>{type === 'browser' ? 'Claude (claude.ai)' : 'ChatGPT or Claude'}</strong>
      </div>
    </motion.div>
  )
}

// ─── Localhost link button ────────────────────────────────────────

function LocalhostLink() {
  return (
    <motion.a
      href="http://localhost:3000"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.02, boxShadow: '0 4px 20px rgba(255,122,24,0.15)' }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center justify-between px-5 py-4 rounded-2xl border group"
      style={{ background: 'rgba(255,122,24,0.05)', borderColor: 'rgba(255,122,24,0.2)' }}
    >
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#34D399' }} />
        <span className="text-sm font-mono font-semibold" style={{ color: '#EDEFF2' }}>
          http://localhost:3000
        </span>
      </div>
      <div className="flex items-center gap-2 text-xs" style={{ color: '#FF7A18', fontFamily: "'DM Sans',system-ui" }}>
        <span>Open in browser</span>
        <ExternalLink size={12} />
      </div>
    </motion.a>
  )
}

// ─── Main component ───────────────────────────────────────────────

const ACCORDION_ITEMS = [
  {
    question: 'Port 3000 already in use',
    answer: 'Another process is using port 3000. Run: lsof -ti:3000 | xargs kill -9 (Mac/Linux) or stop other dev servers. Then re-run npm run dev. Alternatively use npm run dev -- -p 3001 to start on a different port.',
  },
  {
    question: 'npm: command not found',
    answer: 'Node.js is not installed or not on your PATH. Go back to Step 1, download Node.js LTS from nodejs.org, and install it. After installing, close and reopen VS Code, then try again.',
  },
  {
    question: 'Node version incompatible',
    answer: 'Next.js 14 requires Node 18.17+ or 20+. Check your version with: node -v. If you have an older version, download Node LTS from nodejs.org and reinstall. On Mac, you can also use nvm: nvm install --lts.',
  },
  {
    question: 'npm install failed / ERESOLVE',
    answer: 'Try: npm install --legacy-peer-deps. If that fails, delete the node_modules folder and package-lock.json, then run npm install again. On Windows, make sure you\'re running the terminal as a normal user (not Administrator).',
  },
  {
    question: 'Module not found errors',
    answer: 'Usually caused by an incomplete install. Delete node_modules and run npm install again. If a specific module is missing (e.g. framer-motion), install it manually: npm install framer-motion.',
  },
  {
    question: 'White screen / blank page',
    answer: 'Open the browser console (F12 → Console tab) and look for red errors. Screenshot it and paste into Claude with the message: "My Next.js site shows a white screen. Here\'s the console error. Fix the issue."',
  },
]

export default function RunLocallyPage() {
  const router = useRouter()
  const reduce = useReducedMotion()
  const [confirmed, setConfirmed] = useState(false)

  const bullets = [
    'Unzip your project and open it in VS Code',
    'Run 2 commands to start the site',
    'If errors happen, screenshot and paste into the right tool',
  ]

  return (
    <StepLayout
      videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
      bullets={bullets}
      helpfulLinks={[
        { label: 'Download Node.js (LTS)', href: 'https://nodejs.org/en/download' },
        { label: 'Download VS Code', href: 'https://code.visualstudio.com/download' },
        { label: 'Open localhost:3000', href: 'http://localhost:3000' },
      ]}
    >
      <div className="flex flex-col gap-8 pb-10">

        {/* ── Header ── */}
        <div className="flex flex-col gap-2 pb-5 border-b" style={{ borderColor: '#1B2430' }}>
          <p className="text-[10px] font-mono tracking-widest uppercase" style={{ color: '#FF7A18' }}>
            Step 4 of 7 · Run Locally
          </p>
          <h1 className="text-2xl font-bold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
            Run Locally
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            In this step, you'll run your site on localhost:3000 and see your v1.
          </p>
        </div>

        {/* ── Setup steps ── */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            Setup
          </p>
          <div className="flex flex-col gap-3">
            <SetupCard number={1} icon={FolderOpen} title="Unzip the project folder" delay={0.05}>
              <p className="text-sm" style={{ color: '#9AA4B2' }}>
                Find the downloaded <code className="px-1.5 py-0.5 rounded text-xs" style={{ background: 'rgba(255,122,24,0.1)', color: '#FFB347' }}>.zip</code> file and extract it.
              </p>
              <div className="flex gap-3 mt-2">
                <span className="text-xs px-2.5 py-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)', color: '#9AA4B2', border: '1px solid #1B2430' }}>
                  <strong style={{ color: '#EDEFF2' }}>Mac:</strong> Double-click the zip
                </span>
                <span className="text-xs px-2.5 py-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)', color: '#9AA4B2', border: '1px solid #1B2430' }}>
                  <strong style={{ color: '#EDEFF2' }}>Windows:</strong> Right-click → Extract All
                </span>
              </div>
            </SetupCard>

            <SetupCard number={2} icon={Monitor} title="Open the folder in VS Code" delay={0.1}>
              <p className="text-sm" style={{ color: '#9AA4B2' }}>
                In VS Code: <span style={{ color: '#EDEFF2' }}>File → Open Folder</span> → select the unzipped project folder.
              </p>
              <p className="text-xs mt-1.5" style={{ color: '#5A6478' }}>
                Make sure you open the <em>folder</em>, not a file inside it.
              </p>
            </SetupCard>

            <SetupCard number={3} icon={Terminal} title="Open the integrated terminal" delay={0.15}>
              <p className="text-sm" style={{ color: '#9AA4B2' }}>
                In VS Code: <span style={{ color: '#EDEFF2' }}>Terminal → New Terminal</span>
              </p>
              <p className="text-xs mt-1.5" style={{ color: '#5A6478' }}>
                A black pane will appear at the bottom. You'll type commands there.
              </p>
            </SetupCard>
          </div>
        </div>

        {/* ── Command blocks ── */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            Run these 2 commands — in order
          </p>
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-xs mb-2 font-medium" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                1. Install dependencies <span className="ml-1" style={{ color: '#5A6478' }}>(run once)</span>
              </p>
              <CopyCommand command="npm install" label="terminal — run first" />
            </div>
            <div>
              <p className="text-xs mb-2 font-medium" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                2. Start the dev server
              </p>
              <CopyCommand command="npm run dev" label="terminal — run second" />
            </div>
          </div>

          {/* Localhost link */}
          <div className="mt-4">
            <p className="text-xs mb-2 font-medium" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
              3. Once you see <code className="px-1.5 py-0.5 rounded text-xs" style={{ background: 'rgba(52,211,153,0.1)', color: '#34D399' }}>ready ✓</code> in the terminal, open:
            </p>
            <LocalhostLink />
          </div>
        </div>

        {/* ── Success button ── */}
        <AnimatePresence mode="wait">
          {!confirmed ? (
            <motion.div key="confirm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -8 }}>
              <p className="text-xs text-center mb-3" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                When your site is running at localhost:3000, click below:
              </p>
              <motion.button
                type="button"
                onClick={() => setConfirmed(true)}
                whileHover={reduce ? {} : { scale: 1.02, boxShadow: '0 0 32px rgba(52,211,153,0.25)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-semibold text-white border transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #059669, #10B981)',
                  border: '1px solid rgba(52,211,153,0.3)',
                  boxShadow: '0 0 24px rgba(52,211,153,0.15)',
                  fontFamily: "'Syne',system-ui",
                }}
              >
                <CheckCircle2 size={20} />
                It worked — I can see my site!
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={reduce ? {} : { scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex items-center gap-3 p-4 rounded-2xl border"
              style={{ background: 'rgba(52,211,153,0.06)', borderColor: 'rgba(52,211,153,0.2)' }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(52,211,153,0.12)' }}>
                <CheckCircle2 size={18} style={{ color: '#34D399' }} />
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: '#34D399', fontFamily: "'Syne',system-ui" }}>
                  Your v1 is running locally 🎉
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                  Continue when you're ready to make refinements.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmed(false)}
                className="ml-auto text-xs transition-colors hover:opacity-70"
                style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}
              >
                undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Error handling ── */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={14} style={{ color: '#FBBF24' }} />
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Something not right?
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <ErrorCard
              type="browser"
              icon={Monitor}
              title="Website looks wrong or shows a browser error"
              instruction="Take a screenshot of the browser tab showing the broken page or error, then paste it directly into Claude."
              prompt="Fix this issue in my code. Tell me exactly which files to edit and what to change."
              accentColor="#FF7A18"
              delay={0.05}
            />
            <ErrorCard
              type="terminal"
              icon={Terminal}
              title="Terminal shows red errors"
              instruction="Screenshot the VS Code terminal showing the red error text, then paste it into ChatGPT or Claude."
              prompt="What do I do to fix this terminal error? Give exact commands to run."
              accentColor="#F87171"
              delay={0.1}
            />
          </div>
        </div>

        {/* ── Common errors accordion ── */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            Common Issues
          </p>
          <Accordion items={ACCORDION_ITEMS} />
        </div>

        {/* ── Navigation ── */}
        <div className="flex flex-col gap-3 pt-5 border-t" style={{ borderColor: '#1B2430' }}>
          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              onClick={() => router.push('/dashboard/step/generate-v1')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all hover:bg-white/5"
              style={{ borderColor: '#1B2430', color: '#9AA4B2', background: 'transparent', fontFamily: "'DM Sans',system-ui" }}
            >
              <ArrowLeft size={14} />Back
            </motion.button>

            <motion.button
              type="button"
              onClick={() => confirmed && router.push('/dashboard/step/minor-changes')}
              disabled={!confirmed}
              whileHover={confirmed ? { scale: 1.02 } : {}}
              whileTap={confirmed ? { scale: 0.97 } : {}}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              className="relative flex-1 overflow-hidden flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300"
              style={confirmed
                ? { background: 'linear-gradient(135deg,#FF6A00,#FF7A18,#FFB347)', boxShadow: '0 0 28px rgba(255,106,0,0.3)', fontFamily: "'Syne',system-ui", cursor: 'pointer' }
                : { background: '#0E1218', border: '1px solid #1B2430', color: '#3A4455', fontFamily: "'Syne',system-ui", cursor: 'not-allowed' }
              }
            >
              {confirmed && (
                <motion.span
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '160%' }}
                  transition={{ duration: 0.55, ease }}
                  style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.15) 50%,transparent 100%)', width: '60%' }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {confirmed ? <>Continue → Minor Changes <ArrowRight size={14} strokeWidth={2.2} /></> : '✅ Confirm your site works first'}
              </span>
            </motion.button>
          </div>

          {/* Fixes shortcut */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => router.push('/dashboard/fixes')}
              className="flex items-center gap-1.5 text-xs transition-colors hover:opacity-80"
              style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}
            >
              <Wrench size={11} />
              Go to Fixes page
              <ExternalLink size={10} />
            </button>
          </div>
        </div>

      </div>
    </StepLayout>
  )
}

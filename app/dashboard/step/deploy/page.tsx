'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Copy, Check, ArrowRight, ArrowLeft, CheckCircle2,
  ExternalLink, Terminal, Monitor, Camera, Wrench,
  Github, Globe, GitBranch, Plus, ChevronRight
} from 'lucide-react'
import { StepLayout } from '@/components/StepLayout'

const ease = [0.22, 1, 0.36, 1]

const LS_REPO = 'plinthos_deploy_repo_url'
const LS_VERCEL = 'plinthos_deploy_vercel_url'
const LS_CONFIRMED = 'plinthos_deploy_confirmed'

// ─── CopyCommand ──────────────────────────────────────────────────

function CopyCommand({
  command, label, helper, mono = true
}: {
  command: string
  label?: string
  helper?: string
  mono?: boolean
}) {
  const [copied, setCopied] = useState(false)
  const reduce = useReducedMotion()

  async function handleCopy() {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
          {label}
        </p>
      )}
      <motion.div
        whileHover={reduce ? {} : { y: -1, boxShadow: '0 6px 28px rgba(255,106,0,0.14)' }}
        transition={{ duration: 0.18 }}
        className="rounded-2xl border overflow-hidden"
        style={{ borderColor: '#1B2430' }}
      >
        <div className="flex items-center justify-between px-4 py-2.5 border-b"
          style={{ background: '#07080A', borderColor: '#1B2430' }}>
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full opacity-60" style={{ background: '#FF5F57' }} />
              <div className="w-2 h-2 rounded-full opacity-60" style={{ background: '#FEBC2E' }} />
              <div className="w-2 h-2 rounded-full opacity-60" style={{ background: '#28C840' }} />
            </div>
            <span className="text-[10px] font-mono" style={{ color: '#5A6478' }}>terminal</span>
          </div>
          <motion.button
            onClick={handleCopy}
            whileTap={{ scale: 0.92 }} whileHover={{ scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium"
            style={copied
              ? { background: 'rgba(52,211,153,0.12)', color: '#34D399', border: '1px solid rgba(52,211,153,0.25)' }
              : { background: 'rgba(255,255,255,0.05)', color: '#9AA4B2', border: '1px solid #1B2430' }}
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.span key="y" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} className="flex items-center gap-1.5">
                  <Check size={10} />Copied!
                </motion.span>
              ) : (
                <motion.span key="n" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} className="flex items-center gap-1.5">
                  <Copy size={10} />Copy
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
        <div className="px-5 py-4" style={{ background: 'linear-gradient(160deg,#0A0D12,#07080A)' }}>
          <div className="flex items-center gap-3">
            <span className="text-sm font-mono flex-shrink-0" style={{ color: '#FF7A18' }}>$</span>
            <code className={`font-mono font-semibold tracking-tight break-all ${mono ? 'text-base' : 'text-sm'}`} style={{ color: '#EDEFF2' }}>
              {command}
            </code>
          </div>
        </div>
      </motion.div>
      {helper && (
        <p className="text-xs pl-1" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>{helper}</p>
      )}
    </div>
  )
}

// ─── Section heading ──────────────────────────────────────────────

function SectionHead({
  icon: Icon, title, step
}: {
  icon: React.ElementType
  title: string
  step: string
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: 'linear-gradient(135deg,#FF6A00,#FFB347)' }}>
        <Icon size={14} color="white" />
      </div>
      <div>
        <p className="text-[10px] font-mono tracking-widest uppercase" style={{ color: '#FF7A18' }}>{step}</p>
        <p className="text-sm font-bold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>{title}</p>
      </div>
    </div>
  )
}

// ─── Link button ──────────────────────────────────────────────────

function LinkBtn({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href} target="_blank" rel="noopener noreferrer"
      whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.97 }}
      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all"
      style={{ background: 'rgba(255,122,24,0.07)', borderColor: 'rgba(255,122,24,0.22)', color: '#FFB347', fontFamily: "'DM Sans',system-ui" }}
    >
      {children}
      <ExternalLink size={11} />
    </motion.a>
  )
}

// ─── Checklist row ────────────────────────────────────────────────

function CheckRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <ChevronRight size={13} className="flex-shrink-0 mt-0.5" style={{ color: '#FF7A18' }} />
      <p className="text-sm" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{children}</p>
    </div>
  )
}

// ─── Glass card ───────────────────────────────────────────────────

function GlassCard({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <div className="rounded-2xl border p-5 flex flex-col gap-4"
      style={{
        background: accent ? 'rgba(255,122,24,0.04)' : 'rgba(14,18,24,0.7)',
        borderColor: accent ? 'rgba(255,122,24,0.2)' : '#1B2430',
      }}>
      {children}
    </div>
  )
}

// ─── Error card ───────────────────────────────────────────────────

function ErrCard({ icon: Icon, title, instruction, msg, accent }: {
  icon: React.ElementType; title: string; instruction: string; msg: string; accent: string
}) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex-1 rounded-2xl border p-4 flex flex-col gap-3"
      style={{ background: 'rgba(14,18,24,0.7)', borderColor: '#1B2430' }}>
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accent}18`, border: `1px solid ${accent}28` }}>
          <Icon size={13} style={{ color: accent }} />
        </div>
        <p className="text-xs font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>{title}</p>
      </div>
      <div className="flex items-start gap-2 p-2.5 rounded-xl"
        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid #1B2430' }}>
        <Camera size={11} className="flex-shrink-0 mt-0.5" style={{ color: accent }} />
        <p className="text-xs leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{instruction}</p>
      </div>
      <div className="rounded-xl border overflow-hidden" style={{ borderColor: '#1B2430' }}>
        <div className="px-3 py-2.5 text-xs italic leading-relaxed"
          style={{ background: '#07080A', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
          "{msg}"
        </div>
        <button type="button"
          onClick={async () => { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
          className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-medium border-t transition-all hover:bg-white/5"
          style={{ borderColor: '#1B2430', color: copied ? '#34D399' : accent, fontFamily: "'DM Sans',system-ui" }}>
          {copied ? <><Check size={10} />Copied!</> : <><Copy size={10} />Copy message</>}
        </button>
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────

export default function DeployPage() {
  const router = useRouter()
  const reduce = useReducedMotion()

  const [repoUrl, setRepoUrl] = useState('')
  const [vercelUrl, setVercelUrl] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  // Hydrate from localStorage
  useEffect(() => {
    try {
      setRepoUrl(localStorage.getItem(LS_REPO) ?? '')
      setVercelUrl(localStorage.getItem(LS_VERCEL) ?? '')
      setConfirmed(localStorage.getItem(LS_CONFIRMED) === '1')
    } catch {}
  }, [])

  function saveRepo(v: string) {
    setRepoUrl(v)
    try { localStorage.setItem(LS_REPO, v) } catch {}
  }

  function saveVercel(v: string) {
    setVercelUrl(v)
    try { localStorage.setItem(LS_VERCEL, v) } catch {}
  }

  function confirm() {
    setConfirmed(true)
    try { localStorage.setItem(LS_CONFIRMED, '1') } catch {}
  }

  function unconfirm() {
    setConfirmed(false)
    try { localStorage.removeItem(LS_CONFIRMED) } catch {}
  }

  const remoteCmd = repoUrl.trim()
    ? `git remote add origin ${repoUrl.trim()}`
    : 'git remote add origin https://github.com/username/repo.git'

  const vercelValid = vercelUrl.trim().startsWith('http')

  const inputBase = {
    background: '#07080A',
    border: '1px solid #1B2430',
    color: '#EDEFF2',
    fontFamily: "'DM Sans',system-ui",
    borderRadius: 12,
  }

  return (
    <StepLayout
      videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
      bullets={[
        'Create a GitHub repo',
        'Run the commands to push your site',
        'Deploy with Vercel and get a live URL',
      ]}
      helpfulLinks={[
        { label: 'GitHub', href: 'https://github.com' },
        { label: 'Vercel', href: 'https://vercel.com' },
        { label: 'Go to Fixes', href: '/dashboard/fixes' },
      ]}
    >
      <div className="flex flex-col gap-10 pb-10">

        {/* Header */}
        <div className="flex flex-col gap-1.5 pb-5 border-b" style={{ borderColor: '#1B2430' }}>
          <p className="text-[10px] font-mono tracking-widest uppercase" style={{ color: '#FF7A18' }}>
            Step 6 of 7 · Deploy
          </p>
          <h1 className="text-2xl font-bold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
            Deploy
          </h1>
          <p className="text-sm" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            In this step, you'll push your project to GitHub and deploy it on Vercel.
          </p>
        </div>

        {/* ── Section 1: GitHub Setup ── */}
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 0.05 }}
        >
          <SectionHead icon={Github} title="Create a GitHub Repository" step="Part 1 of 3" />
          <GlassCard>
            <div className="flex flex-col gap-2.5">
              <CheckRow>
                Create a GitHub account if you don't have one
              </CheckRow>
              <CheckRow>
                Click <strong style={{ color: '#EDEFF2' }}>New repository</strong> (top-right <span style={{ color: '#FF7A18' }}>+</span> icon)
              </CheckRow>
              <CheckRow>
                Name it something like <code className="px-1.5 py-0.5 rounded text-xs" style={{ background: 'rgba(255,122,24,0.1)', color: '#FFB347' }}>org-website</code> — keep it lowercase, no spaces
              </CheckRow>
              <CheckRow>
                Leave all defaults, click <strong style={{ color: '#EDEFF2' }}>Create repository</strong>
              </CheckRow>
              <CheckRow>
                Copy the repo URL — it looks like <code className="text-xs" style={{ color: '#9AA4B2' }}>https://github.com/username/repo.git</code>
              </CheckRow>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <LinkBtn href="https://github.com/join">
                <Github size={12} />Create GitHub Account
              </LinkBtn>
              <LinkBtn href="https://github.com/new">
                <Plus size={12} />New Repository
              </LinkBtn>
            </div>
          </GlassCard>
        </motion.div>

        {/* ── Section 2: Push to GitHub ── */}
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 0.1 }}
        >
          <SectionHead icon={GitBranch} title="Push Your Code to GitHub" step="Part 2 of 3" />

          {/* Repo URL input */}
          <div className="mb-5">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
              style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
              Your GitHub Repository URL <span style={{ color: '#FF7A18' }}>*</span>
            </label>
            <input
              type="url"
              value={repoUrl}
              onChange={e => saveRepo(e.target.value)}
              placeholder="https://github.com/username/org-website.git"
              className="w-full px-4 py-3 text-sm outline-none transition-all duration-200"
              style={inputBase}
              onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.12)' }}
              onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }}
            />
            {repoUrl && (
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-[10px] mt-1 pl-1 flex items-center gap-1"
                style={{ color: '#34D399', fontFamily: "'DM Sans',system-ui" }}>
                <Check size={9} />URL saved — injected into command 6 below
              </motion.p>
            )}
          </div>

          {/* Commands */}
          <div className="flex flex-col gap-3">
            <CopyCommand
              command="git init"
              label="1 — Initialize git"
              helper="Run this once inside your project folder in VS Code terminal."
            />
            <CopyCommand
              command="git status"
              label="2 — Check files"
              helper="Confirms git can see your files. You should see a list of untracked files."
            />
            <CopyCommand
              command="git add ."
              label="3 — Stage all files"
              helper="The dot means 'add everything'. Make sure you're in the project root."
            />
            <CopyCommand
              command="git branch -M main"
              label="4 — Rename branch to main"
              helper="GitHub now uses 'main' as the default branch name."
            />
            <CopyCommand
              command={'git commit -m "Initial commit"'}
              label="5 — Create first commit"
              helper="Packages your files into a snapshot ready to push."
            />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                6 — Connect to your repo
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={remoteCmd}
                  initial={reduce ? {} : { opacity: 0.6 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <CopyCommand
                    command={remoteCmd}
                    mono={false}
                    helper={repoUrl ? `Using your repo: ${repoUrl}` : 'Paste your GitHub repo URL above — it will appear here.'}
                  />
                </motion.div>
              </AnimatePresence>
              {!repoUrl && (
                <div className="flex items-center gap-1.5 mt-1.5 px-1">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#FBBF24' }} />
                  <p className="text-[10px]" style={{ color: '#FBBF24', fontFamily: "'DM Sans',system-ui" }}>
                    Enter your repo URL above to auto-fill this command
                  </p>
                </div>
              )}
            </div>
            <CopyCommand
              command="git push -u origin main"
              label="7 — Push to GitHub"
              helper="This uploads your code. You may be prompted to log in to GitHub."
            />
          </div>

          {/* Terminal error callout */}
          <div className="flex items-start gap-3 mt-4 p-4 rounded-2xl border"
            style={{ background: 'rgba(251,191,36,0.05)', borderColor: 'rgba(251,191,36,0.2)' }}>
            <Terminal size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#FBBF24' }} />
            <div>
              <p className="text-xs font-semibold mb-0.5" style={{ color: '#FBBF24', fontFamily: "'Syne',system-ui" }}>
                Terminal error?
              </p>
              <p className="text-xs leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                Screenshot the red error text and paste it into ChatGPT: <em>"Fix this terminal error. Give me exact commands to run."</em>
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Section 3: Vercel ── */}
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 0.15 }}
        >
          <SectionHead icon={Globe} title="Deploy on Vercel" step="Part 3 of 3" />
          <GlassCard>
            <div className="flex flex-col gap-2.5">
              <CheckRow>
                Create a Vercel account (free) and log in
              </CheckRow>
              <CheckRow>
                Click <strong style={{ color: '#EDEFF2' }}>Add New Project</strong>
              </CheckRow>
              <CheckRow>
                Click <strong style={{ color: '#EDEFF2' }}>Import</strong> next to your GitHub repo
              </CheckRow>
              <CheckRow>
                Leave all settings as default and click <strong style={{ color: '#EDEFF2' }}>Deploy</strong>
              </CheckRow>
              <CheckRow>
                Wait ~60 seconds — Vercel will give you a live URL ending in <code className="text-xs" style={{ color: '#9AA4B2' }}>.vercel.app</code>
              </CheckRow>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <LinkBtn href="https://vercel.com/signup">
                <Globe size={12} />Create Vercel Account
              </LinkBtn>
              <LinkBtn href="https://vercel.com/new">
                <Plus size={12} />Import Project
              </LinkBtn>
            </div>
          </GlassCard>

          {/* Vercel URL input */}
          <div className="mt-5">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
              style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
              Paste Your Live Vercel URL
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={vercelUrl}
                onChange={e => saveVercel(e.target.value)}
                placeholder="https://your-site.vercel.app"
                className="flex-1 px-4 py-3 text-sm outline-none transition-all duration-200"
                style={inputBase}
                onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.12)' }}
                onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }}
              />
              <motion.a
                href={vercelValid ? vercelUrl : undefined}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={vercelValid ? { scale: 1.03 } : {}}
                whileTap={vercelValid ? { scale: 0.97 } : {}}
                className="flex items-center gap-1.5 px-4 py-3 rounded-xl border text-xs font-semibold transition-all duration-200 flex-shrink-0"
                style={vercelValid
                  ? { background: 'linear-gradient(135deg,#FF6A00,#FFB347)', border: 'none', color: 'white', cursor: 'pointer', fontFamily: "'DM Sans',system-ui" }
                  : { background: '#0E1218', borderColor: '#1B2430', color: '#3A4455', cursor: 'not-allowed', fontFamily: "'DM Sans',system-ui" }
                }
              >
                <ExternalLink size={12} />
                Test URL
              </motion.a>
            </div>
            {vercelValid && (
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-[10px] mt-1.5 pl-1 flex items-center gap-1"
                style={{ color: '#34D399', fontFamily: "'DM Sans',system-ui" }}>
                <Check size={9} />URL saved locally — click Test URL to verify it loads
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* ── Error cards ── */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            Something not right?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <ErrCard
              icon={Terminal}
              title="Terminal errors"
              instruction="Screenshot the red terminal text and paste into ChatGPT."
              msg="Fix this terminal error. Give me exact commands to run."
              accent="#FBBF24"
            />
            <ErrCard
              icon={Monitor}
              title="Site looks wrong after deploy"
              instruction="Screenshot the broken deployed page and paste into Claude."
              msg="My deployed site looks wrong. Fix it and re-output the full updated codebase (including .gitignore)."
              accent="#FF7A18"
            />
          </div>
        </div>

        {/* ── Completion gate ── */}
        <AnimatePresence mode="wait">
          {!confirmed ? (
            <motion.div key="gate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -6 }}>
              <p className="text-xs text-center mb-3" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                Once you see your site live on Vercel:
              </p>
              <motion.button
                type="button"
                onClick={confirm}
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
                I deployed on Vercel — site is live!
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
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold" style={{ color: '#34D399', fontFamily: "'Syne',system-ui" }}>
                  Site is live on Vercel 🎉
                </p>
                {vercelUrl && (
                  <a href={vercelUrl} target="_blank" rel="noopener noreferrer"
                    className="text-xs truncate flex items-center gap-1 mt-0.5 hover:opacity-80"
                    style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                    {vercelUrl}<ExternalLink size={9} />
                  </a>
                )}
              </div>
              <button type="button" onClick={unconfirm}
                className="ml-auto text-xs transition-opacity hover:opacity-60 flex-shrink-0"
                style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Nav ── */}
        <div className="flex flex-col gap-3 pt-5 border-t" style={{ borderColor: '#1B2430' }}>
          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              onClick={() => router.push('/dashboard/step/minor-changes')}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all hover:bg-white/5"
              style={{ borderColor: '#1B2430', color: '#9AA4B2', background: 'transparent', fontFamily: "'DM Sans',system-ui" }}
            >
              <ArrowLeft size={14} />Back
            </motion.button>

            <motion.button
              type="button"
              onClick={() => confirmed && router.push('/dashboard/step/domain')}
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
                  ? <><span>Continue → Domain</span><ArrowRight size={14} strokeWidth={2.2} /></>
                  : '✅ Deploy first to continue'}
              </span>
            </motion.button>
          </div>

          <div className="flex justify-center">
            <button type="button" onClick={() => router.push('/dashboard/fixes')}
              className="flex items-center gap-1.5 text-xs transition-opacity hover:opacity-70"
              style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              <Wrench size={11} />Go to Fixes<ExternalLink size={10} />
            </button>
          </div>
        </div>

      </div>
    </StepLayout>
  )
}

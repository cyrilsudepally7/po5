'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Copy, Check, ArrowLeft, CheckCircle2,
  ExternalLink, Terminal, Monitor, Camera, Wrench,
  Globe, ShieldCheck, ChevronRight, Plus, Star,
  PartyPopper, Heart
} from 'lucide-react'
import { StepLayout } from '@/components/StepLayout'

const ease = [0.22, 1, 0.36, 1]
const LS_DOMAIN    = 'plinthos_domain_name'
const LS_LIVE_URL  = 'plinthos_domain_live_url'
const LS_CONFIRMED = 'plinthos_domain_confirmed'
const LS_FEEDBACK  = 'plinthos_domain_feedback'
const LS_RATING    = 'plinthos_domain_rating'

// ─── Primitives ───────────────────────────────────────────────────

function SectionHead({ icon: Icon, step, title }: { icon: React.ElementType; step: string; title: string }) {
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

function CheckRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <ChevronRight size={13} className="flex-shrink-0 mt-0.5" style={{ color: '#FF7A18' }} />
      <p className="text-sm" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{children}</p>
    </div>
  )
}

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

function LinkBtn({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.a href={href} target="_blank" rel="noopener noreferrer"
      whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.97 }}
      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium"
      style={{ background: 'rgba(255,122,24,0.07)', borderColor: 'rgba(255,122,24,0.22)', color: '#FFB347', fontFamily: "'DM Sans',system-ui" }}>
      {children}<ExternalLink size={11} />
    </motion.a>
  )
}

function InlineCopy({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <motion.button type="button"
      onClick={async () => { await navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-mono transition-all"
      style={copied
        ? { background: 'rgba(52,211,153,0.1)', borderColor: 'rgba(52,211,153,0.3)', color: '#34D399' }
        : { background: 'rgba(255,255,255,0.04)', borderColor: '#1B2430', color: '#EDEFF2' }}>
      {value}
      <span className="ml-1 flex-shrink-0" style={{ color: copied ? '#34D399' : '#5A6478' }}>
        {copied ? <Check size={10} /> : <Copy size={10} />}
      </span>
    </motion.button>
  )
}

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
          style={{ background: '#07080A', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>"{msg}"</div>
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

function DnsRow({ type, host, value, ttl }: { type: string; host: string; value: string; ttl: string }) {
  const accentMap: Record<string, string> = { A: '#818CF8', CNAME: '#34D399' }
  const accent = accentMap[type] ?? '#FF7A18'
  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: '#1B2430' }}>
      <div className="flex items-center gap-2 px-4 py-2 border-b" style={{ background: '#07080A', borderColor: '#1B2430' }}>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}30`, fontFamily: 'monospace' }}>
          {type} Record
        </span>
      </div>
      <div className="p-4 grid grid-cols-3 gap-3" style={{ background: 'rgba(14,18,24,0.5)' }}>
        {[
          { label: 'Host', val: host },
          { label: 'Value', val: value },
          { label: 'TTL', val: ttl },
        ].map(({ label, val }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <p className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>{label}</p>
            <InlineCopy value={val} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Star rating ──────────────────────────────────────────────────

function StarRating({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map(n => (
        <motion.button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <Star
            size={28}
            fill={(hovered || value) >= n ? '#FF7A18' : 'none'}
            style={{ color: (hovered || value) >= n ? '#FF7A18' : '#2a3545', transition: 'color 0.15s, fill 0.15s' }}
          />
        </motion.button>
      ))}
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────

export default function DomainPage() {
  const router = useRouter()
  const reduce = useReducedMotion()

  const [domain, setDomain]       = useState('')
  const [liveUrl, setLiveUrl]     = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [feedback, setFeedback]   = useState('')
  const [rating, setRating]       = useState(0)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    try {
      setDomain(localStorage.getItem(LS_DOMAIN) ?? '')
      setLiveUrl(localStorage.getItem(LS_LIVE_URL) ?? '')
      setConfirmed(localStorage.getItem(LS_CONFIRMED) === '1')
      setFeedback(localStorage.getItem(LS_FEEDBACK) ?? '')
      setRating(Number(localStorage.getItem(LS_RATING) ?? 0))
    } catch {}
  }, [])

  function saveDomain(v: string)  { setDomain(v);  try { localStorage.setItem(LS_DOMAIN, v) } catch {} }
  function saveLiveUrl(v: string) { setLiveUrl(v); try { localStorage.setItem(LS_LIVE_URL, v) } catch {} }
  function saveRating(n: number)  { setRating(n);  try { localStorage.setItem(LS_RATING, String(n)) } catch {} }

  function doConfirm() {
    setConfirmed(true)
    try { localStorage.setItem(LS_CONFIRMED, '1') } catch {}
  }
  function doUnconfirm() {
    setConfirmed(false)
    try { localStorage.removeItem(LS_CONFIRMED) } catch {}
  }
  function submitFeedback() {
    try { localStorage.setItem(LS_FEEDBACK, feedback) } catch {}
    setSubmitted(true)
  }

  const urlValid = liveUrl.trim().startsWith('http')

  const inputStyle = {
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
        'Buy your domain on Namecheap',
        'Add the domain in Vercel',
        'Update DNS records',
        'Verify HTTPS is active',
      ]}
      helpfulLinks={[
        { label: 'Namecheap', href: 'https://namecheap.com' },
        { label: 'Vercel Domains', href: 'https://vercel.com/docs/projects/domains' },
        { label: 'Go to Fixes', href: '/dashboard/fixes' },
      ]}
    >
      <div className="flex flex-col gap-10 pb-10">

        {/* Header */}
        <div className="flex flex-col gap-1.5 pb-5 border-b" style={{ borderColor: '#1B2430' }}>
          <p className="text-[10px] font-mono tracking-widest uppercase" style={{ color: '#FF7A18' }}>
            Step 7 of 7 · Final Step
          </p>
          <h1 className="text-2xl font-bold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
            Connect Your Domain
          </h1>
          <p className="text-sm" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            In this step, you'll connect your real domain to your deployed site. This is the final step — you're almost done.
          </p>
        </div>

        {/* 1 — Buy domain */}
        <motion.div initial={reduce ? {} : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: 0.04 }}>
          <SectionHead icon={Globe} step="Part 1 of 4" title="Buy a Domain on Namecheap" />
          <GlassCard>
            <div className="flex flex-col gap-2.5">
              <CheckRow>Go to <strong style={{ color: '#EDEFF2' }}>namecheap.com</strong> and create a free account</CheckRow>
              <CheckRow>Search for your desired domain name (e.g. <code className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,122,24,0.1)', color: '#FFB347' }}>fla-utd.org</code>)</CheckRow>
              <CheckRow>Add to cart and complete purchase — <strong style={{ color: '#EDEFF2' }}>most .org domains are ~$10/yr</strong></CheckRow>
              <CheckRow>After purchase, go to <strong style={{ color: '#EDEFF2' }}>Domain List → Manage</strong> and keep this tab open</CheckRow>
            </div>
            <div className="pt-1">
              <LinkBtn href="https://namecheap.com"><Globe size={12} />Open Namecheap</LinkBtn>
            </div>
          </GlassCard>
          <div className="mt-4">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
              style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
              Your domain name
            </label>
            <input type="text" value={domain} onChange={e => saveDomain(e.target.value)}
              placeholder="fla-utd.org"
              className="w-full px-4 py-3 text-sm outline-none transition-all duration-200" style={inputStyle}
              onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.12)' }}
              onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }} />
            {domain && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-[10px] mt-1 pl-1 flex items-center gap-1" style={{ color: '#34D399', fontFamily: "'DM Sans',system-ui" }}>
                <Check size={9} />Domain saved
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* 2 — Add domain in Vercel */}
        <motion.div initial={reduce ? {} : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: 0.08 }}>
          <SectionHead icon={Plus} step="Part 2 of 4" title="Add Your Domain in Vercel" />
          <GlassCard>
            <div className="flex flex-col gap-2.5">
              <CheckRow>Open your <strong style={{ color: '#EDEFF2' }}>Vercel Dashboard</strong> and select your project</CheckRow>
              <CheckRow>Go to <strong style={{ color: '#EDEFF2' }}>Settings → Domains</strong></CheckRow>
              <CheckRow>
                Type in{domain ? <> <code className="text-xs mx-1 px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,122,24,0.1)', color: '#FFB347' }}>{domain}</code></> : ' your domain'} and click <strong style={{ color: '#EDEFF2' }}>Add</strong>
              </CheckRow>
              <CheckRow>Vercel will show you two DNS records to add — use the values in Part 3 below</CheckRow>
            </div>
            <div className="pt-1">
              <LinkBtn href="https://vercel.com/dashboard"><Globe size={12} />Open Vercel Dashboard</LinkBtn>
            </div>
          </GlassCard>
        </motion.div>

        {/* 3 — DNS records */}
        <motion.div initial={reduce ? {} : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: 0.12 }}>
          <SectionHead icon={ShieldCheck} step="Part 3 of 4" title="Update DNS Records in Namecheap" />
          <div className="flex flex-col gap-3 mb-4">
            <div className="px-4 py-3 rounded-2xl border text-sm"
              style={{ background: 'rgba(129,140,248,0.06)', borderColor: 'rgba(129,140,248,0.2)', color: '#A5B4FC', fontFamily: "'DM Sans',system-ui" }}>
              In Namecheap: <strong>Domain List → Manage → Advanced DNS</strong>. Delete any existing A or CNAME records first, then add the two below.
            </div>
            <DnsRow type="A" host="@" value="76.76.21.21" ttl="Automatic" />
            <DnsRow type="CNAME" host="www" value="cname.vercel-dns.com" ttl="Automatic" />
          </div>
          <GlassCard accent>
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.2)' }}>
                <ShieldCheck size={13} style={{ color: '#FBBF24' }} />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold" style={{ color: '#FBBF24', fontFamily: "'Syne',system-ui" }}>DNS propagation takes 5–30 minutes</p>
                <p className="text-xs leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                  After saving these records, Vercel will show a spinner. Wait a few minutes and refresh. If it's still pending after 30 min, double-check the values above were entered exactly.
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* 4 — Verify */}
        <motion.div initial={reduce ? {} : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: 0.16 }}>
          <SectionHead icon={CheckCircle2} step="Part 4 of 4" title="Verify HTTPS Is Active" />
          <GlassCard>
            <div className="flex flex-col gap-2.5">
              <CheckRow>In Vercel, wait for the domain status to show <strong style={{ color: '#34D399' }}>Valid Configuration</strong> with a green checkmark</CheckRow>
              <CheckRow>Vercel automatically provisions a free SSL certificate — no setup needed</CheckRow>
              <CheckRow>Open <strong style={{ color: '#EDEFF2' }}>https://</strong>{domain || 'yourdomain.com'} in a new tab and confirm the padlock icon appears</CheckRow>
              <CheckRow>Test both the <code className="text-xs" style={{ color: '#9AA4B2' }}>www</code> and non-www versions of the URL</CheckRow>
            </div>
          </GlassCard>
          <div className="mt-4">
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
              style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
              Your live domain URL
            </label>
            <div className="flex gap-2">
              <input type="url" value={liveUrl} onChange={e => saveLiveUrl(e.target.value)}
                placeholder="https://fla-utd.org"
                className="flex-1 px-4 py-3 text-sm outline-none transition-all duration-200" style={inputStyle}
                onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.12)' }}
                onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }} />
              <motion.a
                href={urlValid ? liveUrl : undefined}
                target="_blank" rel="noopener noreferrer"
                whileHover={urlValid ? { scale: 1.03 } : {}}
                whileTap={urlValid ? { scale: 0.97 } : {}}
                className="flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs font-semibold flex-shrink-0 transition-all duration-200"
                style={urlValid
                  ? { background: 'linear-gradient(135deg,#FF6A00,#FFB347)', color: 'white', cursor: 'pointer', fontFamily: "'DM Sans',system-ui" }
                  : { background: '#0E1218', border: '1px solid #1B2430', color: '#3A4455', cursor: 'not-allowed', fontFamily: "'DM Sans',system-ui" }
                }>
                <ExternalLink size={12} />Test Domain
              </motion.a>
            </div>
            {urlValid && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-[10px] mt-1.5 pl-1 flex items-center gap-1" style={{ color: '#34D399', fontFamily: "'DM Sans',system-ui" }}>
                <Check size={9} />URL saved — click Test Domain to verify it loads with HTTPS
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Error cards */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-4" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            Something not right?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <ErrCard icon={Terminal} title="DNS not connecting"
              instruction="Screenshot your DNS settings in Namecheap and paste into ChatGPT."
              msg="My domain is not connecting to Vercel. Here are my DNS settings."
              accent="#FBBF24" />
            <ErrCard icon={Monitor} title="Site broken on domain"
              instruction="Screenshot the broken page and paste into Claude."
              msg="My deployed domain looks broken. Fix and re-output full project."
              accent="#FF7A18" />
          </div>
        </div>

        {/* ── Completion gate ── */}
        <AnimatePresence mode="wait">
          {!confirmed ? (
            <motion.div key="gate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -6 }}>
              <p className="text-xs text-center mb-3" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                Once your domain loads with HTTPS:
              </p>
              <motion.button type="button" onClick={doConfirm}
                whileHover={reduce ? {} : { scale: 1.02, boxShadow: '0 0 32px rgba(52,211,153,0.22)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-semibold text-white"
                style={{ background: 'linear-gradient(135deg,#059669,#10B981)', border: '1px solid rgba(52,211,153,0.3)', boxShadow: '0 0 20px rgba(52,211,153,0.1)', fontFamily: "'Syne',system-ui" }}>
                <CheckCircle2 size={20} />My domain is live!
              </motion.button>
            </motion.div>
          ) : (
            <motion.div key="celebration"
              initial={reduce ? {} : { scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="flex flex-col gap-6"
            >
              {/* You're live banner */}
              <div className="relative overflow-hidden rounded-2xl border p-6 flex flex-col items-center gap-4 text-center"
                style={{ background: 'linear-gradient(135deg, rgba(5,150,105,0.12) 0%, rgba(16,185,129,0.06) 100%)', borderColor: 'rgba(52,211,153,0.25)' }}>
                {/* Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 rounded-full opacity-60"
                  style={{ background: 'linear-gradient(90deg, transparent, #34D399, transparent)' }} />

                <motion.div
                  animate={reduce ? {} : { rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(52,211,153,0.12)', border: '1px solid rgba(52,211,153,0.25)' }}>
                  <PartyPopper size={28} style={{ color: '#34D399' }} />
                </motion.div>

                <div>
                  <h2 className="text-xl font-bold mb-1" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
                    You're live. 🎉
                  </h2>
                  <p className="text-sm" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                    You just built and launched a real website for your org using AI.
                  </p>
                  {liveUrl && (
                    <a href={liveUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium transition-opacity hover:opacity-80"
                      style={{ color: '#34D399', fontFamily: "'DM Sans',system-ui" }}>
                      {liveUrl} <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  {['Built with AI', 'Deployed on Vercel', 'Custom Domain', 'HTTPS Active'].map(badge => (
                    <span key={badge} className="text-[10px] font-semibold px-3 py-1 rounded-full"
                      style={{ background: 'rgba(52,211,153,0.1)', color: '#34D399', border: '1px solid rgba(52,211,153,0.2)', fontFamily: "'DM Sans',system-ui" }}>
                      ✓ {badge}
                    </span>
                  ))}
                </div>

                <button type="button" onClick={doUnconfirm}
                  className="text-[10px] transition-opacity hover:opacity-60 mt-1"
                  style={{ color: '#3A4455', fontFamily: "'DM Sans',system-ui" }}>
                  undo confirmation
                </button>
              </div>

              {/* Feedback */}
              <div className="rounded-2xl border p-5 flex flex-col gap-5"
                style={{ background: 'rgba(14,18,24,0.7)', borderColor: '#1B2430' }}>
                <div className="flex items-center gap-2">
                  <Heart size={14} style={{ color: '#FF7A18' }} />
                  <p className="text-sm font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
                    How was your PlinthOS experience?
                  </p>
                </div>

                <div>
                  <p className="text-xs mb-3" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
                    Rate your overall experience
                  </p>
                  <StarRating value={rating} onChange={saveRating} />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wide"
                    style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
                    Any feedback or suggestions?
                  </label>
                  <textarea
                    value={feedback}
                    onChange={e => setFeedback(e.target.value)}
                    rows={4}
                    placeholder="What went well? What was confusing? What would you change?"
                    disabled={submitted}
                    className="w-full px-4 py-3 text-sm outline-none resize-none transition-all duration-200 rounded-xl border"
                    style={{
                      background: '#07080A', borderColor: '#1B2430', color: '#EDEFF2',
                      fontFamily: "'DM Sans',system-ui", opacity: submitted ? 0.5 : 1,
                    }}
                    onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.1)' }}
                    onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }}
                  />
                </div>

                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.button key="submit" type="button"
                      onClick={submitFeedback}
                      whileHover={reduce ? {} : { scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                      className="relative overflow-hidden flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white"
                      style={{ background: 'linear-gradient(135deg,#FF6A00,#FF7A18,#FFB347)', boxShadow: '0 0 24px rgba(255,106,0,0.22)', fontFamily: "'Syne',system-ui" }}>
                      <motion.span className="pointer-events-none absolute inset-0"
                        initial={{ x: '-100%' }} whileHover={{ x: '160%' }}
                        transition={{ duration: 0.55, ease }}
                        style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent)', width: '60%' }} />
                      <span className="relative z-10 flex items-center gap-2">
                        <Heart size={15} fill="white" />Submit Feedback
                      </span>
                    </motion.button>
                  ) : (
                    <motion.div key="thanks"
                      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-center gap-2 py-3 rounded-xl border"
                      style={{ background: 'rgba(52,211,153,0.06)', borderColor: 'rgba(52,211,153,0.2)' }}>
                      <CheckCircle2 size={16} style={{ color: '#34D399' }} />
                      <p className="text-sm font-semibold" style={{ color: '#34D399', fontFamily: "'Syne',system-ui" }}>
                        Thank you! Feedback saved.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Nav */}
        <div className="flex flex-col gap-3 pt-5 border-t" style={{ borderColor: '#1B2430' }}>
          <div className="flex items-center gap-3">
            <motion.button type="button" onClick={() => router.push('/dashboard/step/deploy')}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all hover:bg-white/5"
              style={{ borderColor: '#1B2430', color: '#9AA4B2', background: 'transparent', fontFamily: "'DM Sans',system-ui" }}>
              <ArrowLeft size={14} />Back
            </motion.button>

            <motion.a
              href={liveUrl && urlValid ? liveUrl : undefined}
              target="_blank" rel="noopener noreferrer"
              whileHover={confirmed && urlValid ? { scale: 1.02 } : {}}
              whileTap={confirmed && urlValid ? { scale: 0.97 } : {}}
              className="relative flex-1 overflow-hidden flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300"
              style={confirmed && urlValid
                ? { background: 'linear-gradient(135deg,#059669,#10B981)', boxShadow: '0 0 24px rgba(52,211,153,0.2)', fontFamily: "'Syne',system-ui", cursor: 'pointer' }
                : { background: '#0E1218', border: '1px solid #1B2430', color: '#3A4455', fontFamily: "'Syne',system-ui", cursor: 'not-allowed' }
              }>
              {confirmed && urlValid && (
                <motion.span className="pointer-events-none absolute inset-0"
                  initial={{ x: '-100%' }} whileHover={{ x: '160%' }}
                  transition={{ duration: 0.55, ease }}
                  style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent)', width: '60%' }} />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {confirmed && urlValid
                  ? <><Globe size={15} />View Your Live Site<ExternalLink size={13} /></>
                  : '✅ Confirm your domain is live first'
                }
              </span>
            </motion.a>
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

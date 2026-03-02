'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, ArrowLeft, Check, Plus, Trash2, Upload, X,
  ExternalLink, ChevronDown, AlertCircle, Save, Play, CheckCircle2
} from 'lucide-react'
import { stepContent } from '@/lib/stepContent'
import { StepLayout } from '@/components/StepLayout'
import { setOrgFormData } from '@/lib/storage'

const ease = [0.22, 1, 0.36, 1]
const STORAGE_KEY = 'plinthos_org_form'

// ─── Types ────────────────────────────────────────────────────────
interface TeamMember { id: string; name: string; major: string; role: string; email: string; picture: string }
interface SponsorTier { id: string; tierName: string; price: string; benefits: string }
interface CompLink { id: string; url: string }

interface FormData {
  // Step A
  pages: { sponsorships: boolean; competitions: boolean }
  ctaLabel: string; ctaLink: string
  // Step B
  orgName: string; logoFile: string; orgTheme: string; tagline: string; heroBg: string
  primaryColor: string; secondaryColor: string; accentColor: string
  // Step C
  instagram: string; joinLink: string; orgEmail: string; groupme: string; linkedin: string
  // Step D
  slideshowFiles: string[]; missionStatement: string; careerLogos: string[]
  activeMembers: string; yearsFounded: string; eventsPerSemester: string
  // Step E
  team: TeamMember[]
  // Step F
  membershipType: 'paid' | 'free' | ''; membershipPrice: string; membershipBenefits: string
  // Step G
  sponsorTiers: SponsorTier[]; previousSponsors: string[]; competitionLinks: CompLink[]
  // Step D extended
  pillars: { id: string; title: string; description: string }[]
  generatePillars: boolean
  missionGenerateAI: boolean
}

const defaultForm: FormData = {
  pages: { sponsorships: false, competitions: false },
  ctaLabel: '',
  ctaLink: '',
  orgName: '',
  logoFile: '',
  orgTheme: '',
  tagline: '',
  primaryColor: '',
  secondaryColor: '',
  accentColor: '',
  heroBg: '',
  instagram: '',
  joinLink: '',
  orgEmail: '',
  groupme: '',
  linkedin: '',
  slideshowFiles: [],
  missionStatement: '',
  careerLogos: [],
  activeMembers: '',
  yearsFounded: '',
  eventsPerSemester: '',
  team: [
    { id: 't1', name: '', major: '', role: '', email: '', picture: '' },
  ],
  membershipType: '',
  membershipPrice: '',
  membershipBenefits: '',
  sponsorTiers: [],
  previousSponsors: [],
  competitionLinks: [],
  pillars: [
    { id: 'p1', title: '', description: '' },
    { id: 'p2', title: '', description: '' },
    { id: 'p3', title: '', description: '' },
  ],
  generatePillars: false,
  missionGenerateAI: false,
}

function uid() { return Math.random().toString(36).slice(2, 9) }

// ─── Small UI primitives ──────────────────────────────────────────
function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
      {children}{required && <span style={{ color: '#FF7A18' }}> *</span>}
    </label>
  )
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null
  return (
    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-1 mt-1 text-xs" style={{ color: '#F87171' }}>
      <AlertCircle size={11} />{msg}
    </motion.p>
  )
}

function Input({ value, onChange, placeholder, type = 'text', disabled }: {
  value: string; onChange: (v: string) => void; placeholder?: string; type?: string; disabled?: boolean
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all duration-200"
      style={{
        background: '#07080A', border: '1px solid #1B2430', color: '#EDEFF2',
        fontFamily: "'DM Sans',system-ui",
      }}
      onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.12)' }}
      onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }}
    />
  )
}

function Textarea({ value, onChange, placeholder, rows = 3 }: {
  value: string; onChange: (v: string) => void; placeholder?: string; rows?: number
}) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
      style={{ background: '#07080A', border: '1px solid #1B2430', color: '#EDEFF2', fontFamily: "'DM Sans',system-ui" }}
      onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.12)' }}
      onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }}
    />
  )
}

function Select({ value, onChange, options, placeholder }: {
  value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; placeholder?: string
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none appearance-none transition-all duration-200"
        style={{
          background: '#07080A', border: '1px solid #1B2430',
          color: value ? '#EDEFF2' : '#5A6478', fontFamily: "'DM Sans',system-ui"
        }}
        onFocus={e => { e.currentTarget.style.borderColor = '#FF7A18'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,24,0.12)' }}
        onBlur={e => { e.currentTarget.style.borderColor = '#1B2430'; e.currentTarget.style.boxShadow = 'none' }}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#5A6478' }} />
    </div>
  )
}

function Toggle({ checked, onChange, label, locked }: { checked: boolean; onChange: (v: boolean) => void; label: string; locked?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => !locked && onChange(!checked)}
      className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border transition-all duration-200 text-left"
      style={{
        background: checked ? 'rgba(255,122,24,0.08)' : 'rgba(255,255,255,0.02)',
        borderColor: checked ? 'rgba(255,122,24,0.3)' : '#1B2430',
        cursor: locked ? 'default' : 'pointer',
      }}
    >
      <div
        className="flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200"
        style={{ background: checked ? '#FF7A18' : 'transparent', borderColor: checked ? '#FF7A18' : '#2a3545' }}
      >
        {checked && <Check size={11} color="white" strokeWidth={3} />}
      </div>
      <span className="text-sm" style={{ color: checked ? '#EDEFF2' : '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{label}</span>
      {locked && <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,122,24,0.1)', color: '#FF7A18', fontFamily: "'DM Sans',system-ui" }}>Required</span>}
    </button>
  )
}

function DropZone({ label, value, onChange, multiple, accept, minFiles, maxFiles }: {
  label: string; value: string | string[]; onChange: (v: string | string[]) => void
  multiple?: boolean; accept?: string; minFiles?: number; maxFiles?: number
}) {
  const ref = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const files = Array.isArray(value) ? value : value ? [value] : []

  const processFiles = (fileList: FileList | null) => {
    if (!fileList) return
    const selected = Array.from(fileList).map(f => f.name)
    if (multiple) {
      const combined = Array.from(new Set([...files, ...selected])).slice(0, maxFiles || 999)
      onChange(combined)
    } else {
      onChange(selected[0] || '')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files)
    e.target.value = ''
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    processFiles(e.dataTransfer.files)
  }

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setDragging(true) }
  const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); setDragging(false) }

  const remove = (name: string) => {
    if (multiple) onChange(files.filter(f => f !== name))
    else onChange('')
  }

  return (
    <div>
      <input ref={ref} type="file" multiple={multiple} accept={accept} className="hidden" onChange={handleChange} />
      <motion.div
        onClick={() => ref.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        animate={{ borderColor: dragging ? '#FF7A18' : '#1B2430', background: dragging ? 'rgba(255,122,24,0.06)' : 'rgba(255,255,255,0.01)' }}
        whileHover={{ borderColor: '#FF7A18' }}
        className="w-full border-2 border-dashed rounded-xl p-5 flex flex-col items-center gap-2 cursor-pointer transition-colors duration-200"
        style={{ borderColor: '#1B2430', background: 'rgba(255,255,255,0.01)' }}
      >
        <motion.div
          animate={{ scale: dragging ? 1.15 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: dragging ? 'rgba(255,122,24,0.2)' : 'rgba(255,122,24,0.1)' }}
        >
          <Upload size={16} style={{ color: '#FF7A18' }} />
        </motion.div>
        <div className="text-center">
          <p className="text-sm font-medium" style={{ color: '#EDEFF2', fontFamily: "\'DM Sans\',system-ui" }}>{label}</p>
          <p className="text-xs mt-0.5" style={{ color: '#5A6478', fontFamily: "\'DM Sans\',system-ui" }}>
            {dragging ? 'Drop to upload' : 'Drag & drop or click to browse'}{minFiles ? ` · min ${minFiles}` : ''}{maxFiles ? `, max ${maxFiles}` : ''}
          </p>
        </div>
      </motion.div>
      {files.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {files.map(f => (
            <div key={f} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs" style={{ background: 'rgba(255,122,24,0.08)', border: '1px solid rgba(255,122,24,0.2)', color: '#FFB347', fontFamily: "\'DM Sans\',system-ui" }}>
              <span className="max-w-[140px] truncate">{f}</span>
              <button type="button" onClick={(e) => { e.stopPropagation(); remove(f) }}><X size={10} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}


// ─── LogoColorExtractor ───────────────────────────────────────────
function LogoColorExtractor({ onColorsExtracted }: {
  onColorsExtracted: (primary: string, secondary: string, accent: string) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [extractedColors, setExtractedColors] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const hexFromRgb = (r: number, g: number, b: number) =>
    '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')

  const extractColors = (file: File) => {
    setLoading(true)
    const url = URL.createObjectURL(file)
    setPreview(url)
    const img = new window.Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      canvas.width = 100
      canvas.height = 100
      ctx.drawImage(img, 0, 0, 100, 100)
      const data = ctx.getImageData(0, 0, 100, 100).data
      const colorMap: Record<string, number> = {}
      for (let i = 0; i < data.length; i += 16) {
        const r = Math.round(data[i] / 32) * 32
        const g = Math.round(data[i + 1] / 32) * 32
        const b = Math.round(data[i + 2] / 32) * 32
        const a = data[i + 3]
        if (a < 128) continue
        if (r > 230 && g > 230 && b > 230) continue
        if (r < 20 && g < 20 && b < 20) continue
        const hex = hexFromRgb(r, g, b)
        colorMap[hex] = (colorMap[hex] || 0) + 1
      }
      const sorted = Object.entries(colorMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(e => e[0])
      setExtractedColors(sorted)
      if (sorted[0]) onColorsExtracted(sorted[0], sorted[1] || sorted[0], sorted[2] || sorted[0])
      setLoading(false)
      URL.revokeObjectURL(url)
    }
    img.src = url
  }

  const handleFile = (f: File | undefined) => { if (f) extractColors(f) }

  return (
    <div className="flex flex-col gap-3">
      <canvas ref={canvasRef} className="hidden" />

      {/* Drop zone */}
      <motion.div
        onClick={() => inputRef.current?.click()}
        onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]) }}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        animate={{
          borderColor: dragging ? '#FF7A18' : '#1B2430',
          background: dragging ? 'rgba(255,122,24,0.06)' : 'rgba(255,255,255,0.01)',
        }}
        className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed cursor-pointer"
        style={{ borderColor: '#1B2430' }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg,.webp,.svg"
          className="hidden"
          onChange={e => handleFile(e.target.files?.[0])}
        />
        {preview ? (
          <img
            src={preview}
            alt="logo preview"
            className="w-10 h-10 rounded-lg object-contain flex-shrink-0"
            style={{ background: '#07080A', border: '1px solid #1B2430' }}
          />
        ) : (
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(255,122,24,0.1)' }}>
            <Upload size={16} style={{ color: '#FF7A18' }} />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium" style={{ color: '#EDEFF2', fontFamily: "'DM Sans',system-ui" }}>
            {preview ? 'Logo uploaded — colors extracted below' : 'Drop your logo to extract brand colors'}
          </p>
          <p className="text-[10px] mt-0.5" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            PNG, SVG, JPG · Works best with a transparent or solid background
          </p>
        </div>
        {loading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="flex-shrink-0"
          >
            <Upload size={14} style={{ color: '#FF7A18' }} />
          </motion.div>
        )}
      </motion.div>

      {/* Extracted swatches */}
      <AnimatePresence>
        {extractedColors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-2"
          >
            <p className="text-[10px] uppercase tracking-widest font-semibold"
              style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Extracted colors — auto-assigned, adjust below if needed
            </p>
            <div className="flex flex-wrap gap-2">
              {extractedColors.map((hex, i) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => {
                    if (i === 0) onColorsExtracted(hex, extractedColors[1] || hex, extractedColors[2] || hex)
                    else if (i === 1) onColorsExtracted(extractedColors[0] || hex, hex, extractedColors[2] || hex)
                    else onColorsExtracted(extractedColors[0] || hex, extractedColors[1] || hex, hex)
                  }}
                  title={`Click to use ${hex}`}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[10px] font-mono transition-all hover:border-orange-500/40"
                  style={{ background: 'rgba(255,255,255,0.03)', borderColor: '#1B2430', color: '#9AA4B2' }}
                >
                  <div className="w-3.5 h-3.5 rounded flex-shrink-0"
                    style={{ background: hex, border: '1px solid rgba(255,255,255,0.1)' }} />
                  {hex}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Modal ────────────────────────────────────────────────────────
function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }} />
          <motion.div
            className="relative w-full max-w-lg rounded-[18px] border p-6 flex flex-col gap-4"
            style={{ background: '#0E1218', borderColor: '#1B2430', boxShadow: '0 24px 80px rgba(0,0,0,0.7)' }}
            initial={{ scale: 0.95, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 8, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>{title}</h3>
              <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10" style={{ color: '#9AA4B2' }}><X size={14} /></button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Step components ──────────────────────────────────────────────
function StepA({ data, onChange, errors }: { data: FormData; onChange: (k: keyof FormData, v: unknown) => void; errors: Record<string, string> }) {
  const requiredPages = ['Homepage', 'About', 'Team', 'Membership', 'Events']
  return (
    <div className="flex flex-col gap-5">
      <div>
        <Label>Pages to include</Label>
        <div className="flex flex-col gap-2">
          {requiredPages.map(p => <Toggle key={p} checked locked label={p} onChange={() => {}} />)}
          <Toggle checked={data.pages.sponsorships} label="Sponsorships (Optional)" onChange={v => onChange('pages', { ...data.pages, sponsorships: v })} />
          <Toggle checked={data.pages.competitions} label="Competitions (Optional)" onChange={v => onChange('pages', { ...data.pages, competitions: v })} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label required>Join / CTA Button Label</Label>
          <Input value={data.ctaLabel} onChange={v => onChange('ctaLabel', v)} placeholder="e.g. Join SSB" />
          <FieldError msg={errors.ctaLabel} />
        </div>
        <div>
          <Label required>Join / CTA Link</Label>
          <Input value={data.ctaLink} onChange={v => onChange('ctaLink', v)} placeholder="https://..." type="url" />
          <FieldError msg={errors.ctaLink} />
        </div>
      </div>
    </div>
  )
}

function StepB({ data, onChange, errors }: { data: FormData; onChange: (k: keyof FormData, v: unknown) => void; errors: Record<string, string> }) {
  const [logoModal, setLogoModal] = useState(false)
  const [themeModal, setThemeModal] = useState(false)
  return (
    <div className="flex flex-col gap-5">
      <div>
        <Label required>Organization Name</Label>
        <Input value={data.orgName} onChange={v => onChange('orgName', v)} placeholder="Society for Sustainable Business" />
        <FieldError msg={errors.orgName} />
      </div>
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <Label required>Logo Upload</Label>
          <button type="button" onClick={() => setLogoModal(true)} className="flex items-center gap-1 text-xs" style={{ color: '#FF7A18', fontFamily: "'DM Sans',system-ui" }}>
            <ExternalLink size={11} />Logo formatting instructions
          </button>
        </div>
        <DropZone label="Upload logo (PNG/SVG preferred)" value={data.logoFile} onChange={v => onChange('logoFile', v)} accept=".png,.svg,.jpg,.webp" />
        <FieldError msg={errors.logoFile} />
      </div>
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <Label required>Org Theme</Label>
          <button type="button" onClick={() => setThemeModal(true)} className="flex items-center gap-1 text-xs" style={{ color: '#FF7A18', fontFamily: "'DM Sans',system-ui" }}>
            <ExternalLink size={11} />See theme examples
          </button>
        </div>
        <Select
          value={data.orgTheme}
          onChange={v => onChange('orgTheme', v)}
          placeholder="Select a theme…"
          options={[
            { value: 'techy', label: '⚡ Techy — Bold, dark, futuristic' },
            { value: 'community', label: '🤝 Community — Warm, friendly, open' },
            { value: 'professional', label: '💼 Professional — Clean, corporate, trustworthy' },
            { value: 'academic', label: '🎓 Academic — Scholarly, structured, refined' },
          ]}
        />
        <FieldError msg={errors.orgTheme} />
      </div>
      {/* ── Color palette ── */}
      <div className="flex flex-col gap-4 p-4 rounded-2xl border" style={{ background: 'rgba(255,122,24,0.03)', borderColor: 'rgba(255,122,24,0.12)' }}>
        <div className="flex items-center gap-2">
          <div className="w-1 h-4 rounded-full" style={{ background: 'linear-gradient(180deg,#FF6A00,#FFB347)' }} />
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#9AA4B2', fontFamily: "\'DM Sans\',system-ui" }}>Site Color Palette</p>
        </div>
        <p className="text-xs" style={{ color: '#5A6478', fontFamily: "\'DM Sans\',system-ui" }}>
          Drop your logo below and we&apos;ll extract your brand colors automatically — or pick them manually.
        </p>
        <LogoColorExtractor
          onColorsExtracted={(primary, secondary, accent) => {
            onChange('primaryColor', primary)
            onChange('secondaryColor', secondary)
            onChange('accentColor', accent)
          }}
        />
        <div className="grid grid-cols-1 gap-4">
          {[
            {
              key: 'primaryColor' as keyof FormData,
              label: 'Primary Color',
              desc: 'Used for buttons, headings, hero section, and CTAs.',
              placeholder: '#1E3A8A',
              example: 'e.g. deep blue, maroon, forest green',
            },
            {
              key: 'secondaryColor' as keyof FormData,
              label: 'Secondary Color',
              desc: 'Used for backgrounds, cards, and section fills.',
              placeholder: '#F8FAFC',
              example: 'e.g. off-white, light gray, cream',
            },
            {
              key: 'accentColor' as keyof FormData,
              label: 'Accent / Highlight Color',
              desc: 'Used for badges, tags, hover states, and small highlights.',
              placeholder: '#F59E0B',
              example: 'e.g. gold, orange, teal',
            },
          ].map(({ key, label, desc, placeholder, example }) => (
            <div key={key as string} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label>{label}</Label>
                {(data[key] as string) && (
                  <div className="flex items-center gap-2">
                    <div
                      className="w-5 h-5 rounded-md border"
                      style={{ background: data[key] as string, borderColor: '#1B2430' }}
                    />
                    <span className="text-xs font-mono" style={{ color: '#9AA4B2' }}>{data[key] as string}</span>
                  </div>
                )}
              </div>
              <p className="text-xs" style={{ color: '#5A6478', fontFamily: "\'DM Sans\',system-ui" }}>{desc}</p>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={(data[key] as string) || '#000000'}
                  onChange={e => onChange(key, e.target.value)}
                  className="flex-shrink-0 h-10 w-12 rounded-lg cursor-pointer border"
                  style={{ background: 'transparent', borderColor: '#1B2430', padding: '2px' }}
                  title={`Pick ${label}`}
                />
                <Input
                  value={data[key] as string}
                  onChange={v => onChange(key, v)}
                  placeholder={placeholder}
                />
              </div>
              <p className="text-[10px]" style={{ color: '#5A6478', fontFamily: "\'DM Sans\',system-ui" }}>💡 {example}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Label required>Tagline</Label>
        <Input value={data.tagline} onChange={v => onChange('tagline', v)} placeholder="Building a better tomorrow through sustainable action." />
        <FieldError msg={errors.tagline} />
      </div>
      <div>
        <Label required>Hero Background Image</Label>
        <DropZone label="Upload hero image (JPG/PNG, wide format)" value={data.heroBg} onChange={v => onChange('heroBg', v as string)} accept=".jpg,.jpeg,.png,.webp" />
        <FieldError msg={errors.heroBg} />
      </div>

      {/* Modals */}
      <Modal open={logoModal} onClose={() => setLogoModal(false)} title="Logo Formatting Instructions">
        <div className="rounded-xl overflow-hidden" style={{ aspectRatio: '16/9', background: '#07080A' }}>
          <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" className="w-full h-full" allow="autoplay" title="Logo formatting guide" />
        </div>
        <ul className="flex flex-col gap-2 text-sm" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
          <li className="flex gap-2"><span style={{ color: '#FF7A18' }}>•</span> Use PNG or SVG with transparent background</li>
          <li className="flex gap-2"><span style={{ color: '#FF7A18' }}>•</span> Minimum 400×400px, square or horizontal</li>
          <li className="flex gap-2"><span style={{ color: '#FF7A18' }}>•</span> Avoid white or light backgrounds</li>
        </ul>
      </Modal>
      <Modal open={themeModal} onClose={() => setThemeModal(false)} title="Theme Examples">
        <p className="text-sm" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>Browse our example portfolio to see each theme in action:</p>
        <a href="https://plinthos.com/themes" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all"
          style={{ background: 'rgba(255,122,24,0.08)', borderColor: 'rgba(255,122,24,0.2)', color: '#FFB347', fontFamily: "'DM Sans',system-ui" }}>
          <ExternalLink size={14} /> View theme portfolio →
        </a>
        <div className="grid grid-cols-2 gap-2">
          {['Techy', 'Community', 'Professional', 'Academic'].map(t => (
            <div key={t} className="rounded-xl p-3 border flex items-center gap-2" style={{ background: '#07080A', borderColor: '#1B2430' }}>
              <div className="w-8 h-8 rounded-lg" style={{ background: 'linear-gradient(135deg, #FF6A00, #FFB347)' }} />
              <span className="text-xs font-medium" style={{ color: '#EDEFF2', fontFamily: "'DM Sans',system-ui" }}>{t}</span>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  )
}

function StepC({ data, onChange, errors }: { data: FormData; onChange: (k: keyof FormData, v: unknown) => void; errors: Record<string, string> }) {
  return (
    <div className="flex flex-col gap-5">
      {[
        { key: 'instagram', label: 'Instagram Link', placeholder: 'https://instagram.com/your_org', required: true, type: 'url' },
        { key: 'joinLink', label: 'Join Link', placeholder: 'https://...', required: true, type: 'url' },
        { key: 'orgEmail', label: 'Organization Email', placeholder: 'hello@yourorg.com', required: true, type: 'email' },
        { key: 'groupme', label: 'GroupMe Link (Optional)', placeholder: 'https://groupme.com/...', required: false, type: 'url' },
        { key: 'linkedin', label: 'LinkedIn Link (Optional)', placeholder: 'https://linkedin.com/company/...', required: false, type: 'url' },
      ].map(f => (
        <div key={f.key}>
          <Label required={f.required}>{f.label}</Label>
          <Input
            value={(data[f.key as keyof FormData] as string) ?? ''}
            onChange={v => onChange(f.key as keyof FormData, v)}
            placeholder={f.placeholder}
            type={f.type}
          />
          <FieldError msg={errors[f.key]} />
        </div>
      ))}
    </div>
  )
}

function StepD({ data, onChange, errors }: { data: FormData; onChange: (k: keyof FormData, v: unknown) => void; errors: Record<string, string> }) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <Label required>Slideshow Images (3–6 photos)</Label>
        <DropZone label="Upload slideshow images" value={data.slideshowFiles} onChange={v => onChange('slideshowFiles', v)} multiple accept=".jpg,.jpeg,.png,.webp" minFiles={3} maxFiles={6} />
        <FieldError msg={errors.slideshowFiles} />
      </div>
      <div>
        <Label>"Where Our Members Go" — Career Logos (Optional)</Label>
        <DropZone label="Upload company logos (PNG/SVG)" value={data.careerLogos} onChange={v => onChange('careerLogos', v)} multiple accept=".png,.svg,.jpg,.webp" />
      </div>
      <div>
        <Label>Stats (Optional)</Label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { key: 'activeMembers', placeholder: 'Active Members', hint: 'e.g. 200' },
            { key: 'yearsFounded', placeholder: 'Years Founded', hint: 'e.g. 10' },
            { key: 'eventsPerSemester', placeholder: 'Events / Semester', hint: 'e.g. 7' },
          ].map(s => (
            <div key={s.key}>
              <Input
                value={(data[s.key as keyof FormData] as string) ?? ''}
                onChange={v => onChange(s.key as keyof FormData, v)}
                placeholder={s.hint}
                type="number"
              />
              <p className="text-[10px] mt-1" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>{s.placeholder}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pillars */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label>Org Pillars (3 core values)</Label>
          <button
            type="button"
            onClick={() => onChange('generatePillars', !data.generatePillars)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all"
            style={{ background: data.generatePillars ? 'rgba(255,122,24,0.08)' : 'transparent', borderColor: data.generatePillars ? 'rgba(255,122,24,0.3)' : '#1B2430', color: data.generatePillars ? '#FFB347' : '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}
          >
            <div className="w-3.5 h-3.5 rounded-sm border flex items-center justify-center" style={{ borderColor: data.generatePillars ? '#FF7A18' : '#3A4455', background: data.generatePillars ? '#FF7A18' : 'transparent' }}>
              {data.generatePillars && <Check size={9} color="white" strokeWidth={3} />}
            </div>
            Generate for me
          </button>
        </div>
        {!data.generatePillars ? (
          <div className="flex flex-col gap-3">
            {(data.pillars || []).map((pillar, i) => (
              <div key={pillar.id} className="rounded-xl border p-4 flex flex-col gap-3" style={{ background: 'rgba(14,18,24,0.5)', borderColor: '#1B2430' }}>
                <span className="text-[10px] font-mono" style={{ color: '#FF7A18' }}>Pillar {i + 1}</span>
                <Input value={pillar.title} onChange={v => onChange('pillars', (data.pillars || []).map(p => p.id === pillar.id ? { ...p, title: v } : p))} placeholder={['Networking', 'Education', 'Leadership'][i] || 'Title'} />
                <Textarea value={pillar.description} onChange={v => onChange('pillars', (data.pillars || []).map(p => p.id === pillar.id ? { ...p, description: v } : p))} placeholder="Brief description of this pillar…" rows={2} />
              </div>
            ))}
          </div>
        ) : (
          <div className="px-4 py-3 rounded-xl border text-sm" style={{ background: 'rgba(255,122,24,0.05)', borderColor: 'rgba(255,122,24,0.2)', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
            Claude will generate 3–4 compelling pillars based on your org name, mission, and theme.
          </div>
        )}
      </div>

      {/* Mission AI toggle */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <Label required>Mission Statement</Label>
          <button
            type="button"
            onClick={() => onChange('missionGenerateAI', !data.missionGenerateAI)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all"
            style={{ background: data.missionGenerateAI ? 'rgba(255,122,24,0.08)' : 'transparent', borderColor: data.missionGenerateAI ? 'rgba(255,122,24,0.3)' : '#1B2430', color: data.missionGenerateAI ? '#FFB347' : '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}
          >
            <div className="w-3.5 h-3.5 rounded-sm border flex items-center justify-center" style={{ borderColor: data.missionGenerateAI ? '#FF7A18' : '#3A4455', background: data.missionGenerateAI ? '#FF7A18' : 'transparent' }}>
              {data.missionGenerateAI && <Check size={9} color="white" strokeWidth={3} />}
            </div>
            Generate for me
          </button>
        </div>
        {!data.missionGenerateAI && (
          <>
            <Textarea value={data.missionStatement} onChange={v => onChange('missionStatement', v)} placeholder="Our mission is to empower students by providing real-world finance experience…" rows={4} />
            <FieldError msg={errors.missionStatement} />
          </>
        )}
        {data.missionGenerateAI && (
          <div className="px-4 py-3 rounded-xl border text-sm" style={{ background: 'rgba(255,122,24,0.05)', borderColor: 'rgba(255,122,24,0.2)', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
            Claude will write your mission statement based on your org name and theme.
          </div>
        )}
      </div>
    </div>
  )
}

function StepE({ data, onChange }: { data: FormData; onChange: (k: keyof FormData, v: unknown) => void }) {
  const updateMember = (id: string, field: keyof TeamMember, value: string) => {
    onChange('team', data.team.map(m => m.id === id ? { ...m, [field]: value } : m))
  }
  const addMember = () => onChange('team', [...data.team, { id: uid(), name: '', major: '', role: '', email: '', picture: '' }])
  const removeMember = (id: string) => { if (data.team.length > 1) onChange('team', data.team.filter(m => m.id !== id)) }

  return (
    <div className="flex flex-col gap-4">
      <AnimatePresence initial={false}>
        {data.team.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.3, ease }}
            className="rounded-xl border p-4 flex flex-col gap-3"
            style={{ background: 'rgba(14,18,24,0.6)', borderColor: '#1B2430' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono" style={{ color: '#FF7A18' }}>Member {i + 1}</span>
              {data.team.length > 1 && (
                <button type="button" onClick={() => removeMember(member.id)} className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors hover:bg-red-500/10" style={{ color: '#F87171' }}>
                  <Trash2 size={12} />
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label required>Name</Label>
                <Input value={member.name} onChange={v => updateMember(member.id, 'name', v)} placeholder="Alex Johnson" />
              </div>
              <div>
                <Label required>Role</Label>
                <Input value={member.role} onChange={v => updateMember(member.id, 'role', v)} placeholder="President" />
              </div>
              <div>
                <Label>Major</Label>
                <Input value={member.major} onChange={v => updateMember(member.id, 'major', v)} placeholder="Finance & Economics" />
              </div>
              <div>
                <Label>Email</Label>
                <Input value={member.email} onChange={v => updateMember(member.id, 'email', v)} placeholder="alex@utdallas.edu" type="email" />
              </div>
            </div>
            <div>
              <Label>Professional Photo (Optional)</Label>
              <DropZone label="Upload headshot" value={member.picture} onChange={v => updateMember(member.id, 'picture', v as string)} accept=".jpg,.jpeg,.png,.webp" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={addMember}
        whileHover={{ borderColor: '#FF7A18' }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed text-sm font-medium transition-colors duration-200"
        style={{ borderColor: '#1B2430', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}
      >
        <Plus size={14} style={{ color: '#FF7A18' }} /> Add Team Member
      </motion.button>
    </div>
  )
}

function StepF({ data, onChange, errors }: { data: FormData; onChange: (k: keyof FormData, v: unknown) => void; errors: Record<string, string> }) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <Label required>Membership Type</Label>
        <div className="flex flex-col gap-2 mt-1">
          {[{ value: 'free', label: 'Free — Anyone can join for free' }, { value: 'paid', label: 'Paid — Members pay a fee to join' }].map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange('membershipType', opt.value)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 text-left"
              style={{
                background: data.membershipType === opt.value ? 'rgba(255,122,24,0.08)' : 'rgba(255,255,255,0.02)',
                borderColor: data.membershipType === opt.value ? 'rgba(255,122,24,0.3)' : '#1B2430',
              }}
            >
              <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                style={{ borderColor: data.membershipType === opt.value ? '#FF7A18' : '#2a3545' }}>
                {data.membershipType === opt.value && <div className="w-2 h-2 rounded-full" style={{ background: '#FF7A18' }} />}
              </div>
              <span className="text-sm" style={{ color: data.membershipType === opt.value ? '#EDEFF2' : '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>{opt.label}</span>
            </button>
          ))}
        </div>
        <FieldError msg={errors.membershipType} />
      </div>

      <AnimatePresence>
        {data.membershipType === 'paid' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden flex flex-col gap-4"
          >
            <div>
              <Label required>Membership Price ($)</Label>
              <Input value={data.membershipPrice} onChange={v => onChange('membershipPrice', v)} placeholder="25" type="number" />
              <FieldError msg={errors.membershipPrice} />
            </div>
            <div>
              <Label required>What members get</Label>
              <Textarea value={data.membershipBenefits} onChange={v => onChange('membershipBenefits', v)} placeholder="Access to all workshops, networking events, LinkedIn badge, mentorship program…" rows={4} />
              <FieldError msg={errors.membershipBenefits} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function StepG({ data, onChange }: { data: FormData; onChange: (k: keyof FormData, v: unknown) => void }) {
  const updateTier = (id: string, field: keyof SponsorTier, value: string) => {
    onChange('sponsorTiers', data.sponsorTiers.map(t => t.id === id ? { ...t, [field]: value } : t))
  }
  const addTier = () => onChange('sponsorTiers', [...data.sponsorTiers, { id: uid(), tierName: '', price: '', benefits: '' }])
  const removeTier = (id: string) => { if (data.sponsorTiers.length > 1) onChange('sponsorTiers', data.sponsorTiers.filter(t => t.id !== id)) }

  const updateCompLink = (id: string, url: string) => onChange('competitionLinks', data.competitionLinks.map(c => c.id === id ? { ...c, url } : c))
  const addCompLink = () => onChange('competitionLinks', [...data.competitionLinks, { id: uid(), url: '' }])
  const removeCompLink = (id: string) => { if (data.competitionLinks.length > 1) onChange('competitionLinks', data.competitionLinks.filter(c => c.id !== id)) }

  return (
    <div className="flex flex-col gap-8">
      {data.pages.sponsorships && (
        <div>
          <h3 className="font-semibold text-sm mb-4" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>Sponsorships Page</h3>
          <div className="flex flex-col gap-3">
            {data.sponsorTiers.map((tier, i) => (
              <div key={tier.id} className="rounded-xl border p-4 flex flex-col gap-3" style={{ background: 'rgba(14,18,24,0.6)', borderColor: '#1B2430' }}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono" style={{ color: '#FF7A18' }}>Tier {i + 1}</span>
                  {data.sponsorTiers.length > 1 && (
                    <button type="button" onClick={() => removeTier(tier.id)} className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-red-500/10" style={{ color: '#F87171' }}>
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Tier Name</Label><Input value={tier.tierName} onChange={v => updateTier(tier.id, 'tierName', v)} placeholder="Gold" /></div>
                  <div><Label>Price ($)</Label><Input value={tier.price} onChange={v => updateTier(tier.id, 'price', v)} placeholder="5000" type="number" /></div>
                </div>
                <div><Label>Benefits</Label><Textarea value={tier.benefits} onChange={v => updateTier(tier.id, 'benefits', v)} placeholder="Logo on banner, table at career fair, 3 job postings…" rows={2} /></div>
              </div>
            ))}
            <button type="button" onClick={addTier} className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed text-sm transition-colors duration-200 hover:border-orange-500/40"
              style={{ borderColor: '#1B2430', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
              <Plus size={14} style={{ color: '#FF7A18' }} /> Add Sponsor Tier
            </button>
            <div>
              <Label>Previous Sponsor Logos (Optional)</Label>
              <DropZone label="Upload previous sponsor logos" value={data.previousSponsors} onChange={v => onChange('previousSponsors', v)} multiple accept=".png,.svg,.jpg,.webp" />
            </div>
          </div>
        </div>
      )}

      {data.pages.competitions && (
        <div>
          <h3 className="font-semibold text-sm mb-4" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>Competitions Page</h3>
          <div className="flex flex-col gap-2">
            {data.competitionLinks.map((c, i) => (
              <div key={c.id} className="flex items-center gap-2">
                <Input value={c.url} onChange={v => updateCompLink(c.id, v)} placeholder={`https://competition${i + 1}.com`} type="url" />
                {data.competitionLinks.length > 1 && (
                  <button type="button" onClick={() => removeCompLink(c.id)} className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center hover:bg-red-500/10" style={{ color: '#F87171' }}>
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={addCompLink} className="flex items-center gap-2 py-2 text-sm transition-colors"
              style={{ color: '#FF7A18', fontFamily: "'DM Sans',system-ui" }}>
              <Plus size={14} /> Add Competition Link
            </button>
          </div>
        </div>
      )}

      {!data.pages.sponsorships && !data.pages.competitions && (
        <div className="py-10 text-center">
          <p className="text-sm" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>No optional pages selected.</p>
          <p className="text-xs mt-1" style={{ color: '#3A4455', fontFamily: "'DM Sans',system-ui" }}>Go back to Step 1 to enable Sponsorships or Competitions.</p>
        </div>
      )}
    </div>
  )
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <div className="flex items-start gap-3 py-2.5 border-b" style={{ borderColor: '#1B2430' }}>
      <span className="text-xs flex-shrink-0 w-36" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>{label}</span>
      <span className="text-xs flex-1 break-all" style={{ color: '#EDEFF2', fontFamily: "'DM Sans',system-ui" }}>{value}</span>
    </div>
  )
}

function StepH({ data, goToStep }: { data: FormData; goToStep: (i: number) => void }) {
  const sections = [
    { title: 'Pages & CTA', step: 0, rows: [
      { label: 'CTA Label', value: data.ctaLabel },
      { label: 'CTA Link', value: data.ctaLink },
      { label: 'Optional Pages', value: [data.pages.sponsorships && 'Sponsorships', data.pages.competitions && 'Competitions'].filter(Boolean).join(', ') || 'None' },
    ]},
    { title: 'Brand & Homepage', step: 1, rows: [
      { label: 'Org Name', value: data.orgName },
      { label: 'Logo', value: data.logoFile },
      { label: 'Theme', value: data.orgTheme },
      { label: 'Tagline', value: data.tagline },
      { label: 'Hero Image', value: data.heroBg },
    ]},
    { title: 'Footer Links', step: 2, rows: [
      { label: 'Instagram', value: data.instagram },
      { label: 'Join Link', value: data.joinLink },
      { label: 'Email', value: data.orgEmail },
      { label: 'GroupMe', value: data.groupme },
      { label: 'LinkedIn', value: data.linkedin },
    ]},
    { title: 'About Page', step: 3, rows: [
      { label: 'Slideshow', value: `${data.slideshowFiles.length} file(s)` },
      { label: 'Mission', value: data.missionStatement?.slice(0, 80) + (data.missionStatement?.length > 80 ? '…' : '') },
      { label: 'Active Members', value: data.activeMembers },
      { label: 'Years Founded', value: data.yearsFounded },
      { label: 'Events/Semester', value: data.eventsPerSemester },
    ]},
    { title: 'Team', step: 4, rows: data.team.map((m, i) => ({ label: `Member ${i+1}`, value: `${m.name} — ${m.role}` })) },
    { title: 'Membership', step: 5, rows: [
      { label: 'Type', value: data.membershipType },
      { label: 'Price', value: data.membershipType === 'paid' ? `$${data.membershipPrice}` : '' },
    ]},
  ]

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>Review everything before generating your site. Click Edit to jump back to any section.</p>
      {sections.map(section => (
        <div key={section.title} className="rounded-xl border overflow-hidden" style={{ borderColor: '#1B2430' }}>
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ background: 'rgba(255,122,24,0.05)', borderColor: '#1B2430' }}>
            <span className="text-xs font-semibold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>{section.title}</span>
            <button type="button" onClick={() => goToStep(section.step)} className="text-xs px-2.5 py-1 rounded-lg transition-colors hover:bg-orange-500/10"
              style={{ color: '#FF7A18', fontFamily: "'DM Sans',system-ui" }}>Edit</button>
          </div>
          <div className="px-4 py-1">
            {section.rows.map((row, i) => <ReviewRow key={i} label={row.label} value={row.value} />)}
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Step config ──────────────────────────────────────────────────
const STEPS = [
  { label: 'Pages & Navbar', short: 'Pages' },
  { label: 'Brand & Homepage', short: 'Brand' },
  { label: 'Footer', short: 'Footer' },
  { label: 'About', short: 'About' },
  { label: 'Team', short: 'Team' },
  { label: 'Membership', short: 'Members' },
  { label: 'Optional Pages', short: 'Optional' },
  { label: 'Review & Submit', short: 'Review' },
]

function validate(step: number, data: FormData): Record<string, string> {
  const e: Record<string, string> = {}
  if (step === 0) {
    if (!data.ctaLabel.trim()) e.ctaLabel = 'CTA label is required'
    if (!data.ctaLink.trim()) e.ctaLink = 'CTA link is required'
  }
  if (step === 1) {
    if (!data.orgName.trim()) e.orgName = 'Organization name is required'
    if (!data.logoFile) e.logoFile = 'Logo is required'
    if (!data.orgTheme) e.orgTheme = 'Please select a theme'
    if (!data.tagline.trim()) e.tagline = 'Tagline is required'
    if (!data.heroBg) e.heroBg = 'Hero background image is required'
  }
  if (step === 2) {
    if (!data.instagram.trim()) e.instagram = 'Instagram link is required'
    if (!data.joinLink.trim()) e.joinLink = 'Join link is required'
    if (!data.orgEmail.trim()) e.orgEmail = 'Email is required'
  }
  if (step === 3) {
    if (data.slideshowFiles.length < 3) e.slideshowFiles = 'Please upload at least 3 slideshow images'
    if (!data.missionGenerateAI && !data.missionStatement.trim()) e.missionStatement = 'Mission statement required (or toggle AI generation)'
  }
  if (step === 5) {
    if (!data.membershipType) e.membershipType = 'Please select membership type'
    if (data.membershipType === 'paid') {
      if (!data.membershipPrice) e.membershipPrice = 'Price is required'
      if (!data.membershipBenefits.trim()) e.membershipBenefits = 'Benefits description is required'
    }
  }
  return e
}

// ─── Main component ───────────────────────────────────────────────
export default function OrgFormPage() {
  const router = useRouter()
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [data, setData] = useState<FormData>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) {
          const parsed = JSON.parse(saved)
          return { ...defaultForm, ...parsed }
        }
      } catch {}
    }
    return defaultForm
  })

  // Auto-save to localStorage
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) } catch {}
  }, [data])

  // Pre-fill join link in footer from step A
  useEffect(() => {
    if (data.ctaLink && !data.joinLink) setData(d => ({ ...d, joinLink: d.ctaLink }))
  }, [step]) // eslint-disable-line

  const onChange = useCallback((key: keyof FormData, value: unknown) => {
    setData(d => ({ ...d, [key]: value }))
    setErrors(e => { const n = { ...e }; delete n[key as string]; return n })
  }, [])

  const goToStep = (i: number) => {
    setDirection(i > step ? 1 : -1)
    setStep(i)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const next = () => {
    const errs = validate(step, data)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    if (step < STEPS.length - 1) goToStep(step + 1)
  }

  const back = () => { if (step > 0) goToStep(step - 1) }

  const submit = () => {
    // Map local form to shared OrgFormData shape and persist
    setOrgFormData({ ...data, heroBgFile: data.heroBg || '', orgTheme: (data.orgTheme as import('@/lib/orgFormTypes').OrgTheme) } as import('@/lib/orgFormTypes').OrgFormData)
    router.push('/dashboard/step/generate-v1')
  }

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * (reduce ? 0 : 32), y: reduce ? 0 : 8 }),
    center: { opacity: 1, x: 0, y: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir * (reduce ? 0 : -24), y: reduce ? 0 : -4 }),
  }

  const stepComponents = [
    <StepA key="a" data={data} onChange={onChange} errors={errors} />,
    <StepB key="b" data={data} onChange={onChange} errors={errors} />,
    <StepC key="c" data={data} onChange={onChange} errors={errors} />,
    <StepD key="d" data={data} onChange={onChange} errors={errors} />,
    <StepE key="e" data={data} onChange={onChange} />,
    <StepF key="f" data={data} onChange={onChange} errors={errors} />,
    <StepG key="g" data={data} onChange={onChange} />,
    <StepH key="h" data={data} goToStep={goToStep} />,
  ]

  const sc = stepContent['org-form']

  return (
    <StepLayout
      videoUrl={sc.videoUrl}
      bullets={sc.bullets}
      helpfulLinks={sc.helpfulLinks}
    >
      {/* All wizard content lives in the right column, flowing naturally */}
      <div className="flex flex-col gap-6 pb-10">

        {/* ── Wizard progress header ── */}
        <div className="flex flex-col gap-3 pb-4 border-b" style={{ borderColor: '#1B2430' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase mb-0.5" style={{ color: '#FF7A18' }}>
                Step 2 of 7 · Org Profile
              </p>
              <h1 className="text-xl font-bold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
                {STEPS[step].label}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => router.push('/dashboard')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all hover:bg-white/5"
              style={{ borderColor: '#1B2430', color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}
            >
              <Save size={11} /> Save & Exit
            </button>
          </div>
          <div className="flex items-center gap-1">
            {STEPS.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => i < step && goToStep(i)}
                className="flex-1 h-1.5 rounded-full transition-all duration-300"
                style={{
                  background:
                    i < step ? 'linear-gradient(90deg,#FF6A00,#FFB347)'
                    : i === step ? 'rgba(255,122,24,0.5)'
                    : '#1B2430',
                  cursor: i < step ? 'pointer' : 'default',
                }}
              />
            ))}
          </div>
          <p className="text-xs" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
            {step + 1} of {STEPS.length} — {STEPS[step].short}
          </p>
        </div>

        {/* ── Animated step content ── */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease }}
          >
            {stepComponents[step]}
          </motion.div>
        </AnimatePresence>

        {/* ── Data storage disclosure ── */}
        <div
          className="flex items-start gap-2.5 px-4 py-3 rounded-xl border"
          style={{ background: 'rgba(129,140,248,0.04)', borderColor: 'rgba(129,140,248,0.15)' }}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="flex-shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg">
            <circle cx="7" cy="7" r="6.5" stroke="#818CF8" strokeOpacity="0.6"/>
            <path d="M7 6v4M7 4.5v.5" stroke="#818CF8" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <p className="text-xs leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
            Your responses are stored locally in your browser only. We do not send or store your data on any external server. See our{' '}
            <a href="/privacy" className="underline underline-offset-2 transition-opacity hover:opacity-70" style={{ color: '#818CF8' }}>Privacy Policy</a>.
          </p>
        </div>

        {/* ── Back / Next nav ── */}
        <div className="flex flex-col gap-3 pt-4 border-t" style={{ borderColor: '#1B2430' }}>
          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              onClick={back}
              whileHover={step > 0 ? { scale: 1.03 } : {}}
              whileTap={step > 0 ? { scale: 0.97 } : {}}
              disabled={step === 0}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-200"
              style={{
                borderColor: step === 0 ? '#0E1218' : '#1B2430',
                color: step === 0 ? '#2a3545' : '#9AA4B2',
                background: 'transparent',
                fontFamily: "'DM Sans',system-ui",
                cursor: step === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              <ArrowLeft size={14} /> Back
            </motion.button>

            {step < STEPS.length - 1 ? (
              <motion.button
                type="button"
                onClick={next}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                className="relative flex-1 overflow-hidden flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white"
                style={{
                  background: 'linear-gradient(135deg,#FF6A00,#FF7A18,#FFB347)',
                  boxShadow: '0 0 24px rgba(255,106,0,0.3)',
                  fontFamily: "'Syne',system-ui",
                }}
              >
                <motion.span
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '160%' }}
                  transition={{ duration: 0.55, ease }}
                  style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.15) 50%,transparent 100%)', width: '60%' }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Next: {STEPS[step + 1]?.short} <ArrowRight size={14} strokeWidth={2.2} />
                </span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={submit}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                className="relative flex-1 overflow-hidden flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white"
                style={{
                  background: 'linear-gradient(135deg,#FF6A00,#FF7A18,#FFB347)',
                  boxShadow: '0 0 28px rgba(255,106,0,0.38)',
                  fontFamily: "'Syne',system-ui",
                }}
              >
                <motion.span
                  className="pointer-events-none absolute inset-0"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '160%' }}
                  transition={{ duration: 0.55, ease }}
                  style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.15) 50%,transparent 100%)', width: '60%' }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  <Play size={14} fill="white" /> Generate My Website →
                </span>
              </motion.button>
            )}
          </div>

          <AnimatePresence>
            {Object.keys(errors).length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)' }}
              >
                <AlertCircle size={13} style={{ color: '#F87171', flexShrink: 0 }} />
                <p className="text-xs" style={{ color: '#F87171', fontFamily: "'DM Sans',system-ui" }}>
                  Please fill in all required fields before continuing.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </StepLayout>
  )
}

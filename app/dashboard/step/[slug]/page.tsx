'use client'

import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { steps, getStep, getAdjacentSteps } from '@/lib/steps'
import { stepContent } from '@/lib/stepContent'
import { StepLayout } from '@/components/StepLayout'
import { Badge } from '@/components/Badge'
import { Accordion } from '@/components/Accordion'
import { CopyBlock } from '@/components/CopyBlock'
import { Checklist } from '@/components/Checklist'
import { ArrowLeft, ArrowRight, Clock, Target } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

// ─── Step-specific action content ────────────────────────────────

function StartHereAction() {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-[#9AA4B2] text-sm leading-relaxed">
        Welcome to PlinthOS — the fastest way to ship a professional website for your student org.
        Before anything else, make sure you have the following accounts ready.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { name: 'GitHub Account', href: 'https://github.com', status: 'Done' },
          { name: 'Vercel Account', href: 'https://vercel.com', status: 'Done' },
          { name: 'Namecheap Domain', href: 'https://namecheap.com', status: 'Pending' },
          { name: 'Claude.ai Access', href: 'https://claude.ai', status: 'Done' },
        ].map((item) => (
          <div key={item.name} className="flex items-center justify-between p-3.5 rounded-xl border border-[#1B2430] bg-[#07080A]">
            <span className="text-sm font-display text-[#EDEFF2]">{item.name}</span>
            <span className={cn('text-xs font-mono', item.status === 'Done' ? 'text-emerald-400' : 'text-[#FFB347]')}>
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function OrgFormAction() {
  const [submitted, setSubmitted] = useState(false)
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-6 rounded-xl border border-emerald-500/30 bg-emerald-500/5 text-center"
      >
        <div className="text-3xl mb-3">✅</div>
        <h3 className="font-display font-bold text-[#EDEFF2] mb-1">Org profile saved!</h3>
        <p className="text-sm text-[#9AA4B2]">Ready to generate your site with Claude.</p>
      </motion.div>
    )
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="flex flex-col gap-4">
      {[
        { label: 'Organization Name', placeholder: 'Society for Sustainable Business', type: 'text' },
        { label: 'Mission Statement', placeholder: 'Empowering students to create a more sustainable future…', type: 'textarea' },
        { label: 'Primary Color (hex)', placeholder: '#1A73E8', type: 'text' },
        { label: 'Instagram Handle', placeholder: '@yourorg_utd', type: 'text' },
        { label: 'LinkedIn URL', placeholder: 'https://linkedin.com/company/...', type: 'url' },
        { label: 'Website Goal', placeholder: 'Recruit new members, showcase events, connect with sponsors', type: 'textarea' },
      ].map((field) => (
        <div key={field.label}>
          <label className="block text-xs font-display font-medium text-[#9AA4B2] mb-1.5">{field.label}</label>
          {field.type === 'textarea' ? (
            <textarea placeholder={field.placeholder} rows={3} className="input-base resize-none" />
          ) : (
            <input type={field.type} placeholder={field.placeholder} className="input-base" />
          )}
        </div>
      ))}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="w-full py-3 rounded-xl font-display font-semibold text-sm text-white mt-2"
        style={{ background: 'linear-gradient(135deg, #FF6A00, #FF7A18, #FFB347)', boxShadow: '0 0 20px rgba(255,106,0,0.25)' }}
      >
        Save Org Profile
      </motion.button>
    </form>
  )
}

function GenerateV1Action() {
  const prompt = `You are a senior Next.js developer. Build a complete, production-ready website for a student organization with the following details:

Organization: Financial Leadership Association
Mission: Empowering the next generation of finance leaders at UT Dallas
Primary Color: #1A73E8
Instagram: @fla_utd

Requirements:
- Next.js 14 App Router with TypeScript
- TailwindCSS for styling
- Responsive design (mobile-first)
- Pages: Home, About, Events, Team, Contact
- Modern hero section with gradient
- Navigation with mobile hamburger menu
- Footer with social links

Output the complete file structure and all file contents.`

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[#9AA4B2] leading-relaxed">
        Copy this prompt and paste it into Claude. Replace the org details with your own from Step 2.
      </p>
      <CopyBlock code={prompt} label="Claude Prompt" language="prompt" />
      <div className="p-4 rounded-xl border border-[#1B2430] bg-[#07080A]">
        <label className="block text-xs font-display font-medium text-[#9AA4B2] mb-2">
          Paste Claude&apos;s response URL here
        </label>
        <input type="url" placeholder="https://claude.ai/chat/..." className="input-base" />
      </div>
    </div>
  )
}

function RunLocallyAction() {
  const [worked, setWorked] = useState(false)
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[#9AA4B2] leading-relaxed">
        Run these commands in your terminal to preview your site locally.
      </p>
      <CopyBlock code="mkdir my-org-site && cd my-org-site" label="1. Create folder" />
      <CopyBlock
        code={"# Paste all the files Claude gave you into this folder\n# Then install dependencies:\nnpm install"}
        label="2. Install deps"
      />
      <CopyBlock code="npm run dev" label="3. Start dev server" />
      <p className="text-xs text-[#5A6478]">
        Open <span className="font-mono text-[#FFB347]">http://localhost:3000</span> in your browser to see your site.
      </p>
      <motion.button
        onClick={() => setWorked(true)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className={cn(
          'w-full py-3 rounded-xl font-display font-semibold text-sm transition-all',
          worked ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'text-white border border-transparent'
        )}
        style={worked ? {} : { background: 'linear-gradient(135deg, #FF6A00, #FF7A18, #FFB347)', boxShadow: '0 0 20px rgba(255,106,0,0.25)' }}
      >
        {worked ? '✅ Confirmed — Site is running!' : '✓ It worked!'}
      </motion.button>
    </div>
  )
}

function MinorChangesAction() {
  const chips = [
    'Change hero background color', 'Update team member names', 'Make navbar sticky',
    'Add animated entrance effects', 'Change font to Syne', 'Add a dark mode toggle',
    'Make footer links clickable', 'Add smooth scroll behavior',
  ]
  const [selected, setSelected] = useState<string | null>(null)
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[#9AA4B2] leading-relaxed">
        Select a change type, copy the Claude prompt, and paste it into a new chat with your code.
      </p>
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <motion.button
            key={chip}
            onClick={() => setSelected(chip === selected ? null : chip)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className={cn(
              'px-3 py-1.5 rounded-xl text-xs font-display font-medium border transition-all',
              selected === chip
                ? 'bg-orange-500/15 text-orange-400 border-orange-500/30'
                : 'bg-[#07080A] text-[#9AA4B2] border-[#1B2430] hover:border-orange-500/30 hover:text-[#EDEFF2]'
            )}
          >
            {chip}
          </motion.button>
        ))}
      </div>
      {selected && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <CopyBlock
            code={`Here is my Next.js site code. Please: "${selected}". Keep everything else exactly the same. Show me only the files that changed.`}
            label="Generated Prompt"
          />
        </motion.div>
      )}
    </div>
  )
}

function DeployAction() {
  return (
    <div className="flex flex-col gap-5">
      <Checklist
        title="Deploy Checklist"
        items={[
          { id: 'git-init', label: 'Initialize git repo', description: 'git init && git add . && git commit -m "initial"' },
          { id: 'github-push', label: 'Push to GitHub', description: 'Create a repo and push your code' },
          { id: 'vercel-import', label: 'Import to Vercel', description: 'Go to vercel.com/new and import your GitHub repo' },
          { id: 'vercel-deploy', label: 'Trigger deploy', description: 'Click Deploy and wait ~90 seconds' },
          { id: 'vercel-url', label: 'Copy your Vercel URL', description: 'e.g. your-org.vercel.app' },
        ]}
      />
      <div className="p-4 rounded-xl border border-[#1B2430] bg-[#07080A]">
        <label className="block text-xs font-display font-medium text-[#9AA4B2] mb-2">Your Vercel URL</label>
        <input type="url" placeholder="https://your-org.vercel.app" className="input-base" />
      </div>
    </div>
  )
}

function ConnectDomainAction() {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-[#9AA4B2] leading-relaxed">
        Add these DNS records in Namecheap, then add your domain in Vercel settings.
      </p>
      <div className="rounded-xl border border-[#1B2430] overflow-hidden">
        <div className="grid grid-cols-3 px-4 py-2.5 bg-[#07080A] border-b border-[#1B2430]">
          {['Type', 'Host', 'Value'].map((h) => (
            <span key={h} className="text-[10px] font-mono text-[#5A6478] uppercase tracking-widest">{h}</span>
          ))}
        </div>
        {[
          { type: 'CNAME', host: 'www', value: 'cname.vercel-dns.com' },
          { type: 'A', host: '@', value: '76.76.21.21' },
        ].map((row, i) => (
          <div key={i} className="grid grid-cols-3 px-4 py-3 border-b border-[#1B2430] last:border-0 hover:bg-white/3 transition-colors">
            <span className="text-xs font-mono text-orange-400">{row.type}</span>
            <span className="text-xs font-mono text-[#EDEFF2]">{row.host}</span>
            <span className="text-xs font-mono text-[#9AA4B2] truncate">{row.value}</span>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-[#1B2430] bg-[#07080A]">
        <label className="block text-xs font-display font-medium text-[#9AA4B2] mb-2">Your Domain</label>
        <input type="text" placeholder="yourdomain.com" className="input-base" />
      </div>
    </div>
  )
}

function SubmitURLAction() {
  const [submitted, setSubmitted] = useState(false)
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-8 rounded-xl border border-orange-500/30 bg-orange-500/5 text-center"
        style={{ boxShadow: '0 0 40px rgba(255,106,0,0.1)' }}
      >
        <motion.div
          className="text-5xl mb-4"
          animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8 }}
        >
          🎉
        </motion.div>
        <h3 className="font-display font-bold text-xl text-[#EDEFF2] mb-2">You shipped it!</h3>
        <p className="text-sm text-[#9AA4B2]">Your org site is live. Welcome to the other side.</p>
      </motion.div>
    )
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="flex flex-col gap-4">
      <p className="text-sm text-[#9AA4B2] leading-relaxed">
        You made it. Submit your live URL below to complete the program.
      </p>
      <div>
        <label className="block text-xs font-display font-medium text-[#9AA4B2] mb-1.5">Live URL</label>
        <input type="url" placeholder="https://yourorg.com" className="input-base" required />
      </div>
      <div>
        <label className="block text-xs font-display font-medium text-[#9AA4B2] mb-1.5">Your Name</label>
        <input type="text" placeholder="Your Name" className="input-base" required />
      </div>
      <div>
        <label className="block text-xs font-display font-medium text-[#9AA4B2] mb-1.5">Org Name</label>
        <input type="text" placeholder="Your Org Name" className="input-base" required />
      </div>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="w-full py-3 rounded-xl font-display font-semibold text-sm text-white mt-1"
        style={{ background: 'linear-gradient(135deg, #FF6A00, #FF7A18, #FFB347)', boxShadow: '0 0 24px rgba(255,106,0,0.35)' }}
      >
        Submit & Complete 🚀
      </motion.button>
    </form>
  )
}

const stepActions: Record<string, React.FC> = {
  'start-here': StartHereAction,
  'org-form': OrgFormAction,
  'generate-v1': GenerateV1Action,
  'run-locally': RunLocallyAction,
  'minor-changes': MinorChangesAction,
  'deploy': DeployAction,
  'connect-domain': ConnectDomainAction,
  'submit-url': SubmitURLAction,
}

const stepIssues: Record<string, Array<{ question: string; answer: string }>> = {
  'run-locally': [
    { question: 'npm install fails with peer dependency errors', answer: "Try running npm install --legacy-peer-deps or npm install --force. If that doesn't work, delete node_modules and package-lock.json and try again." },
    { question: 'Port 3000 is already in use', answer: 'Run: npx kill-port 3000 then try npm run dev again. Or use npm run dev -- -p 3001 to use a different port.' },
    { question: 'Site shows blank page or 404', answer: 'Make sure you created the app/page.tsx file and it exports a default React component. Check the terminal for compilation errors.' },
  ],
  'deploy': [
    { question: 'Vercel build fails', answer: 'Check the build logs in Vercel. Most common issues are TypeScript errors or missing environment variables. Fix the errors locally first.' },
    { question: 'git push rejected', answer: "Make sure you've set the remote: git remote add origin https://github.com/username/repo.git then git push -u origin main." },
  ],
  'connect-domain': [
    { question: 'Domain not propagating after 48 hours', answer: 'Check your DNS records are exactly correct in Namecheap. Try flushing your DNS cache: sudo dscacheutil -flushcache (Mac) or ipconfig /flushdns (Windows).' },
    { question: 'SSL certificate showing errors', answer: 'Vercel automatically provisions SSL. Wait 10-15 minutes after connecting the domain. If it persists, remove the domain in Vercel and re-add it.' },
  ],
}

function getDefaultIssues() {
  return [
    { question: "Something isn't working as described", answer: 'Head to the Fixes page for a full troubleshooting guide. You can also search for specific error messages there.' },
    { question: "Claude's output doesn't look right", answer: 'Try regenerating — include more detail about what you expected. Claude works best with specific, concrete instructions.' },
    { question: "I'm stuck and don't know what to do next", answer: "That's normal! Check the Fixes page or re-read the step description carefully. When in doubt, go back one step and confirm it's fully complete." },
  ]
}

const actionTitles: Record<number, string> = {
  1: '⚙️ Prerequisites',
  2: '📋 Org Profile Form',
  3: '✨ Generate with Claude',
  4: '💻 Run Locally',
  5: '🎨 Make Changes',
  6: '🚢 Deploy to Vercel',
  7: '🌐 Connect Domain',
  8: '🏁 Submit Your Site',
}

interface PageProps {
  params: { slug: string }
}

export default function StepPage({ params }: PageProps) {
  const { slug } = params
  const step = getStep(slug)
  if (!step) return notFound()

  const { prev, next } = getAdjacentSteps(slug)
  const ActionComponent = stepActions[slug]
  const issues = stepIssues[slug] || getDefaultIssues()
  const content = stepContent[slug] ?? {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: ['Follow the instructions on this page', 'Complete all tasks before continuing'],
  }

  return (
    <StepLayout
      videoUrl={content.videoUrl}
      bullets={content.bullets}
      helpfulLinks={content.helpfulLinks}
    >
      <div className="flex flex-col gap-7 pb-10">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono text-[#5A6478]">Step {step.number} of {steps.length}</span>
            <span className="text-[#1B2430]">·</span>
            <Badge status={step.status} />
          </div>
          <div className="flex items-start gap-4 mb-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border border-orange-500/25"
              style={{ background: 'rgba(255,106,0,0.08)' }}
            >
              {step.icon}
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl text-[#EDEFF2] leading-tight">{step.title}</h1>
              <p className="text-[#9AA4B2] text-sm mt-1 leading-relaxed">{step.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 px-4 py-3 rounded-xl border border-[#1B2430] bg-[#0B0F14]">
            <div className="flex items-center gap-2 text-xs text-[#9AA4B2]">
              <Clock size={13} className="text-orange-400" />
              <span>{step.estimatedTime}</span>
            </div>
            <div className="w-px h-4 bg-[#1B2430]" />
            <div className="flex items-center gap-2 text-xs text-[#9AA4B2]">
              <Target size={13} className="text-orange-400" />
              <span className="font-medium text-[#EDEFF2]">Outcome:</span>
              <span>{step.outcome}</span>
            </div>
          </div>
        </motion.div>

        {/* ── Action area ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="rounded-[16px] border border-[#1B2430] bg-[#0B0F14] p-6">
            <h2 className="font-display font-semibold text-base text-[#EDEFF2] mb-5">
              {actionTitles[step.number] ?? '📌 Your Action'}
            </h2>
            {ActionComponent ? (
              <ActionComponent />
            ) : (
              <p className="text-sm text-[#9AA4B2]">Action content for this step is coming soon.</p>
            )}
          </div>
        </motion.div>

        {/* ── Common issues ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display font-semibold text-xs text-[#9AA4B2] mb-3 uppercase tracking-wider">
            Common Issues
          </h2>
          <Accordion items={issues} />
        </motion.div>

        {/* ── Prev / Next nav ── */}
        <motion.div
          className="flex items-center gap-3 pt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.26, duration: 0.35 }}
        >
          {prev ? (
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 360, damping: 26 }} className="flex-1">
              <Link
                href={`/dashboard/step/${prev.slug}`}
                className="flex items-center gap-2 px-4 py-3 rounded-xl border border-[#1B2430] bg-[#0B0F14] hover:border-orange-500/30 hover:bg-orange-500/5 transition-all text-sm text-[#9AA4B2] hover:text-[#EDEFF2]"
              >
                <ArrowLeft size={14} />
                <div>
                  <p className="text-[10px] font-mono text-[#5A6478] mb-0.5">Previous</p>
                  <p className="font-display font-medium text-xs">{prev.shortTitle}</p>
                </div>
              </Link>
            </motion.div>
          ) : <div className="flex-1" />}

          {next ? (
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 360, damping: 26 }} className="flex-1">
              <Link
                href={`/dashboard/step/${next.slug}`}
                className="flex items-center justify-end gap-2 px-4 py-3 rounded-xl text-sm font-display font-medium text-white"
                style={{ background: 'linear-gradient(135deg, #FF6A00, #FF7A18, #FFB347)', boxShadow: '0 0 16px rgba(255,106,0,0.25)' }}
              >
                <div className="text-right">
                  <p className="text-[10px] font-mono opacity-70 mb-0.5">Next</p>
                  <p className="text-xs">{next.shortTitle}</p>
                </div>
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          ) : (
            <Link
              href="/dashboard"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-display font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #FF6A00, #FFB347)', boxShadow: '0 0 16px rgba(255,106,0,0.25)' }}
            >
              Back to Dashboard
              <ArrowRight size={14} />
            </Link>
          )}
        </motion.div>
      </div>
    </StepLayout>
  )
}


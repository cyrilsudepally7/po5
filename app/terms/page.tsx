'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

const sections = [
  {
    title: 'Educational Use',
    body: `PlinthOS is provided as a free educational resource to help student organizations build and launch websites. It is not a commercial product, and it comes with no paid support or service guarantees.

You're welcome to use it to build real websites for real organizations. Just understand that it's a student-built tool, not enterprise software.`,
  },
  {
    title: 'No Guarantees',
    body: `PlinthOS is provided as-is. We make no guarantees about uptime, the quality of Claude's generated output, whether your deployment will succeed, or whether the steps will work perfectly in your specific environment.

Software changes. Platforms change. What works today may need adjustment tomorrow. Use your best judgment and Google liberally.`,
  },
  {
    title: 'Your Responsibility',
    body: `You are fully responsible for:

• The code Claude generates and anything you deploy with it
• Your GitHub account, repositories, and commit history
• Your Vercel deployments and any costs that arise from them
• Your domain registration, DNS configuration, and renewal
• Any content you put on the website you build

PlinthOS guides you through a process. What you build with that process is yours — the wins and the problems alike.`,
  },
  {
    title: 'Limitation of Liability',
    body: `To the fullest extent possible, PlinthOS and its creator are not liable for:

• Data loss during or after the build process
• Failed deployments or site outages
• DNS misconfiguration or domain issues
• Service disruptions from GitHub, Vercel, Namecheap, Claude, or any other third party
• Any downstream effects on your organization from issues with the site

If something goes wrong, the Fixes page and Claude are your best resources. We'll help where we can.`,
  },
  {
    title: 'Non-Affiliation',
    body: `PlinthOS is an independent student project. It is not affiliated with, sponsored by, endorsed by, or in any way connected to The University of Texas at Dallas or any of its departments, offices, or programs.

Any mention of UT Dallas in example content is for illustrative purposes only.`,
  },
  {
    title: 'Changes',
    body: `These terms may be updated as the project evolves. Continued use of PlinthOS after any update means you accept the revised terms. The date below reflects the last revision.`,
  },
]

export default function TermsPage() {
  return (
    <main className="min-h-screen" style={{ background: '#07080A' }}>
      {/* Subtle background glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(255,106,0,0.05) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6 py-16">

        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease }}
          className="mb-10"
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs transition-opacity hover:opacity-70"
            style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}
          >
            <ArrowLeft size={12} /> Back to Dashboard
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease, delay: 0.05 }}
          className="flex items-start gap-4 mb-10"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
            style={{ background: 'rgba(255,122,24,0.1)', border: '1px solid rgba(255,122,24,0.2)' }}
          >
            <FileText size={18} style={{ color: '#FF7A18' }} />
          </div>
          <div>
            <p className="text-[10px] font-mono tracking-widest uppercase mb-1" style={{ color: '#FF7A18' }}>
              PlinthOS
            </p>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
              Terms of Use
            </h1>
            <p className="text-sm" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Last updated: March 2026 · Plain language, no tricks.
            </p>
          </div>
        </motion.div>

        {/* Intro callout */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 0.1 }}
          className="rounded-2xl border p-5 mb-8"
          style={{ background: 'rgba(255,122,24,0.04)', borderColor: 'rgba(255,122,24,0.15)' }}
        >
          <p className="text-sm leading-relaxed" style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}>
            Using PlinthOS means you understand it's a student project, not a commercial service. You take responsibility for what you build with it, and we're not liable for things outside our control. That's the short version.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="flex flex-col gap-6">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease, delay: 0.15 + i * 0.06 }}
              className="rounded-2xl border p-6"
              style={{ background: 'rgba(14,18,24,0.7)', borderColor: '#1B2430' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#FF7A18' }} />
                <h2 className="text-sm font-bold" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
                  {section.title}
                </h2>
              </div>
              {section.body.split('\n\n').map((para, j) => (
                <p
                  key={j}
                  className="text-sm leading-relaxed mb-3 last:mb-0 whitespace-pre-line"
                  style={{ color: '#9AA4B2', fontFamily: "'DM Sans',system-ui" }}
                >
                  {para}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease, delay: 0.65 }}
          className="mt-12 pt-6 border-t flex flex-col gap-3"
          style={{ borderColor: '#1B2430' }}
        >
          <p className="text-xs" style={{ color: '#3A4455', fontFamily: "'DM Sans',system-ui" }}>
            PlinthOS is a student-built resource and is not affiliated with or endorsed by The University of Texas at Dallas.
          </p>
          <div className="flex items-center gap-3">
            <Link href="/privacy" className="text-xs transition-opacity hover:opacity-70" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Privacy Policy
            </Link>
            <span style={{ color: '#1B2430' }}>·</span>
            <Link href="/dashboard" className="text-xs transition-opacity hover:opacity-70" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Back to Dashboard
            </Link>
          </div>
        </motion.div>

      </div>
    </main>
  )
}

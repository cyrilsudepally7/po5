'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

const sections = [
  {
    title: 'What We Store',
    body: `When you use PlinthOS, everything you type into the org form — your organization name, team members, social links, colors, and other details — is saved in your browser's localStorage. This data never leaves your device and is never sent to our servers.

The only exception is if you submit feedback at the end of Step 7, which may be collected through a simple form. That feedback contains no sensitive or identifying information unless you choose to include it.

External services like GitHub, Vercel, and Namecheap are entirely separate. PlinthOS links to them but does not control, monitor, or store anything that happens on those platforms.`,
  },
  {
    title: 'Feedback Submissions',
    body: `If you choose to leave feedback after completing the program, that response may be stored (for example, via a Google Form or similar). You are never required to provide your name or any identifying information when leaving feedback. Only submit what you're comfortable sharing.`,
  },
  {
    title: 'Cookies & Tracking',
    body: `PlinthOS does not use tracking cookies, advertising pixels, or analytics tools. If analytics are added in the future, this policy will be updated and you'll see a notice. Right now: none.`,
  },
  {
    title: 'Your Data, Your Responsibility',
    body: `Because your data lives in your browser, you are in full control of it. Clearing your browser storage or using incognito mode will erase your saved form progress. PlinthOS does not back up your form data anywhere.

PlinthOS does not store, request, or have access to your GitHub, Vercel, Namecheap, or Claude passwords or credentials at any point.`,
  },
  {
    title: 'Changes to This Policy',
    body: `This is a student-built project that may evolve over time. If anything meaningful changes about how data is handled, this page will be updated. The date below reflects when this policy was last revised.`,
  },
]

export default function PrivacyPage() {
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
            <Shield size={18} style={{ color: '#FF7A18' }} />
          </div>
          <div>
            <p className="text-[10px] font-mono tracking-widest uppercase mb-1" style={{ color: '#FF7A18' }}>
              PlinthOS
            </p>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#EDEFF2', fontFamily: "'Syne',system-ui" }}>
              Privacy Policy
            </h1>
            <p className="text-sm" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Last updated: March 2026 · Written in plain English, not legalese.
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
            PlinthOS is a student-built tool. We keep things simple: your form data stays in your browser, we don't track you, and we don't sell anything. This page explains the details.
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
                  className="text-sm leading-relaxed mb-3 last:mb-0"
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
          transition={{ duration: 0.4, ease, delay: 0.55 }}
          className="mt-12 pt-6 border-t flex flex-col gap-3"
          style={{ borderColor: '#1B2430' }}
        >
          <p className="text-xs" style={{ color: '#3A4455', fontFamily: "'DM Sans',system-ui" }}>
            PlinthOS is a student-built resource and is not affiliated with or endorsed by The University of Texas at Dallas.
          </p>
          <div className="flex items-center gap-3">
            <Link href="/terms" className="text-xs transition-opacity hover:opacity-70" style={{ color: '#5A6478', fontFamily: "'DM Sans',system-ui" }}>
              Terms of Use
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

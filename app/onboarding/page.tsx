'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

const steps = [
  { number: 1, label: 'Fill out your organization details' },
  { number: 2, label: 'Generate your v1 website with Claude' },
  { number: 3, label: 'Deploy and go live' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const reduce = useReducedMotion()

  const fade = (delay = 0) => ({
    initial: reduce ? {} : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease, delay },
  })

  return (
    <main
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      style={{ background: '#07080A' }}
    >
      {/* Noise overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Animated background radial — behind content */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        animate={reduce ? {} : {
          background: [
            'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,106,0,0.08) 0%, transparent 70%)',
            'radial-gradient(ellipse 80% 65% at 50% 42%, rgba(255,179,71,0.07) 0%, transparent 70%)',
            'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,106,0,0.08) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Card content */}
      <div className="relative z-10 w-full max-w-md mx-auto px-5 py-12 flex flex-col items-center gap-8">

        {/* ── Logo ── */}
        <motion.div
          className="relative flex items-center justify-center"
          {...fade(0)}
        >
          {/* Glow behind logo */}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 140,
              height: 140,
              background: 'radial-gradient(circle, rgba(255,106,0,0.22) 0%, transparent 70%)',
              filter: 'blur(24px)',
            }}
          />
          <motion.div
            animate={reduce ? {} : { y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Image
              src="/logo.png"
              alt="PlinthOS"
              width={88}
              height={88}
              className="relative z-10 drop-shadow-[0_0_18px_rgba(255,106,0,0.4)]"
              priority
            />
          </motion.div>
        </motion.div>

        {/* ── Headline ── */}
        <div className="text-center flex flex-col gap-2">
          <motion.h1
            className="text-[2rem] leading-tight font-bold tracking-tight"
            style={{
              fontFamily: "'Syne', system-ui, sans-serif",
              background: 'linear-gradient(135deg, #EDEFF2 20%, #FFB347 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            {...fade(0.1)}
          >
            Welcome to PlinthOS
          </motion.h1>
          <motion.p
            className="text-[15px] leading-relaxed"
            style={{ color: '#9AA4B2', fontFamily: "'DM Sans', system-ui, sans-serif" }}
            {...fade(0.18)}
          >
            You&apos;re about to launch your organization&apos;s website.
          </motion.p>
        </div>

        {/* ── Process card ── */}
        <motion.div
          className="w-full"
          {...fade(0.26)}
        >
          <div
            className="w-full rounded-[18px] border p-6 flex flex-col gap-5"
            style={{
              background: 'rgba(14,18,24,0.85)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              borderColor: '#1B2430',
              boxShadow: '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
            }}
          >
            {/* Card heading */}
            <p
              className="text-[11px] uppercase tracking-[0.14em] font-semibold"
              style={{ color: '#5A6478', fontFamily: "'DM Sans', system-ui" }}
            >
              This is how it works
            </p>

            {/* Steps */}
            <div className="flex flex-col gap-3">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={reduce ? {} : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.1, duration: 0.45, ease }}
                  whileHover={reduce ? {} : { x: 3 }}
                  className="flex items-center gap-3.5 group cursor-default"
                  style={{ transition: 'transform 0.25s ease' }}
                >
                  {/* Dot */}
                  <div
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
                    style={{
                      background: 'linear-gradient(135deg, #FF6A00, #FFB347)',
                      boxShadow: '0 0 10px rgba(255,106,0,0.35)',
                      color: '#fff',
                      fontFamily: "'DM Sans', system-ui",
                    }}
                  >
                    {step.number}
                  </div>
                  {/* Label */}
                  <p
                    className="text-[14px] leading-snug transition-colors duration-200"
                    style={{
                      color: '#EDEFF2',
                      fontFamily: "'DM Sans', system-ui",
                    }}
                  >
                    {step.label}
                  </p>
                  {/* Subtle hover glow */}
                  <div
                    className="ml-auto w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: '#FF7A18' }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, #1B2430, transparent)' }} />

            {/* Time commitment */}
            <motion.p
              className="text-center text-[12px]"
              style={{ color: '#5A6478', fontFamily: "'DM Sans', system-ui" }}
              {...fade(0.65)}
            >
              You&apos;ll need about{' '}
              <span style={{ color: '#9AA4B2' }}>60–90 minutes</span>{' '}
              to complete everything.
            </motion.p>
          </div>
        </motion.div>

        {/* ── CTA Button ── */}
        <motion.div className="w-full" {...fade(0.55)}>
          <motion.button
            onClick={() => router.push('/dashboard/step/start-here')}
            whileHover={reduce ? {} : { scale: 1.025 }}
            whileTap={reduce ? {} : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="relative w-full overflow-hidden rounded-xl flex items-center justify-center gap-2.5 py-[14px] text-white font-semibold text-[15px]"
            style={{
              background: 'linear-gradient(135deg, #FF6A00 0%, #FF7A18 50%, #FFB347 100%)',
              boxShadow: '0 0 28px rgba(255,106,0,0.38), 0 2px 8px rgba(0,0,0,0.4)',
              fontFamily: "'Syne', system-ui",
              letterSpacing: '0.01em',
            }}
          >
            {/* Shine sweep on hover */}
            <motion.span
              className="pointer-events-none absolute inset-0"
              initial={{ x: '-100%', skewX: '-15deg' }}
              whileHover={{ x: '160%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%)',
                width: '60%',
              }}
            />
            <span className="relative z-10">Begin Setup</span>
            <ArrowRight size={16} className="relative z-10" strokeWidth={2.2} />
          </motion.button>
        </motion.div>

        {/* ── Consent + footer ── */}
        <motion.div
          className="flex flex-col items-center gap-2 text-center"
          {...fade(0.7)}
        >
          <p className="text-[11px] leading-relaxed" style={{ color: '#3A4455', fontFamily: "'DM Sans', system-ui" }}>
            By continuing, you agree to the{' '}
            <a href="/terms" className="underline underline-offset-2 transition-opacity hover:opacity-70" style={{ color: '#5A6478' }}>Terms of Use</a>
            {' '}and{' '}
            <a href="/privacy" className="underline underline-offset-2 transition-opacity hover:opacity-70" style={{ color: '#5A6478' }}>Privacy Policy</a>.
          </p>
          <p className="text-[10px]" style={{ color: '#3A4455', fontFamily: "'DM Sans', system-ui" }}>
            Not affiliated with The University of Texas at Dallas.
          </p>
        </motion.div>
      </div>
    </main>
  )
}

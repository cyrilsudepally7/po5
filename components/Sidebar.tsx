'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getCompletedSlugs } from '@/lib/stepProgress'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { steps } from '@/lib/steps'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Wrench, CheckCircle2, Circle, Loader2 } from 'lucide-react'

const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/fixes', label: 'Fixes', icon: Wrench },
]

export function Sidebar() {
  const pathname = usePathname()
  const shouldReduceMotion = useReducedMotion()
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([])

  useEffect(() => {
    setCompletedSlugs(getCompletedSlugs())
    // Refresh on storage changes (when another tab/page marks a step complete)
    const handler = () => setCompletedSlugs(getCompletedSlugs())
    window.addEventListener('storage', handler)
    window.addEventListener('focus', handler)
    return () => { window.removeEventListener('storage', handler); window.removeEventListener('focus', handler) }
  }, [])

  const sidebarVariants = {
    hidden: { x: -60, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.06,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { x: -16, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <motion.aside
      className="fixed left-0 top-0 bottom-0 w-64 flex flex-col border-r border-[#1B2430] bg-[#0B0F14] z-30 overflow-y-auto"
      initial={shouldReduceMotion ? {} : 'hidden'}
      animate="visible"
      variants={shouldReduceMotion ? {} : sidebarVariants}
    >
      {/* Logo */}
      <motion.div
        className="flex items-center gap-3 px-5 py-5 border-b border-[#1B2430]"
        variants={shouldReduceMotion ? {} : itemVariants}
      >
        <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
          <Image src="/logo.png" alt="PlinthOS" width={32} height={32} className="w-full h-full object-contain" />
        </div>
        <div>
          <span className="font-display font-bold text-[#EDEFF2] text-base tracking-tight">PlinthOS</span>
          <p className="text-[10px] text-[#5A6478] font-mono mt-0.5">v1.0</p>
        </div>
      </motion.div>

      {/* Main nav */}
      <motion.nav className="px-3 pt-4 pb-2" variants={shouldReduceMotion ? {} : itemVariants}>
        <p className="px-2 mb-2 text-[10px] font-mono text-[#5A6478] tracking-widest uppercase">Navigation</p>
        {navLinks.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-xl mb-1 text-sm font-medium font-display transition-all duration-200',
                isActive
                  ? 'bg-orange-500/10 text-[#FFB347] border border-orange-500/20'
                  : 'text-[#9AA4B2] hover:bg-white/5 hover:text-[#EDEFF2] border border-transparent'
              )}
            >
              <Icon size={15} />
              {label}
            </Link>
          )
        })}
      </motion.nav>

      {/* Step list */}
      <motion.div className="px-3 pb-4 flex-1" variants={shouldReduceMotion ? {} : itemVariants}>
        <p className="px-2 mb-2 mt-2 text-[10px] font-mono text-[#5A6478] tracking-widest uppercase">Steps</p>
        {steps.map((step, i) => {
          const isComplete = completedSlugs.includes(step.slug)
          const isActive = pathname === `/dashboard/step/${step.slug}`
          return (
            <motion.div
              key={step.slug}
              initial={shouldReduceMotion ? {} : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.05, duration: 0.3 }}
            >
              <Link
                href={`/dashboard/step/${step.slug}`}
                className={cn(
                  'flex items-center gap-2.5 px-3 py-2 rounded-xl mb-0.5 text-sm transition-all duration-200 group',
                  isActive
                    ? 'bg-orange-500/10 text-[#FFB347] border border-orange-500/20'
                    : 'text-[#9AA4B2] hover:bg-white/5 hover:text-[#EDEFF2] border border-transparent'
                )}
              >
                <span className="flex-shrink-0">
                  {isComplete ? (
                    <CheckCircle2 size={13} className="text-emerald-400" />
                  ) : isActive ? (
                    <Loader2 size={13} className="text-orange-400 animate-spin" />
                  ) : (
                    <Circle size={13} className="text-[#5A6478] group-hover:text-[#9AA4B2] transition-colors" />
                  )}
                </span>
                <span className="truncate text-xs font-display">{step.shortTitle}</span>
                <span className="ml-auto text-[10px] font-mono text-[#5A6478] flex-shrink-0">{step.number}</span>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Legal footer */}
      <div className="mx-3 mb-3 flex flex-col gap-1">
        <p className="text-[9px] leading-relaxed" style={{ color: '#3A4455', fontFamily: "'DM Sans',system-ui" }}>
          Not affiliated with UT Dallas.
        </p>
        <div className="flex items-center gap-2">
          <Link href="/privacy" className="text-[9px] transition-colors hover:opacity-70" style={{ color: '#3A4455', fontFamily: "'DM Sans',system-ui" }}>Privacy</Link>
          <span style={{ color: '#1B2430' }}>·</span>
          <Link href="/terms" className="text-[9px] transition-colors hover:opacity-70" style={{ color: '#3A4455', fontFamily: "'DM Sans',system-ui" }}>Terms</Link>
        </div>
      </div>

      {/* User card */}
      <motion.div
        className="mx-3 mb-4 p-3 rounded-xl border border-[#1B2430] bg-[#07080A]"
        variants={shouldReduceMotion ? {} : itemVariants}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #FF6A00, #FFB347)' }}
          >
            C
          </div>
          <div className="min-w-0">
            <p className="text-xs font-display font-semibold text-[#EDEFF2] truncate">Cyril</p>
          </div>
        </div>
      </motion.div>
    </motion.aside>
  )
}

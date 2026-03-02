'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, ExternalLink, Bell } from 'lucide-react'
import { steps } from '@/lib/steps'
import { cn } from '@/lib/utils'

function getBreadcrumb(pathname: string): string {
  if (pathname === '/dashboard') return 'Overview'
  if (pathname === '/dashboard/fixes') return 'Fixes & Troubleshooting'
  const slug = pathname.split('/').pop()
  const step = steps.find((s) => s.slug === slug)
  return step ? `Step ${step.number}: ${step.shortTitle}` : 'Step'
}

export function Topbar() {
  const pathname = usePathname()
  const crumb = getBreadcrumb(pathname)

  return (
    <motion.header
      className="fixed top-0 right-0 left-64 h-14 border-b border-[#1B2430] bg-[#0B0F14]/80 backdrop-blur-xl z-20 flex items-center px-6 gap-4"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm flex-1">
        <Link href="/dashboard" className="text-[#5A6478] hover:text-[#9AA4B2] transition-colors font-display">
          PlinthOS
        </Link>
        <span className="text-[#1B2430]">/</span>
        <span className="text-[#EDEFF2] font-display font-medium">{crumb}</span>
      </div>

      {/* Search */}
      <div className="relative hidden md:block">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A6478]" />
        <input
          type="text"
          placeholder="Search steps..."
          className="bg-[#07080A] border border-[#1B2430] rounded-xl text-xs text-[#EDEFF2] placeholder:text-[#5A6478] pl-8 pr-4 py-2 w-44 focus:outline-none focus:border-orange-500/40 focus:shadow-[0_0_0_3px_rgba(255,122,24,0.1)] transition-all font-display"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Link
          href="/dashboard/fixes"
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-display font-medium transition-all duration-200',
            'text-[#9AA4B2] hover:text-[#EDEFF2] hover:bg-white/5 border border-transparent hover:border-[#1B2430]'
          )}
        >
          <ExternalLink size={12} />
          Fixes
        </Link>
        <button className="relative w-8 h-8 rounded-xl flex items-center justify-center text-[#9AA4B2] hover:text-[#EDEFF2] hover:bg-white/5 border border-transparent hover:border-[#1B2430] transition-all duration-200">
          <Bell size={14} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-orange-500 rounded-full" />
        </button>
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white cursor-pointer flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #FF6A00, #FFB347)' }}
        >
          C
        </div>
      </div>
    </motion.header>
  )
}

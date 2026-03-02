'use client'

import { cn } from '@/lib/utils'
import type { StepStatus } from '@/lib/steps'

interface BadgeProps {
  status: StepStatus
  className?: string
}

const statusConfig: Record<StepStatus, { label: string; className: string }> = {
  complete: {
    label: 'Complete',
    className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  },
  in_progress: {
    label: 'In Progress',
    className: 'bg-orange-500/15 text-orange-400 border-orange-500/25',
  },
  not_started: {
    label: 'Not Started',
    className: 'bg-white/5 text-[#9AA4B2] border-white/10',
  },
}

export function Badge({ status, className }: BadgeProps) {
  const config = statusConfig[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border font-display tracking-wide',
        config.className,
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full',
          status === 'complete' && 'bg-emerald-400',
          status === 'in_progress' && 'bg-orange-400 animate-pulse',
          status === 'not_started' && 'bg-[#5A6478]'
        )}
      />
      {config.label}
    </span>
  )
}

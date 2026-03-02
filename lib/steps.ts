export type StepStatus = 'complete' | 'in_progress' | 'not_started'

export interface Step {
  slug: string
  number: number
  title: string
  shortTitle: string
  description: string
  outcome: string
  estimatedTime: string
  status: StepStatus
  icon: string
}

export const steps: Step[] = [
  {
    slug: 'start-here',
    number: 1,
    title: 'Start Here',
    shortTitle: 'Start Here',
    description: 'Get oriented with PlinthOS, set up your account, and understand the process before diving in.',
    outcome: 'You know the plan and your account is ready.',
    estimatedTime: '5 min',
    status: 'not_started',
    icon: '🚀',
  },
  {
    slug: 'org-form',
    number: 2,
    title: 'Fill Out Org Form',
    shortTitle: 'Org Form',
    description: 'Tell us about your organization so we can tailor your site. Name, mission, events, links — all of it.',
    outcome: 'Your org profile is complete and ready for Claude.',
    estimatedTime: '10 min',
    status: 'not_started',
    icon: '📋',
  },
  {
    slug: 'generate-v1',
    number: 3,
    title: 'Generate Your V1 (Claude)',
    shortTitle: 'Generate V1',
    description: 'Use our pre-built prompt with your org data to generate a full Next.js site in Claude.',
    outcome: 'A complete Next.js codebase tailored to your org.',
    estimatedTime: '15 min',
    status: 'not_started',
    icon: '✨',
  },
  {
    slug: 'run-locally',
    number: 4,
    title: 'Run Locally',
    shortTitle: 'Run Local',
    description: 'Get your generated site running on localhost:3000 to preview before deploying.',
    outcome: 'Your site is live at localhost:3000.',
    estimatedTime: '10 min',
    status: 'not_started',
    icon: '💻',
  },
  {
    slug: 'minor-changes',
    number: 5,
    title: 'Make Minor Changes (Claude)',
    shortTitle: 'Minor Changes',
    description: 'Use targeted prompts to tweak colors, copy, layout, and components to perfection.',
    outcome: 'Your site looks exactly the way you want.',
    estimatedTime: '20 min',
    status: 'not_started',
    icon: '🎨',
  },
  {
    slug: 'deploy',
    number: 6,
    title: 'Deploy (GitHub → Vercel)',
    shortTitle: 'Deploy',
    description: 'Push your code to GitHub and connect it to Vercel for a live URL in minutes.',
    outcome: 'Your site is live on a Vercel URL.',
    estimatedTime: '15 min',
    status: 'not_started',
    icon: '🚢',
  },
  {
    slug: 'domain',
    number: 7,
    title: 'Connect Domain (Namecheap)',
    shortTitle: 'Connect Domain',
    description: 'Point your custom domain to Vercel using DNS records from Namecheap.',
    outcome: 'Your site is live on your custom domain.',
    estimatedTime: '10 min',
    status: 'not_started',
    icon: '🌐',
  },
]

export function getStep(slug: string): Step | undefined {
  return steps.find((s) => s.slug === slug)
}

export function getAdjacentSteps(slug: string): { prev: Step | null; next: Step | null } {
  const idx = steps.findIndex((s) => s.slug === slug)
  return {
    prev: idx > 0 ? steps[idx - 1] : null,
    next: idx < steps.length - 1 ? steps[idx + 1] : null,
  }
}

export function getCompletedCount(): number {
  return steps.filter((s) => s.status === 'complete').length
}

export function getFirstIncomplete(): Step | undefined {
  return steps.find((s) => s.status !== 'complete')
}

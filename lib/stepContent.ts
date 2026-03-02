export interface HelpfulLink {
  label: string
  href: string
}

export interface StepContent {
  videoUrl: string
  bullets: string[]
  helpfulLinks?: HelpfulLink[]
}

export const stepContent: Record<string, StepContent> = {
  'start-here': {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: [
      'Install VS Code and Node (LTS)',
      "Confirm you're ready to start",
      'Continue to the org form',
    ],
    helpfulLinks: [
      { label: 'Download VS Code', href: 'https://code.visualstudio.com/download' },
      { label: 'Download Node (LTS)', href: 'https://nodejs.org/en/download' },
      { label: 'Download Git', href: 'https://git-scm.com/downloads' },
    ],
  },
  'org-form': {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: [
      'Choose your pages and CTA',
      'Enter homepage + footer info',
      'Add about + team + membership details',
      'Submit to generate your v1 prompt',
    ],
  },
  'org-form': {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: [
      'Choose your pages and CTA',
      'Enter homepage + footer info',
      'Add about + team + membership details',
      'Submit to generate your v1 prompt',
    ],
  },
  'generate-v1': {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: [
      'Copy the prompt into Claude',
      "Paste Claude's output back into PlinthOS",
      'Download/open your v1 project',
    ],
    helpfulLinks: [
      { label: 'Open Claude.ai', href: 'https://claude.ai' },
    ],
  },
  'run-locally': {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: [
      'Open the project in VS Code',
      'Run the site on localhost:3000',
      'Confirm your v1 looks correct',
    ],
    helpfulLinks: [
      { label: 'Fixes & Troubleshooting', href: '/dashboard/fixes' },
    ],
  },
  'minor-changes': {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: [
      'Use small Claude prompts to refine your site',
      'Adjust text, colors, sections',
      'Prepare for deployment',
    ],
    helpfulLinks: [
      { label: 'Open Claude.ai', href: 'https://claude.ai' },
    ],
  },
  'deploy': {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: [
      'Create a GitHub repo and upload the code',
      'Deploy with Vercel',
      'Confirm you have a live URL',
    ],
    helpfulLinks: [
      { label: 'GitHub', href: 'https://github.com/new' },
      { label: 'Vercel', href: 'https://vercel.com/new' },
    ],
  },
  'domain': {
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    bullets: [
      'Buy your domain on Namecheap',
      'Add the domain in Vercel',
      'Update DNS records',
      'Verify HTTPS is active',
    ],
    helpfulLinks: [
      { label: 'Namecheap', href: 'https://namecheap.com' },
      { label: 'Vercel Domains', href: 'https://vercel.com/docs/projects/domains' },
    ],
  },
}

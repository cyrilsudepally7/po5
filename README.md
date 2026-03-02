# PlinthOS Dashboard

A premium course-style dashboard UI for the PlinthOS program — helping student orgs ship websites fast.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

## Tech Stack

- **Next.js 14** — App Router, TypeScript
- **TailwindCSS** — custom theme with dark/orange palette
- **Framer Motion** — page transitions, micro-animations
- **Lucide React** — icons
- **Google Fonts** — Syne (display), DM Sans (body), JetBrains Mono (code)

## Routes

| Route | Description |
|-------|-------------|
| `/dashboard` | Overview page with progress bar and step cards |
| `/dashboard/step/[slug]` | Individual step pages |
| `/dashboard/fixes` | Troubleshooting search page |

## Step Slugs

- `start-here`
- `fill-out-org-form`
- `generate-v1`
- `run-locally`
- `minor-changes`
- `deploy`
- `connect-domain`
- `submit-url`

## Customization

- **Colors**: Edit `tailwind.config.ts` and `app/globals.css` CSS variables
- **Steps**: Edit `lib/steps.ts` to update step metadata and statuses
- **User**: Update mock user info in `components/Sidebar.tsx` and `components/Topbar.tsx`
- **Motion**: Edit `lib/motion.ts` for animation presets

## File Structure

```
plinthos/
├── app/
│   ├── globals.css           # Global styles, CSS variables, fonts
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Redirect to /dashboard
│   └── dashboard/
│       ├── layout.tsx        # Sidebar + topbar shell
│       ├── page.tsx          # Overview dashboard
│       ├── step/[slug]/
│       │   └── page.tsx      # Step template
│       └── fixes/
│           └── page.tsx      # Troubleshooting page
├── components/
│   ├── Accordion.tsx         # Animated FAQ accordion
│   ├── Badge.tsx             # Status badge
│   ├── Checklist.tsx         # Interactive checklist
│   ├── CopyBlock.tsx         # Code block with copy button
│   ├── MotionShell.tsx       # Page transition wrapper
│   ├── ProgressBar.tsx       # Animated progress bar
│   ├── Sidebar.tsx           # Left navigation sidebar
│   ├── StepCard.tsx          # Step card with hover effects
│   └── Topbar.tsx            # Top navigation bar
├── lib/
│   ├── motion.ts             # Framer Motion presets
│   ├── steps.ts              # Step data model
│   └── utils.ts              # cn() utility
└── public/                   # Static assets (add logo.png here)
```

## Notes

- Add your logo at `/public/logo.png` — referenced in sidebar
- All data is static/mock — no backend needed
- Respects `prefers-reduced-motion` for accessibility
- Google Fonts loaded via CSS `@import` — requires internet for first load

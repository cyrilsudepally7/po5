// lib/buildClaudePrompt.ts

import type { OrgFormData } from './orgFormTypes'

const themeGuide: Record<string, string> = {
  techy:
    'Bold, dark, futuristic aesthetic. Use dark backgrounds (#07080A or similar), electric accent colors (orange, cyan, or neon), monospace fonts for labels, sharp geometric shapes, and subtle glow effects. Think cutting-edge tech startup.',
  community:
    'Warm, inclusive, and approachable. Use bright, friendly colors, rounded corners, human imagery, and copy that feels welcoming. Think vibrant campus club energy — open and fun.',
  professional:
    'Clean, corporate, and trustworthy. Use white/light backgrounds, navy or dark blue accents, structured grid layouts, and formal typography. Think consulting firm or investment club.',
  academic:
    'Scholarly and structured. Use cream or off-white backgrounds, deep greens or maroons, serif-adjacent fonts, and precise layouts. Think honor society or research organization.',
}

// Builds the numbered image attachment list that the user will attach to Claude in order
export function buildImageAttachmentList(data: OrgFormData): { index: number; label: string; filename: string; usage: string }[] {
  const images: { index: number; label: string; filename: string; usage: string }[] = []
  let i = 1

  if (data.logoFile) {
    images.push({ index: i++, label: 'Org Logo', filename: data.logoFile, usage: 'Used in Navbar, Footer, and wherever the org mark appears. Extract the brand colors from this image.' })
  }
  if (data.heroBgFile || data.heroBg) {
    const name = data.heroBgFile || data.heroBg
    images.push({ index: i++, label: 'Hero Background Image', filename: name, usage: 'Full-width hero section background on the Homepage. Use object-cover.' })
  }
  const teamWithPhotos = (data.team || []).filter(m => m.name && m.picture)
  for (const member of teamWithPhotos) {
    images.push({ index: i++, label: `Team Photo — ${member.name} (${member.role})`, filename: member.picture, usage: `Profile photo for ${member.name} on the Team page card.` })
  }
  const slideshow = data.slideshowFiles || []
  for (let s = 0; s < slideshow.length; s++) {
    images.push({ index: i++, label: `About Slideshow Image ${s + 1}`, filename: slideshow[s], usage: 'Image carousel / slideshow on the About page.' })
  }
  const careerLogos = data.careerLogos || []
  for (let c = 0; c < careerLogos.length; c++) {
    images.push({ index: i++, label: `Career/Company Logo ${c + 1}`, filename: careerLogos[c], usage: '"Where Our Members Go" logo carousel on the About page.' })
  }
  const prevSponsors = data.previousSponsors || []
  for (let p = 0; p < prevSponsors.length; p++) {
    images.push({ index: i++, label: `Previous Sponsor Logo ${p + 1}`, filename: prevSponsors[p], usage: 'Sponsor logo grid on the Sponsorships page.' })
  }
  return images
}

export function buildClaudePrompt(rawData: OrgFormData): string {
  const data: OrgFormData = {
    ...rawData,
    heroBgFile: rawData.heroBgFile || rawData.heroBg || '',
    heroBg: rawData.heroBg || rawData.heroBgFile || '',
  }

  const pages = [
    'Homepage',
    'About',
    'Team',
    'Membership',
    'Events',
    data.pages.sponsorships ? 'Sponsorships' : null,
    data.pages.competitions ? 'Competitions' : null,
    'Contact',
  ].filter(Boolean) as string[]

  const theme = data.orgTheme ? themeGuide[data.orgTheme] : 'Modern, clean, and professional.'

  const teamList = data.team
    .filter(m => m.name && m.role)
    .map((m, idx) => {
      const photoRef = m.picture ? `Image ${buildImageAttachmentList(data).find(i => i.filename === m.picture)?.index ?? '?'} (${m.picture})` : 'placeholder photo'
      let line = `- ${m.name} — ${m.role}`
      if (m.major) line += ` | Major: ${m.major}`
      if (m.email) line += ` | Email: ${m.email}`
      line += ` | Photo: ${photoRef}`
      return line
    })
    .join('\n')

  const imageList = buildImageAttachmentList(data)

  const imageAttachmentBlock = imageList.length > 0
    ? `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IMAGE ATTACHMENTS — ATTACHED IN THIS ORDER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The user has attached ${imageList.length} image${imageList.length !== 1 ? 's' : ''} to this message in the following order. Reference them by their Image # throughout the code:

${imageList.map(img => `Image ${img.index}: ${img.label} (${img.filename})\n  → Usage: ${img.usage}`).join('\n\n')}

When referencing these images in code, write the src as: /images/${'{filename}'} (e.g. /images/logo.png). The user will move files into /public/images/ after downloading the project.
`
    : `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IMAGES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
No images were attached. Use Unsplash placeholder URLs or styled gradient divs for all image placeholders. Match colors to the brand palette below.
`

  const colorBlock = [
    data.primaryColor ? `Primary Color: ${data.primaryColor}` : null,
    data.secondaryColor ? `Secondary Color: ${data.secondaryColor}` : null,
    data.accentColor ? `Accent Color: ${data.accentColor}` : null,
  ].filter(Boolean)

  const colorSection = colorBlock.length > 0
    ? `Brand Colors (use these exact hex values throughout the entire site):
${colorBlock.map(c => `  - ${c}`).join('\n')}
${imageList.find(i => i.label === 'Org Logo') ? `  - Additionally, reference the attached logo (Image 1) and extract any secondary palette colors visible in it.` : ''}`
    : `Brand Colors: Use colors that match the "${data.orgTheme || 'professional'}" theme style above. Be intentional and consistent across all pages.`

  const sponsorTiersList = data.sponsorTiers
    .filter(t => t.tierName)
    .map(t => {
      let line = `  - ${t.tierName}`
      if (t.price) line += ` ($${t.price})`
      if (t.benefits) line += `: ${t.benefits}`
      return line
    })
    .join('\n')

  const competitionLinksList = data.competitionLinks
    .filter(c => c.url)
    .map(c => `  - ${c.url}`)
    .join('\n')

  const pillarSection = data.generatePillars
    ? 'Generate 3–4 compelling organizational pillars for this org based on its name, mission, and theme. Each pillar should have a short title and 1–2 sentence description.'
    : data.pillars
        .filter(p => p.title)
        .map(p => `  - ${p.title}: ${p.description}`)
        .join('\n') || '  (none provided — generate 3 relevant pillars based on the org)'

  const missionBlock = data.missionGenerateAI || !data.missionStatement.trim()
    ? `Generate a compelling mission statement for this organization based on its name, theme, and context. It should be 2–3 sentences, inspiring, and specific to what makes this org unique.`
    : `"${data.missionStatement}"`

  const statsBlock = [
    data.activeMembers ? `  - Active Members: ${data.activeMembers}` : null,
    data.yearsFounded ? `  - Years Founded: ${data.yearsFounded}` : null,
    data.eventsPerSemester ? `  - Events per Semester: ${data.eventsPerSemester}` : null,
  ].filter(Boolean).join('\n') || '  (none provided — omit stats section)'

  const membershipBlock =
    data.membershipType === 'paid'
      ? `Paid — $${data.membershipPrice}/semester${data.membershipBenefits ? `\n  Benefits: ${data.membershipBenefits}` : ''}`
      : data.membershipType === 'free'
      ? 'Free — open to all students'
      : 'Free — open to all students'

  const footerLinks = [
    data.instagram ? `Instagram: ${data.instagram}` : null,
    data.linkedin ? `LinkedIn: ${data.linkedin}` : null,
    data.groupme ? `GroupMe: ${data.groupme}` : null,
    `Join Link: ${data.joinLink || data.ctaLink}`,
    `Email: ${data.orgEmail}`,
  ].filter(Boolean).join('\n  ')

  return `You are a senior Next.js 14 engineer and expert UI designer. Your task is to generate a complete, production-ready organization website based on the specifications below.

${imageAttachmentBlock}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ORGANIZATION PROFILE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: ${data.orgName || '[Organization Name]'}
Tagline: ${data.tagline || '[Tagline]'}
Theme Style: ${data.orgTheme || 'professional'}
Mission Statement: ${missionBlock}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECH STACK — USE EXACTLY THESE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Next.js 14 App Router (TypeScript)
- TailwindCSS for all styling
- Framer Motion for animations
- No external UI libraries (shadcn, MUI, etc.)
- No backend / database — all data is static or inline
- Mobile-first responsive design

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN THEME & COLORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${theme}

${colorSection}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PAGES TO INCLUDE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${pages.map(p => `- ${p}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NAVIGATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Logo on the left (use Image 1 if attached, otherwise org name as text)
- Nav links: ${pages.filter(p => p !== 'Homepage' && p !== 'Contact').join(', ')}
- Primary CTA button in navbar: "${data.ctaLabel || 'Join Us'}" → ${data.ctaLink || data.joinLink || '#'}
- Sticky navbar with blur background on scroll
- Mobile hamburger menu

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOMEPAGE (app/page.tsx)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Hero Section:
- Full-viewport hero with background image (use Image 2 if attached, otherwise a gradient matching the brand colors)
- Headline: "${data.orgName || 'Organization Name'}"
- Subheadline: "${data.tagline || 'Your tagline here'}"
- Two CTA buttons: "${data.ctaLabel || 'Join Us'}" (primary) + "Learn More" (secondary, scrolls to about)
- Smooth entrance animations with Framer Motion

Below Hero:
- Brief intro paragraph (2–3 sentences) about the org
- Animated stats row: ${statsBlock !== '  (none provided — omit stats section)' ? `\n${statsBlock}` : 'omit this section'}
- Organizational pillars section:
${pillarSection}
- CTA band: "${data.ctaLabel || 'Join Us'}" button with brief pitch text

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ABOUT PAGE (app/about/page.tsx)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Page hero with title "About Us"
- Hero slideshow / image carousel (use ${data.slideshowFiles.length >= 3 ? data.slideshowFiles.length : 3} images — see attached slideshow images above)
- Mission statement block: ${missionBlock}
- Stats row (if present): ${statsBlock}
- "Where Our Members Go" section: ${data.careerLogos.length > 0 ? `carousel of company/org logos (see attached career logo images above)` : 'omit this section'}
- Pillars section (3–4 values/pillars):
${pillarSection}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TEAM PAGE (app/team/page.tsx) — LAYOUT IS MANDATORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CRITICAL: Regardless of the site theme, the Team page MUST use this exact card format for every team member:

┌─────────────────────────────────┐
│                                 │
│   [Large portrait photo]        │
│   Aspect ratio: ~3:4 or square  │
│   Rounded corners (rounded-2xl) │
│   Full-width within card        │
│                                 │
├─────────────────────────────────┤
│                                 │
│  Full Name (bold, large text)   │
│  Role / Title (muted, smaller)  │
│  Major (linked style — like a   │
│  subtle underline or tag text)  │
│                                 │
│  [Contact]  ← button, left-     │
│              aligned or full    │
│              width. Links to    │
│              mailto: email      │
│                                 │
└─────────────────────────────────┘

Layout rules:
- Grid: 3 columns on desktop, 2 on tablet, 1 on mobile
- Photo area: tall portrait crop (object-cover, object-top), min 280px tall
- Name: font-bold, text-xl or text-2xl, matches theme heading color
- Role: text-sm or text-base, muted/secondary color
- Major: text-sm, styled as a subtle link or tag (underline or lighter color), not a real link unless email given
- Contact button: outlined or filled button, links to mailto:${data.orgEmail || 'contact@yourorg.com'} if no individual email, else individual email
- Hover: subtle lift (translateY -4px) + box-shadow increase on card
- Background of card: match the theme (dark for techy, white/light for professional, warm for community)

Team members:
${teamList || '  (no team members provided — generate 4–6 placeholder team members with realistic names/roles for a student org)'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EVENTS PAGE (app/events/page.tsx)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Page hero: "Events"
- Brief message: "Follow us on Instagram to stay up to date on all our upcoming events."
- Prominent Instagram button: ${data.instagram || '@yourorg'}
- 3–4 placeholder event cards with: name, date, location, short description
- Events styled to match the org theme

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MEMBERSHIP PAGE (app/membership/page.tsx)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Membership type: ${membershipBlock}
- CTA: "${data.ctaLabel || 'Join Now'}" → ${data.ctaLink || data.joinLink || '#'}
- Benefits list (if provided): ${data.membershipBenefits || 'generate 4–6 compelling benefits based on org theme and type'}
- FAQ section with 3–4 common membership questions${data.pages.sponsorships ? `

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SPONSORSHIPS PAGE (app/sponsorships/page.tsx)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Page hero: "Partner With Us"
- Intro paragraph about sponsorship value
- Sponsorship tier cards:
${sponsorTiersList || '  (no tiers provided — generate 3 tiers: Bronze, Silver, Gold with increasing benefits)'}
- Previous sponsors logo grid: ${data.previousSponsors.length > 0 ? `${data.previousSponsors.length} sponsor logos (see attached sponsor logo images)` : 'omit or use placeholder text'}
- CTA: "Become a Sponsor" with contact email: ${data.orgEmail}` : ''}${data.pages.competitions ? `

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COMPETITIONS PAGE (app/competitions/page.tsx)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Page hero: "Competitions"
- Intro section about competition involvement
- Competition links:
${competitionLinksList || '  (no links provided — use placeholder competition names and descriptions)'}
- Registration CTA section` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTACT PAGE (app/contact/page.tsx)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Page hero: "Get In Touch"
- Contact info:
  ${footerLinks}
- Simple contact form (name, email, message) — no backend required, just UI
- Social links row

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FOOTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Org name + tagline on the left
- Nav links in the center
- Social links on the right:
  ${footerLinks}
- Copyright line: "© ${new Date().getFullYear()} ${data.orgName || '[Org Name]'}. All rights reserved."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT — FOLLOW EXACTLY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Output a complete Next.js 14 project. Include ALL of the following files:
1. package.json
2. next.config.js
3. tailwind.config.ts
4. app/layout.tsx (with fonts, global metadata)
5. app/globals.css
6. app/page.tsx (Homepage)
7. components/Navbar.tsx
8. components/Footer.tsx
${pages.filter(p => !['Homepage', 'Contact'].includes(p)).map((p, i) => `${i + 9}. app/${p.toLowerCase()}/page.tsx`).join('\n')}
- app/contact/page.tsx

For each file, output the COMPLETE file content — no truncation, no "[rest of file]" shortcuts, no "..." ellipsis.
Use proper TypeScript types throughout.
All animations should use Framer Motion with tasteful entrance effects.
For images: use the attached images where specified above. For any missing images, use Unsplash placeholder URLs or styled gradient divs.
The site must be fully functional: all links work, all nav items route correctly, mobile menu opens/closes.
Color consistency: every page must use the brand colors defined above — no random or default Tailwind colors.

Begin outputting files now. Start with package.json.`
}

// lib/orgFormTypes.ts

export type OrgTheme = 'techy' | 'community' | 'professional' | 'academic' | ''

export interface TeamMember {
  id: string
  name: string
  major: string
  role: string
  email: string
  picture: string // filename only
}

export interface SponsorTier {
  id: string
  tierName: string
  price: string
  benefits: string
}

export interface Pillar {
  id: string
  title: string
  description: string
}

export interface CompetitionLink {
  id: string
  url: string
}

export interface OrgFormData {
  // ── Section A: Pages & Navbar ──
  pages: {
    sponsorships: boolean
    competitions: boolean
  }
  ctaLabel: string
  ctaLink: string

  // ── Section B: Main Info / Homepage ──
  orgName: string
  logoFile: string
  orgTheme: OrgTheme
  tagline: string
  heroBgFile: string
  heroBg: string
  primaryColor: string
  secondaryColor: string
  accentColor: string

  // ── Section C: Footer ──
  instagram: string
  joinLink: string
  orgEmail: string
  groupme: string
  linkedin: string

  // ── Section D: About ──
  slideshowFiles: string[]
  missionStatement: string
  missionGenerateAI: boolean
  careerLogos: string[]
  activeMembers: string
  yearsFounded: string
  eventsPerSemester: string
  pillars: Pillar[]
  generatePillars: boolean

  // ── Section E: Team ──
  team: TeamMember[]

  // ── Section F: Membership ──
  membershipType: 'paid' | 'free' | ''
  membershipPrice: string
  membershipBenefits: string

  // ── Section G: Sponsorships ──
  sponsorTiers: SponsorTier[]
  previousSponsors: string[]

  // ── Section H: Competitions ──
  competitionLinks: CompetitionLink[]
}

export const defaultOrgFormData: OrgFormData = {
  pages: { sponsorships: false, competitions: false },
  ctaLabel: '',
  ctaLink: '',
  orgName: '',
  logoFile: '',
  orgTheme: '',
  tagline: '',
  heroBgFile: '',
  heroBg: '',
  primaryColor: '',
  secondaryColor: '',
  accentColor: '',
  instagram: '',
  joinLink: '',
  orgEmail: '',
  groupme: '',
  linkedin: '',
  slideshowFiles: [],
  missionStatement: '',
  missionGenerateAI: false,
  careerLogos: [],
  activeMembers: '',
  yearsFounded: '',
  eventsPerSemester: '',
  pillars: [
    { id: 'p1', title: '', description: '' },
    { id: 'p2', title: '', description: '' },
    { id: 'p3', title: '', description: '' },
  ],
  generatePillars: false,
  team: [{ id: 'tm1', name: '', major: '', role: '', email: '', picture: '' }],
  membershipType: '',
  membershipPrice: '',
  membershipBenefits: '',
  sponsorTiers: [{ id: 'st1', tierName: '', price: '', benefits: '' }],
  previousSponsors: [],
  competitionLinks: [{ id: 'cl1', url: '' }],
}

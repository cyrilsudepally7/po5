// lib/storage.ts

import type { OrgFormData } from './orgFormTypes'
import { defaultOrgFormData } from './orgFormTypes'

const ORG_FORM_KEY = 'plinthos_org_form'
const STEP_PROGRESS_KEY = 'plinthos_step_progress'
const WIZARD_STEP_KEY = 'plinthos_wizard_step'

// ── OrgFormData ───────────────────────────────────────────────────

export function getOrgFormData(): OrgFormData {
  if (typeof window === 'undefined') return defaultOrgFormData
  try {
    const raw = localStorage.getItem(ORG_FORM_KEY)
    if (!raw) return defaultOrgFormData
    return { ...defaultOrgFormData, ...JSON.parse(raw) } as OrgFormData
  } catch {
    return defaultOrgFormData
  }
}

export function setOrgFormData(data: OrgFormData): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(ORG_FORM_KEY, JSON.stringify(data))
  } catch {}
}

export function clearOrgFormData(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(ORG_FORM_KEY)
}

// ── Wizard sub-step ───────────────────────────────────────────────

export function getWizardStep(): number {
  if (typeof window === 'undefined') return 0
  try {
    const raw = localStorage.getItem(WIZARD_STEP_KEY)
    return raw ? parseInt(raw, 10) : 0
  } catch {
    return 0
  }
}

export function setWizardStep(step: number): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(WIZARD_STEP_KEY, String(step))
  } catch {}
}

// ── Dashboard step progress ───────────────────────────────────────

export interface StepProgressMap {
  [slug: string]: 'complete' | 'in_progress' | 'not_started'
}

export function getStepProgress(): StepProgressMap {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STEP_PROGRESS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function setStepProgress(slug: string, status: 'complete' | 'in_progress' | 'not_started'): void {
  if (typeof window === 'undefined') return
  try {
    const current = getStepProgress()
    current[slug] = status
    localStorage.setItem(STEP_PROGRESS_KEY, JSON.stringify(current))
  } catch {}
}

// Tracks which steps the user has completed, persisted to localStorage.
const KEY = 'plinthos_completed_steps'

export function getCompletedSlugs(): string[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') } catch { return [] }
}

export function markStepComplete(slug: string): void {
  if (typeof window === 'undefined') return
  const current = getCompletedSlugs()
  if (!current.includes(slug)) {
    try { localStorage.setItem(KEY, JSON.stringify([...current, slug])) } catch {}
  }
}

export function isStepComplete(slug: string): boolean {
  return getCompletedSlugs().includes(slug)
}

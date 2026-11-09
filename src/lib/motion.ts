/** One rhythm for paper, type, and transitions. Values are seconds. */
export const motion = {
  micro: 0.22,
  reveal: 0.72,
  paper: 0.8,
  ease: 'power2.out',
  paperEase: 'power2.inOut',
} as const

export function focusChapter(id: string, instant = false) {
  const chapter = document.getElementById(id)
  if (!chapter) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  chapter.scrollIntoView({ behavior: instant || reduced ? 'instant' : 'smooth', block: 'start' })
  chapter.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
}

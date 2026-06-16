/**
 * Sections available on the landing page.
 * Edit `enabledSections` to show, hide, or reorder blocks without touching components.
 */
export const sectionIds = [
  'hero',
  'categories',
  'experience',
  'operational',
  'products',
  'capacity',
  'about',
  'cta',
] as const

export type SectionId = (typeof sectionIds)[number]

/** Sections rendered top-to-bottom in `App.tsx` */
export const enabledSections: SectionId[] = [
  'hero',
  'categories',
  'experience',
  'operational',
  'products',
  'capacity',
  'about',
  'cta',
]

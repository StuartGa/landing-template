import { lazy, Suspense } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SkipLink } from '@/components/seo/SkipLink'
import { StructuredData } from '@/components/seo/StructuredData'
import { HeroSection } from '@/components/sections/HeroSection'
import { CategoriesSection } from '@/components/sections/CategoriesSection'
import { enabledSections, type SectionId } from '@/config/sections'

const lazySections = {
  experience: lazy(() =>
    import('@/components/sections/ExperienceSection').then((m) => ({ default: m.ExperienceSection })),
  ),
  operational: lazy(() =>
    import('@/components/sections/OperationalSection').then((m) => ({ default: m.OperationalSection })),
  ),
  products: lazy(() =>
    import('@/components/sections/FeaturedProductsSection').then((m) => ({
      default: m.FeaturedProductsSection,
    })),
  ),
  capacity: lazy(() =>
    import('@/components/sections/CapacitySection').then((m) => ({ default: m.CapacitySection })),
  ),
  about: lazy(() =>
    import('@/components/sections/AboutSection').then((m) => ({ default: m.AboutSection })),
  ),
  cta: lazy(() =>
    import('@/components/sections/CtaSection').then((m) => ({ default: m.CtaSection })),
  ),
} as const

function EagerSection({ id }: { id: SectionId }) {
  if (id === 'hero') return <HeroSection />
  if (id === 'categories') return <CategoriesSection />
  return null
}

/**
 * Root landing page composition.
 * Section order and visibility are controlled in `src/config/sections.ts`.
 */
export default function App() {
  const eager = enabledSections.filter((id) => id === 'hero' || id === 'categories')
  const deferred = enabledSections.filter((id) => id !== 'hero' && id !== 'categories')

  return (
    <>
      <StructuredData />
      <SkipLink />
      <Header />
      <main id="main-content">
        {eager.map((id) => (
          <EagerSection key={id} id={id} />
        ))}
        <Suspense fallback={null}>
          {deferred.map((id) => {
            const Component = lazySections[id as keyof typeof lazySections]
            return Component ? <Component key={id} /> : null
          })}
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

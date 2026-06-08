import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { WhatYouBuild } from '@/components/what-you-build'
import { InteractiveDemo } from '@/components/interactive-demo'
import { Features } from '@/components/features'
import { ForWho } from '@/components/for-who'
import { Stats } from '@/components/stats'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <Hero />
      <HowItWorks />
      <WhatYouBuild />
      <InteractiveDemo />
      <Features />
      <ForWho />
      <Stats />
      <Faq />
      <FinalCta />
      <SiteFooter />
    </main>
  )
}

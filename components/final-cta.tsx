'use client'

import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'

export function FinalCta() {
  return (
    <section id="start" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-primary px-6 py-16 text-center shadow-[0_40px_100px_-30px_rgb(79,140,255,0.6)] sm:px-12 sm:py-24">
            {/* subtle accents */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-16 -top-16 size-72 rounded-full bg-primary-foreground/10 blur-3xl" />
              <div className="absolute -bottom-20 -right-10 size-80 rounded-full bg-primary-foreground/10 blur-3xl" />
            </div>

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-medium text-primary-foreground">
                <Sparkles className="size-4" />
                Start free
              </span>
              <h2 className="mx-auto mt-6 max-w-2xl text-balance font-heading text-3xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
                Turn an idea into a working product today.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
                No developers. No complexity. Just describe your idea and let AI
                build it.
              </p>
              <div className="mt-9 flex justify-center">
                <Button
                  nativeButton={false}
                  render={<a href="#top" />}
                  size="lg"
                  variant="secondary"
                  className="group rounded-full bg-card px-8 text-base text-foreground shadow-lg hover:bg-card/90"
                >
                  Start Building Now
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

'use client'

import { MessageSquare, Wand2, Pencil, Share2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const steps = [
  {
    icon: MessageSquare,
    title: 'Describe Your Idea',
    desc: 'Tell AI what you want to build in plain language.',
    step: '01',
  },
  {
    icon: Wand2,
    title: 'AI Creates a Prototype',
    desc: 'AI automatically generates screens and features.',
    step: '02',
  },
  {
    icon: Pencil,
    title: 'Request Changes',
    desc: 'Modify everything using natural language.',
    step: '03',
  },
  {
    icon: Share2,
    title: 'Publish and Share',
    desc: 'Get a live link and QR code instantly.',
    step: '04',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            How it works
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            From thought to live product in four steps
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            No setup, no boilerplate, no waiting on developers. Just describe,
            refine and ship.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="group h-full rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <s.icon className="size-6" />
                  </span>
                  <span className="font-mono text-sm font-semibold text-border">
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

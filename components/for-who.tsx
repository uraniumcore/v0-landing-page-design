'use client'

import {
  Briefcase,
  GraduationCap,
  Presentation,
  Rocket,
  Store,
  Building2,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const audiences = [
  {
    icon: Briefcase,
    title: 'Entrepreneurs',
    desc: 'Launch and test products without a tech team.',
  },
  {
    icon: GraduationCap,
    title: 'Students',
    desc: 'Turn class projects into real working apps.',
  },
  {
    icon: Presentation,
    title: 'Teachers',
    desc: 'Build interactive tools for the classroom.',
  },
  {
    icon: Rocket,
    title: 'Startups',
    desc: 'Ship an MVP in an afternoon, not months.',
  },
  {
    icon: Store,
    title: 'Small Businesses',
    desc: 'Get online and automate everyday tasks.',
  },
  {
    icon: Building2,
    title: 'Corporate Teams',
    desc: 'Spin up internal tools on demand.',
  },
]

export function ForWho() {
  return (
    <section id="for-who" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            For who
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built for everyone with an idea
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <a.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {a.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

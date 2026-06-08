'use client'

import {
  Globe,
  Smartphone,
  Bot,
  Send,
  Database,
  LayoutDashboard,
  Wrench,
  Rocket,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const items = [
  { icon: Globe, title: 'Websites', desc: 'Landing pages & portfolios' },
  { icon: Smartphone, title: 'Mobile Apps', desc: 'Responsive web apps' },
  { icon: Bot, title: 'AI Assistants', desc: 'Smart chat experiences' },
  { icon: Send, title: 'Telegram Bots', desc: 'Automated messaging' },
  { icon: Database, title: 'CRM Systems', desc: 'Manage your customers' },
  { icon: LayoutDashboard, title: 'Dashboards', desc: 'Live data & metrics' },
  { icon: Wrench, title: 'Internal Tools', desc: 'Team productivity apps' },
  { icon: Rocket, title: 'Startup MVPs', desc: 'Validate ideas fast' },
]

export function WhatYouBuild() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Endless possibilities
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What can you build?
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            One studio for every kind of product. Start with a sentence and let
            AI handle the rest.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.06}>
              <div className="group flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

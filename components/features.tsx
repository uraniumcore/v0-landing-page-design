'use client'

import {
  Code2,
  Clock,
  Cpu,
  Eye,
  QrCode,
  Home,
  Palette,
  Layers,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const features = [
  { icon: Code2, title: 'No coding required', desc: 'Build with words, not syntax.' },
  { icon: Clock, title: '15–20 minute creation', desc: 'Go from idea to live fast.' },
  { icon: Cpu, title: 'AI-powered generation', desc: 'Screens and logic, automatically.' },
  { icon: Eye, title: 'Instant preview', desc: 'See changes the moment you ask.' },
  { icon: QrCode, title: 'Share via QR code', desc: 'Open on any device in one scan.' },
  { icon: Home, title: 'Continue at home', desc: 'Pick up your project anytime.' },
  { icon: Palette, title: 'Professional UI design', desc: 'Polished, modern interfaces.' },
  { icon: Layers, title: 'Multiple AI engines', desc: 'The best model for every task.' },
]

export function Features() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Why Vibe Coding Studio
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everything you need, nothing you don&apos;t
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.06}>
              <div className="flex h-full items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">
                  <f.icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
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

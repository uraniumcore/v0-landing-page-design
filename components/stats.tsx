'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { Reveal } from '@/components/reveal'

type Stat = {
  value: number
  suffix: string
  prefix?: string
  label: string
  // when not a counting number, show this instead
  display?: string
}

const stats: Stat[] = [
  { value: 20, suffix: ' min', label: 'Average build time' },
  { value: 100, suffix: '+', label: 'Projects created' },
  { value: 1, suffix: ' idea', label: 'Needed to start' },
  { value: 0, suffix: ' code', label: 'Required' },
]

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1200
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * stat.value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, stat.value])

  return (
    <span ref={ref} className="tabular-nums">
      {stat.prefix}
      {n}
      {stat.suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid grid-cols-2 gap-4 rounded-[28px] border border-border bg-card p-8 shadow-sm sm:p-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  <Counter stat={s} />
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

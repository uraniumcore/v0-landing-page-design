'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'motion/react'
import { Check, Loader2, Sparkles, CornerDownLeft } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const generated = [
  'Landing page',
  'Registration form',
  'Admin dashboard',
  'Mobile version',
]

export function InteractiveDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState<'typing' | 'thinking' | 'building'>(
    'typing',
  )
  const [count, setCount] = useState(0)
  const prompt = 'Build a school registration app'

  useEffect(() => {
    if (!inView) return
    let i = 0
    const typing = setInterval(() => {
      i++
      setTyped(prompt.slice(0, i))
      if (i >= prompt.length) {
        clearInterval(typing)
        setPhase('thinking')
        setTimeout(() => setPhase('building'), 900)
      }
    }, 55)
    return () => clearInterval(typing)
  }, [inView])

  useEffect(() => {
    if (phase !== 'building') return
    if (count >= generated.length) return
    const t = setTimeout(() => setCount((c) => c + 1), 650)
    return () => clearTimeout(t)
  }, [phase, count])

  return (
    <section id="examples" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Interactive demo
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Watch an idea become an app
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            This is exactly what happens when you type your idea into the
            studio.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            ref={ref}
            className="mt-12 overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_30px_80px_-30px_rgb(15,23,42,0.25)]"
          >
            {/* window bar */}
            <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-5 py-3.5">
              <span className="size-3 rounded-full bg-destructive/40" />
              <span className="size-3 rounded-full bg-primary/30" />
              <span className="size-3 rounded-full bg-primary/50" />
              <span className="ml-3 text-xs font-medium text-muted-foreground">
                AlemPlus Studio
              </span>
            </div>

            <div className="grid gap-0 md:grid-cols-2">
              {/* chat */}
              <div className="flex flex-col gap-4 border-b border-border p-6 md:border-b-0 md:border-r">
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-sm text-primary-foreground">
                    {typed}
                    {phase === 'typing' && (
                      <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-primary-foreground align-middle" />
                    )}
                  </div>
                </div>

                {phase !== 'typing' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex max-w-[90%] items-start gap-2.5"
                  >
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                      <Sparkles className="size-4" />
                    </span>
                    <div className="rounded-2xl rounded-bl-md border border-border bg-secondary/60 px-4 py-3 text-sm text-foreground">
                      {phase === 'thinking' ? (
                        <span className="flex items-center gap-2 text-muted-foreground">
                          <Loader2 className="size-3.5 animate-spin" />
                          Designing your app…
                        </span>
                      ) : (
                        'Done! I built a complete school registration app for you. Here is what it includes:'
                      )}
                    </div>
                  </motion.div>
                )}

                <div className="mt-auto flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-muted-foreground">
                  <Sparkles className="size-4 text-primary" />
                  <span className="flex-1">Ask for any change…</span>
                  <CornerDownLeft className="size-4" />
                </div>
              </div>

              {/* output */}
              <div className="bg-secondary/30 p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Generated
                </p>
                <div className="mt-4 space-y-2.5">
                  <AnimatePresence>
                    {generated.slice(0, count).map((g, i) => (
                      <motion.div
                        key={g}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-sm"
                      >
                        <span className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="size-3.5" />
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {g}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {phase === 'building' &&
                    count < generated.length && (
                      <div className="flex items-center gap-3 rounded-xl border border-dashed border-border px-4 py-3">
                        <Loader2 className="size-4 animate-spin text-primary" />
                        <span className="text-sm text-muted-foreground">
                          Generating…
                        </span>
                      </div>
                    )}
                </div>

                {count >= generated.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
                  >
                    Live at school-reg.alemplus.app
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

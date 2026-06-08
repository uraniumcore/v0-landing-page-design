'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowRight,
  Play,
  Check,
  Loader2,
  Sparkles,
  Wifi,
  Signal,
  BatteryFull,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const steps = [
  'Understanding idea',
  'Generating UI',
  'Adding features',
  'Publishing project',
]

function QrCode() {
  // deterministic pseudo-random pattern so it renders the same every time
  const cells = Array.from({ length: 21 * 21 }, (_, i) => {
    const x = i % 21
    const y = Math.floor(i / 21)
    const finder =
      (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13)
    const v = (x * 13 + y * 7 + x * y) % 5
    return finder ? false : v < 2
  })
  return (
    <div className="grid aspect-square w-full grid-cols-[repeat(21,1fr)] gap-[2px] rounded-xl bg-card p-3">
      {cells.map((on, i) => (
        <div
          key={i}
          className={on ? 'rounded-[1px] bg-foreground' : 'bg-transparent'}
        />
      ))}
    </div>
  )
}

export function Hero() {
  const [active, setActive] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (active >= steps.length) {
      const r = setTimeout(() => setDone(true), 500)
      return () => clearTimeout(r)
    }
    const t = setTimeout(() => setActive((a) => a + 1), 1100)
    return () => clearTimeout(t)
  }, [active])

  // loop the demo
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => {
      setDone(false)
      setActive(0)
    }, 4200)
    return () => clearTimeout(t)
  }, [done])

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pt-40"
    >
      {/* soft background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-[6%] top-[30%] h-72 w-72 rounded-full bg-accent/60 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass mx-auto inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-1.5 text-sm font-medium text-muted-foreground lg:mx-0"
            >
              <Sparkles className="size-4 text-primary" />
              From idea to product in 20 minutes
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 text-balance font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl"
            >
              Create Your Own App with{' '}
              <span className="text-gradient">AI in 20 Minutes</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0"
            >
              Describe your idea in plain language and get a working website,
              app, bot or AI assistant with a shareable link and QR code.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
            >
              <Button
                nativeButton={false}
                render={<a href="#start" />}
                size="lg"
                className="group rounded-full px-7 shadow-md"
              >
                Start Creating
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button
                nativeButton={false}
                render={<a href="#examples" />}
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-card px-7 shadow-sm"
              >
                <Play className="size-4" />
                See Demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground lg:justify-start"
            >
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" /> No coding
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" /> Instant preview
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" /> Shareable link
              </span>
            </motion.div>
          </div>

          {/* Animated mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="glass relative rounded-[28px] border border-border/70 p-4 shadow-[0_30px_80px_-20px_rgb(15,23,42,0.25)] sm:p-5">
              {/* prompt bar */}
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="size-4" />
                </span>
                <p className="text-sm leading-relaxed text-foreground">
                  &ldquo;I want an app for robotics club registration&rdquo;
                </p>
              </div>

              {/* workflow */}
              <div className="mt-4 space-y-2">
                {steps.map((step, i) => {
                  const isDone = i < active
                  const isActive = i === active
                  return (
                    <div
                      key={step}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card/80 px-4 py-2.5"
                    >
                      <span className="flex size-5 items-center justify-center">
                        {isDone ? (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
                          >
                            <Check className="size-3" />
                          </motion.span>
                        ) : isActive ? (
                          <Loader2 className="size-4 animate-spin text-primary" />
                        ) : (
                          <span className="size-2 rounded-full bg-border" />
                        )}
                      </span>
                      <span
                        className={
                          isDone || isActive
                            ? 'text-sm font-medium text-foreground'
                            : 'text-sm text-muted-foreground'
                        }
                      >
                        {step}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* result */}
              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 grid grid-cols-[1fr_auto] gap-3 rounded-2xl border border-primary/30 bg-accent/50 p-4">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-primary">
                          Published
                        </p>
                        <p className="mt-1 text-sm font-semibold text-foreground">
                          robotics-club.alemplus.app
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Scan or tap to open on any device
                        </p>
                      </div>
                      <div className="w-20">
                        <QrCode />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* phone mockup */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute -bottom-8 -right-2 hidden w-44 rounded-[2rem] border-[6px] border-foreground/90 bg-card shadow-2xl sm:block"
            >
              <div className="rounded-[1.5rem] bg-background p-3">
                <div className="mb-2 flex items-center justify-between px-1 text-[9px] text-muted-foreground">
                  <span>9:41</span>
                  <span className="flex items-center gap-1">
                    <Signal className="size-2.5" />
                    <Wifi className="size-2.5" />
                    <BatteryFull className="size-2.5" />
                  </span>
                </div>
                <div className="rounded-xl bg-primary px-3 py-3 text-primary-foreground">
                  <p className="text-[11px] font-semibold">Robotics Club</p>
                  <p className="text-[9px] opacity-80">Registration</p>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="h-6 rounded-md bg-secondary" />
                  <div className="h-6 rounded-md bg-secondary" />
                  <div className="h-6 rounded-md bg-secondary" />
                  <div className="h-7 rounded-md bg-primary/90" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

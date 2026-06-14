"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Home,
  TrendingUp,
  Building2,
  KeyRound,
  Truck,
  type LucideIcon,
} from "lucide-react"
import { SERVICES } from "@/lib/site-data"
import { viewportOnce } from "@/lib/motion"

const iconMap: Record<string, LucideIcon> = {
  Home,
  TrendingUp,
  Building2,
  KeyRound,
  Truck,
}

const AUTOPLAY_MS = 6000

export function Services() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const total = SERVICES.length
  const service = SERVICES[active]
  const ActiveIcon = iconMap[service.icon] ?? Home

  const go = useCallback(
    (next: number) => {
      setDirection(next > active ? 1 : -1)
      setActive((next + total) % total)
    },
    [active, total],
  )

  // Manual navigation pauses autoplay briefly, then resumes.
  const manualGo = (next: number) => {
    go(next)
    setPaused(true)
  }

  // Autoplay: advance every AUTOPLAY_MS unless paused.
  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => {
      setDirection(1)
      setActive((prev) => (prev + 1) % total)
    }, AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [active, paused, total])

  // Resume autoplay shortly after a manual interaction.
  useEffect(() => {
    if (!paused) return
    const resume = setTimeout(() => setPaused(false), AUTOPLAY_MS * 1.5)
    return () => clearTimeout(resume)
  }, [paused, active])

  return (
    <section id="services" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-gold">
            What I Offer
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground text-balance sm:text-4xl lg:text-5xl">
            Real Estate Solutions Tailored to You
          </h2>
          <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gold" />
        </motion.div>

        {/* Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="relative mt-12 md:mt-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border shadow-xl lg:grid-cols-5">
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden lg:col-span-3 lg:aspect-auto">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={service.title}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -60 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute left-4 top-4 z-10 rounded-full bg-navy/80 px-4 py-1.5 font-heading text-sm font-semibold text-navy-foreground backdrop-blur-sm">
                {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </div>
            </div>

            {/* Content */}
            <div className="relative flex flex-col justify-center bg-card p-7 sm:p-10 lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    layoutId="magic-ring"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: [1, 1.12, 1] }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold text-gold"
                  >
                    <ActiveIcon size={24} />
                  </motion.div>

                  <h3 className="mt-5 font-heading text-2xl font-bold text-foreground sm:text-3xl">
                    {service.title}
                  </h3>
                  <span className="mt-3 block h-1 w-12 rounded-full bg-gold" />

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <motion.ul
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                    className="mt-6 flex flex-col gap-3"
                  >
                    {service.features.map((feature) => (
                      <motion.li
                        key={feature}
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        className="flex items-start gap-3 text-sm text-foreground/90"
                      >
                        <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-gold/15 text-gold">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {feature}
                      </motion.li>
                    ))}
                  </motion.ul>

                  <motion.div
                    whileHover={{ scale: 1.04, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.4)" }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-7 inline-block"
                  >
                    <Link
                      href="/schedule"
                      className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground"
                    >
                      Learn More
                      <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Arrows */}
          <motion.button
            type="button"
            onClick={() => manualGo(active - 1)}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Previous service"
            className="absolute left-3 top-[33%] z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-colors hover:border-gold hover:text-gold lg:left-4 lg:top-1/2 lg:-translate-y-1/2"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <motion.button
            type="button"
            onClick={() => manualGo(active + 1)}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Next service"
            className="absolute right-3 top-[33%] z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-colors hover:border-gold hover:text-gold lg:right-[40%] lg:top-1/2 lg:-translate-y-1/2"
          >
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>

        {/* Progress dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {SERVICES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => manualGo(i)}
              aria-label={`Go to ${s.title}`}
              className="group relative h-2.5 overflow-hidden rounded-full transition-all duration-300"
              style={{ width: i === active ? 32 : 10 }}
            >
              <span
                className={`block h-full w-full rounded-full transition-colors ${
                  i === active ? "bg-border" : "bg-border group-hover:bg-gold/50"
                }`}
              />
              {i === active && (
                <motion.span
                  key={`fill-${active}-${paused}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={{
                    duration: paused ? 0 : AUTOPLAY_MS / 1000,
                    ease: "linear",
                  }}
                  className="absolute inset-0 origin-left rounded-full bg-gold"
                />
              )}
            </button>
          ))}
        </div>

        {/* Summary items */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SERVICES.map((s, i) => {
            const Icon = iconMap[s.icon] ?? Home
            const isActive = i === active
            return (
              <motion.button
                key={s.title}
                type="button"
                onClick={() => manualGo(i)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-colors ${
                  isActive
                    ? "border-gold bg-gold/5"
                    : "border-border bg-card hover:border-gold/50"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                    isActive ? "bg-gold text-gold-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  <Icon size={18} />
                </span>
                <span className="font-heading text-sm font-semibold leading-tight text-foreground">
                  {s.title}
                </span>
                <span className="text-xs leading-snug text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

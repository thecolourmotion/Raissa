"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Star, StarHalf, ChevronLeft, ChevronRight } from "lucide-react"
import { TESTIMONIALS } from "@/lib/site-data"
import { viewportOnce } from "@/lib/motion"

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating % 1 !== 0
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const isFull = i < full
        const isHalf = i === full && half
        return (
          <motion.span
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 300 }}
          >
            {isHalf ? (
              <StarHalf size={18} className="fill-gold text-gold" />
            ) : (
              <Star
                size={18}
                className={
                  isFull ? "fill-gold text-gold" : "fill-muted text-border"
                }
              />
            )}
          </motion.span>
        )
      })}
    </div>
  )
}

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
}

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0])

  const paginate = (newDir: number) => {
    setState(([prev]) => {
      const next = (prev + newDir + TESTIMONIALS.length) % TESTIMONIALS.length
      return [next, newDir]
    })
  }

  const t = TESTIMONIALS[index]

  return (
    <section id="testimonials" className="bg-background py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl px-6 text-center md:px-12"
      >
        <span className="text-sm font-semibold uppercase tracking-widest text-gold">
          Client Stories
        </span>
        <h2 className="mt-3 font-heading text-3xl font-bold text-foreground text-balance sm:text-4xl lg:text-5xl">
          What My Clients Say
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7 }}
        className="relative mx-auto mt-14 max-w-3xl px-6 md:px-12"
      >
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-lg md:p-12">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-full ring-4 ring-gold/20">
                <Image
                  src={t.avatar || "/placeholder.svg"}
                  alt={t.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4">
                <Stars rating={t.rating} />
              </div>
              <blockquote className="mt-6 text-lg leading-relaxed text-foreground text-pretty">
                {`"${t.quote}"`}
              </blockquote>
              <div className="mt-6">
                <p className="font-heading text-lg font-semibold text-foreground">
                  {t.name}
                </p>
                <p className="text-sm text-muted-foreground">{t.context}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setState([i, i > index ? 1 : -1])}
                className="h-2.5 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 28 : 10,
                  backgroundColor:
                    i === index ? "var(--gold)" : "var(--border)",
                }}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </motion.div>
    </section>
  )
}

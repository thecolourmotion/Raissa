"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { COMMUNITIES } from "@/lib/site-data"
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion"

export function Communities() {
  return (
    <section id="communities" className="bg-muted py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-gold">
            Where You'll Live
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground text-balance sm:text-4xl lg:text-5xl">
            Find the Right Community for Your Lifestyle
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {COMMUNITIES.map((c, i) => (
            <motion.article
              key={c.name}
              variants={fadeUp}
              className={`group relative overflow-hidden rounded-2xl shadow-sm ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="relative h-72 w-full">
                <Image
                  src={c.image || "/placeholder.svg"}
                  alt={`${c.name}, Texas`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent transition-opacity duration-300 group-hover:from-navy/95" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-heading text-2xl font-bold text-navy-foreground">
                  {c.name}
                </h3>
                <p className="mt-1 max-w-xs text-sm text-navy-foreground/80">
                  {c.tagline}
                </p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-gold-foreground opacity-0 transition-all duration-300 group-hover:opacity-100"
                >
                  Explore <ArrowRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

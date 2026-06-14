"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { SKILLS } from "@/lib/site-data"
import { viewportOnce } from "@/lib/motion"

export function About() {
  return (
    <section id="about" className="bg-muted py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border-2 border-gold/40" />
          <div className="relative overflow-hidden rounded-[2rem] bg-background">
            <Image
              src="/images/DFW2.png"
              alt="Raissa Adepoju seated in an elegant modern home office"
              width={800}
              height={900}
              className="h-auto w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-gold">
            Meet Raissa
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground text-balance sm:text-4xl lg:text-5xl">
            Your Trusted DFW Real Estate Partner
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            With over 5 years of real estate investing experience, Raissa bought
            her first property at 24 and has helped buy and sell 20+ units across
            personal and investment portfolios. A licensed agent with a
            Bachelor&apos;s in Finance and an MBA, she combines deep market
            knowledge with a genuine passion for helping families find their
            place in DFW — whether buying, selling, or investing.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-medium text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

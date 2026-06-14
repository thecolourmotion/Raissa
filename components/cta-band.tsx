"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 md:py-28">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-3xl px-6 text-center md:px-12"
      >
        <h2 className="font-heading text-3xl font-bold text-navy-foreground text-balance sm:text-4xl lg:text-5xl">
          Ready to Make Your Next Move?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-navy-foreground/75">
          Let&apos;s talk about your goals and create a strategy that works for
          you.
        </p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="mt-8 inline-block"
        >
          <Link
            href="/schedule"
            className="inline-block rounded-full bg-gold px-8 py-4 text-sm font-semibold text-gold-foreground shadow-lg transition-shadow hover:shadow-xl"
          >
            Schedule Free Consultation
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

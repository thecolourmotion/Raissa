"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import { ConsultationForm } from "@/components/consultation-form"

export default function SchedulePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Ambient accents */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-navy/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-gold"
          >
            <ArrowLeft
              size={18}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Home
          </Link>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 max-w-2xl"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-gold">
            Let&apos;s Connect
          </span>
          <h1 className="mt-3 font-heading text-4xl font-bold text-foreground text-balance sm:text-5xl">
            Schedule Your Free Consultation
          </h1>
          <span className="mt-5 block h-1 w-16 rounded-full bg-gold" />
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Share your details and let me know which service you&apos;re
            interested in. I&apos;ll reach out shortly to discuss your real
            estate goals across Dallas-Fort Worth.
          </p>
        </motion.div>

        {/* Form */}
        <div className="mt-10">
          <ConsultationForm />
        </div>
      </div>
    </main>
  )
}

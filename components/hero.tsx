"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-12 lg:grid-cols-2 lg:gap-8">
        {/* Left */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <h1 className="font-heading text-4xl font-bold leading-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="block"
            >
              Helping Families
            </motion.span>
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="relative inline-block text-gold"
            >
              Buy, Sell &amp; Relocate
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.9, duration: 0.7, ease: "easeOut" }}
                className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-gold/40"
              />
            </motion.span>
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="block"
            >
              Across Dallas-Fort Worth
            </motion.span>
          </h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground"
          >
            Personalized real estate guidance with local expertise you can
            trust.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/schedule"
                className="block rounded-full bg-gold px-7 py-3.5 text-center text-sm font-semibold text-gold-foreground shadow-sm transition-shadow hover:shadow-lg"
              >
                Schedule Consultation
              </Link>
            </motion.div>
            <motion.a
              href="#communities"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-navy/30 px-7 py-3.5 text-center text-sm font-semibold text-foreground transition-colors hover:border-navy hover:bg-navy hover:text-navy-foreground"
            >
              Explore DFW Communities
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-lg"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 top-8 z-0 h-64 w-64 rounded-full bg-gold/15 blur-2xl"
          />
          <div className="relative z-10 overflow-hidden rounded-[2rem] bg-muted">
            <Image
              src="/images/raissa-hero.png"
              alt="Raissa Adepoju, DFW real estate agent, standing confidently in a red dress"
              width={900}
              height={1100}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="absolute bottom-6 left-0 z-20 rounded-2xl bg-background/95 px-6 py-3 shadow-lg backdrop-blur-sm"
          >
            <span className="font-heading text-2xl italic text-navy">
              Raissa Adepoju
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

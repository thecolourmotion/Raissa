"use client"

import { motion } from "framer-motion"
import { Home, TrendingUp, Truck, MapPin } from "lucide-react"
import { VALUE_BAND } from "@/lib/site-data"
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion"

const icons = { Home, TrendingUp, Truck, MapPin }

export function ValueBand() {
  return (
    <section className="bg-navy py-16 md:py-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:grid-cols-2 md:px-12 lg:grid-cols-4"
      >
        {VALUE_BAND.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons]
          return (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon size={26} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-navy-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/70">
                {item.text}
              </p>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}

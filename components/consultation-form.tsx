"use client"

import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Check,
  Home,
  TrendingUp,
  Building2,
  KeyRound,
  Truck,
  type LucideIcon,
} from "lucide-react"
import { SERVICES } from "@/lib/site-data"

const iconMap: Record<string, LucideIcon> = {
  Home,
  TrendingUp,
  Building2,
  KeyRound,
  Truck,
}

const fields = [
  { id: "firstName", label: "First Name", type: "text", autoComplete: "given-name" },
  { id: "lastName", label: "Last Name", type: "text", autoComplete: "family-name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email" },
  { id: "phone", label: "Phone Number", type: "tel", autoComplete: "tel" },
] as const

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export function ConsultationForm() {
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center rounded-3xl border border-border bg-card px-6 py-16 text-center shadow-xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 text-gold"
        >
          <Check size={40} />
        </motion.div>
        <h2 className="mt-6 font-heading text-3xl font-bold text-foreground">
          Request Sent!
        </h2>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
          Thank you for reaching out{selectedService ? ` about ${selectedService}` : ""}.
          Raissa will be in touch with you shortly to schedule your consultation.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={container}
      initial="hidden"
      animate="visible"
      className="rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-9"
    >
      {/* Contact fields */}
      <motion.div variants={item} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <FormField key={field.id} {...field} />
        ))}
      </motion.div>

      {/* Service selection */}
      <motion.div variants={item} className="mt-9">
        <h3 className="font-heading text-lg font-semibold text-foreground">
          Select a Service
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Which service are you interested in?
        </p>

        <input type="hidden" name="service" value={selectedService ?? ""} required />

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] ?? Home
            const isSelected = selectedService === service.title
            return (
              <motion.button
                key={service.title}
                type="button"
                onClick={() => setSelectedService(service.title)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                animate={{ scale: isSelected ? 1.02 : 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                aria-pressed={isSelected}
                className={`relative flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  isSelected
                    ? "border-gold bg-gold/10"
                    : "border-border bg-background hover:border-gold/50"
                }`}
              >
                <span
                  className={`flex h-10 w-10 flex-none items-center justify-center rounded-full transition-colors ${
                    isSelected ? "bg-gold text-gold-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  <Icon size={18} />
                </span>
                <span className="font-heading text-sm font-semibold leading-tight text-foreground">
                  {service.title}
                </span>
                <AnimatePresence>
                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-gold-foreground"
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      {/* Submit */}
      <motion.div variants={item} className="mt-9">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full rounded-full bg-gold px-7 py-4 text-sm font-semibold text-gold-foreground shadow-sm transition-shadow hover:shadow-lg sm:w-auto sm:px-10"
        >
          Submit Request
        </motion.button>
      </motion.div>
    </motion.form>
  )
}

function FormField({
  id,
  label,
  type,
  autoComplete,
}: {
  id: string
  label: string
  type: string
  autoComplete: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-foreground/80">
        {label}
      </label>
      <motion.input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        whileFocus={{ scale: 1.01 }}
        placeholder={label}
        className="rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/30"
      />
    </div>
  )
}

"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin } from "lucide-react"

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function TiktokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  )
}

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/raissa_realestate_dfw",
    Icon: InstagramIcon,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@raitherealtor",
    Icon: TiktokIcon,
  },
]

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border bg-background py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-heading text-lg font-bold text-gold">
                R
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-base font-semibold text-foreground">
                  Raissa Adepoju
                </span>
                <span className="text-xs tracking-wide text-muted-foreground">
                  DFW Realtor
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Personalized real estate guidance with local expertise you can
              trust.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-foreground">
              Get in Touch
            </h3>
            <ul className="mt-5 flex flex-col gap-4 text-sm text-muted-foreground">
              <li>
                <a
                  href="tel:+19729036847"
                  className="flex items-center gap-3 transition-colors hover:text-gold"
                >
                  <Phone size={16} className="text-gold" />
                  +1 (972) 903-6847
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@raissaadepoju.com"
                  className="flex items-center gap-3 transition-colors hover:text-gold"
                >
                  <Mail size={16} className="text-gold" />
                  hello@raissaadepoju.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-gold" />
                Serving Dallas, Texas — The DFW Metroplex
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-foreground">
              Follow Along
            </h3>
            <div className="mt-5 flex gap-4">
              {socials.map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:bg-gold hover:text-gold-foreground"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} Raissa Adepoju — DFW Realtor. All
            rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-gold">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

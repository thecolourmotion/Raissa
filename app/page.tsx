import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ValueBand } from "@/components/value-band"
import { Services } from "@/components/services"
import { Communities } from "@/components/communities"
import { Testimonials } from "@/components/testimonials"
import { About } from "@/components/about"
import { Faq } from "@/components/faq"
import { CtaBand } from "@/components/cta-band"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ValueBand />
      <Services />
      <Communities />
      <Testimonials />
      <About />
      <Faq />
      <CtaBand />
      <Footer />
    </main>
  )
}

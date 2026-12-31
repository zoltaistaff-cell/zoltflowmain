import { SiteHeader } from "@/components/site-header"
import { WealthWorkflowDemo } from "@/components/wealth-workflow-demo"
import { Hero } from "@/components/hero"
import { OffersBento } from "@/components/offers-bento"
import { HowItWorks } from "@/components/how-it-works"
import { FounderSection } from "@/components/founder-section"
import { Faq } from "@/components/faq"
import { ContactForm } from "@/components/contact-form"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <WealthWorkflowDemo />
        <OffersBento />
        <HowItWorks />
        <FounderSection />
        <Faq />
        <ContactForm />
      </main>
      <SiteFooter />
    </div>
  )
}

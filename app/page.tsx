import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { BusinessProblems } from "@/components/business-problems"
import { OffersBento } from "@/components/offers-bento"
import { IndustriesSection } from "@/components/industries-section"
import { AutomationStudio } from "@/components/automation-studio"
import { HowItWorks } from "@/components/how-it-works"
import { RoiEstimator } from "@/components/roi-estimator"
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
        <BusinessProblems />
        <OffersBento />
        <IndustriesSection />
        <AutomationStudio />
        <HowItWorks />
        <RoiEstimator />
        <FounderSection />
        <Faq />
        <ContactForm />
      </main>
      <SiteFooter />
    </div>
  )
}

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "@/components/ui/reveal"

const faqs = [
  {
    q: "Will this replace our internal agents or licensed ISAs?",
    a: "No. ZoltFlow acts as an autonomous multiplier. It absorbs the high-frequency, repetitive burden of 24/7 inbound inquiry triage and basic qualification so your licensed agents can focus exclusively on client relationships, property walkthroughs, negotiations, and closings. It is equivalent to having a tireless assistant working around the clock without payroll drag.",
  },
  {
    q: "Which CRMs, MLS tools, and software platforms are supported?",
    a: "We provide native integrations with Follow Up Boss, Salesforce, KvCORE, Buildium, AppFolio, HubSpot, and Zoho, alongside webhook synchronizations for custom lead capture portals (Zillow, Realtor.com, personal brokerage sites). If your brokerage uses a proprietary internal CRM, we construct a tailored API connector during onboarding.",
  },
  {
    q: "How does the AI handle diverse property types and complex listings?",
    a: "Whether your portfolio encompasses high-density residential sales, luxury estates, commercial leases, or multi-family property management, the system is explicitly vectorized with your listings, pricing guidance, HOA guidelines, and local market nuances. It never gives inaccurate property specifications.",
  },
  {
    q: "What happens when an inquiry requires human judgment or luxury discretion?",
    a: "Our Executive Human-in-the-Loop protocol immediately flags high-net-worth buyers, complex commercial terms, or dissatisfied callers. The system performs an instant warm transfer to your designated broker or delivers an instant SMS/email dossier containing the full conversation history.",
  },
  {
    q: "What is the expected deployment timeline?",
    a: "Typically 5 to 7 business days from initial architecture kickoff. We configure your knowledge base, establish encrypted CRM connections, conduct end-to-end sandbox testing, and hold a 45-minute orientation with your team.",
  },
  {
    q: "What should we expect during the 15-minute discovery call?",
    a: "We conduct an objective review of your current inbound inquiry cadence, audit after-hours leakage, and review your current CRM workflow. We will demonstrate how our system would interface with your actual listings and outline exact ROI projections. There is zero obligation.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="border-b border-border/70">
      <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Inquiry Clarifications
            </p>
            <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Frequently addressed questions by real estate leaders.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Everything you need to know about integrating autonomous lead infrastructure into your brokerage operations.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <Accordion collapsible className="w-full divide-y divide-border/60 rounded-xl border border-border/80 bg-card/75 px-6 sm:px-8 surface-specular">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`} className="border-border/60 py-1">
                <AccordionTrigger className="py-5 text-left font-heading text-base font-medium text-foreground">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}

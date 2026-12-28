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
    a: "No. The intended workflow handles repetitive intake, initial qualification, and routine follow-up drafts so licensed agents can focus on client relationships, tours, disclosures, and negotiations. Human judgment remains required for binding terms and regulated advice.",
  },
  {
    q: "Which CRMs, MLS tools, and software platforms are supported?",
    a: "Target platforms include Follow Up Boss, Salesforce, KvCORE, Buildium, AppFolio, HubSpot, and Zoho, along with webhook-based web forms. Live connector availability is not pre-verified by this site — exact API access, rate limits, and authentication requirements are checked during scoping before any build commitment.",
  },
  {
    q: "Can the AI make mistakes or give inaccurate listing details?",
    a: "Yes — like any AI system, it is not error-free. Workflows are designed to rely on brokerage-approved listing facts, pricing guidance, and HOA rules, and to escalate rather than guess when information is missing or ambiguous. Teams should review transcripts and keep source data current.",
  },
  {
    q: "What happens when an inquiry requires human judgment?",
    a: "Escalation rules are defined during scoping for high-priority buyers, complex leasing or commercial terms, legal or fair-housing-sensitive questions, and dissatisfied callers. Depending on your setup, the intended handoff alerts a designated team member with the conversation summary or routes the contact directly.",
  },
  {
    q: "What is the expected implementation timeline?",
    a: "Timelines depend on workflow complexity, CRM and calendar API access, messaging compliance checks, and sandbox testing with your team. We confirm a realistic schedule during scoping rather than promising a fixed turnaround upfront.",
  },
  {
    q: "What happens after I submit the briefing request form?",
    a: "Submitting the form saves your request — it does not automatically book a calendar slot or enable any live integration. Our team reviews your note and follows up by email from zolt.ai.staff@gmail.com within 24 business hours to coordinate a 15-minute briefing. We review your current inquiry flow, walk through illustrative assumptions, and flag what would need verification.",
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

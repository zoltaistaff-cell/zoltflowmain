import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "@/components/ui/reveal"
import { CONTACT_EMAIL } from "@/lib/content"

const faqs = [
  {
    q: "Who is ZoltFlow built for?",
    a: "Businesses with high customer value, complex inquiry flows, and heavy administrative work. Our primary target markets include real estate, wealth management, mortgage, insurance, investment firms, luxury businesses, and high-ticket professional services.",
  },
  {
    q: "Does ZoltFlow give financial, lending, or insurance advice?",
    a: "No. ZoltFlow provides administrative and communication workflow automation only. We do not build tools that make investment recommendations, underwriting decisions, credit eligibility determinations, or binding legal statements.",
  },
  {
    q: "Which CRMs and software tools can you connect?",
    a: "We work with platforms that offer reliable APIs or webhooks, such as Salesforce, HubSpot, Follow Up Boss, Wealthbox, Redtail, Zoho, Buildium, AppFolio, and custom web forms. Exact compatibility is verified during discovery before any build begins.",
  },
  {
    q: "Can AI automation make mistakes?",
    a: "Yes. No automated system is completely error-free. We constrain replies using approved business information, test edge cases before launch, and set clear handoff rules so uncertain or sensitive questions go directly to your team.",
  },
  {
    q: "How long does implementation take?",
    a: "Timelines depend on workflow scope, API permissions, messaging compliance steps, and sandbox testing with your team. We share a realistic schedule once we review your requirements on the strategy call.",
  },
  {
    q: "What happens after I submit the contact form?",
    a: `Your request is saved for review. It does not automatically book a calendar slot. Our team follows up by email from ${CONTACT_EMAIL} within one business day to coordinate a strategy call.`,
  },
]

export function Faq() {
  return (
    <section id="faq" className="cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-4xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="mb-10 text-center">
            <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
              Frequently asked questions.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Clear answers about how we work, what automation covers, and where human judgment stays required.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <Accordion
            collapsible
            className="w-full divide-y divide-border/60 rounded-xl border border-border/80 bg-card/80 px-5 sm:px-8 surface-specular"
          >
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

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { CONTACT_EMAIL } from "@/lib/content"

const faqs = [
  {
    q: "Who is ZoltFlow built for?",
    a: "We work with businesses across the wealth market, including investment firms, lenders, insurance brokers, real estate businesses, and related services.",
  },
  {
    q: "Who handles financial advice?",
    a: "Qualified professionals on your team handle financial advice, product recommendations, and regulated decisions. ZoltFlow takes care of routine administrative tasks.",
  },
  {
    q: "Which CRMs and software tools can you connect?",
    a: "We can review tools such as Salesforce, HubSpot, and industry-specific software. We confirm what your software and plan support before we build.",
  },
  {
    q: "Can AI automation make mistakes?",
    a: "Yes. We test replies against information your firm approves and set rules for sending sensitive or unclear requests to your team.",
  },
  {
    q: "How long does implementation take?",
    a: "It depends on the tasks you choose and the tools you use. We’ll discuss a timeline on the first call.",
  },
  {
    q: "What happens after I submit the contact form?",
    a: `We’ll email you from ${CONTACT_EMAIL} within one business day to arrange a call.`,
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-b border-border/70 bg-background">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
        <Accordion className="rounded-2xl border border-border/80 bg-card/60 px-5 sm:px-8">
          <AccordionItem value="faq">
            <AccordionTrigger headingLevel="h2" className="py-5 text-lg sm:text-xl">
              Frequently asked questions
            </AccordionTrigger>
            <AccordionContent keepMounted className="pb-4">
              <Accordion className="divide-y divide-border/60 border-t border-border/60">
                {faqs.map(({ q, a }) => (
                  <AccordionItem key={q} value={q} className="border-border/60">
                    <AccordionTrigger className="py-4">{q}</AccordionTrigger>
                    <AccordionContent className="max-w-2xl pb-4 text-sm leading-relaxed text-muted-foreground">
                      {a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}

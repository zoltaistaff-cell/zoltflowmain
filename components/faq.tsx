import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "Will this replace my agents or ISAs?",
    a: "No. This handles the repetitive inquiry responses and initial qualification so your agents can focus on showings, negotiations, and closings. It's like having an ISA that works 24/7 without the salary. Your team still handles complex questions, negotiations, and everything that benefits from a human touch.",
  },
  {
    q: "What CRM and tools do you integrate with?",
    a: "Salesforce, Follow Up Boss, KvCORE, Buildium, AppFolio, Zillow, Realtor.com, and most major platforms. If you're on something else, we'll assess compatibility on our call.",
  },
  {
    q: "How does this handle different property types?",
    a: "Whether you're in residential sales, commercial leasing, property management, or luxury real estate — the AI is configured specifically for your business. It learns your listings, your processes, and your qualifying criteria.",
  },
  {
    q: "What happens when the AI can't handle something?",
    a: "High-value leads and complex situations get forwarded to your team immediately with full context. The caller gets transferred, and your agent receives a summary of the conversation so far. You always stay in control of important deals.",
  },
  {
    q: "How quickly can this be set up?",
    a: "Typically 5-10 business days from our kickoff. We configure the system, connect your CRM and listing platforms, and train your team. Training takes one session, usually under an hour.",
  },
  {
    q: "What does the discovery call involve?",
    a: "About 15 minutes. We ask about your current lead volume, how you handle after-hours inquiries now, and what tools you use. We'll show you exactly what this would handle for your business and answer any questions. No commitment, no pressure.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="border-b border-border/60">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">Questions</p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            What real estate professionals usually ask.
          </h2>
        </div>

        <Accordion collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.q} value={`item-${i}`} className="border-border/60">
              <AccordionTrigger className="text-left font-heading text-base font-medium hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

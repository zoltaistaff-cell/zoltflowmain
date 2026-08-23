export function FounderSection() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">Why we exist</p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Built by operators who saw the problem firsthand.
          </h2>

          <div className="mt-8 space-y-6 text-pretty leading-relaxed text-muted-foreground">
            <p>
              I spent years watching good agents and property managers lose deals to a problem that shouldn&apos;t exist: unanswered inquiries. Not because they didn&apos;t care, but because responding to every lead instantly, around the clock, is impossible for any team.
            </p>
            <p>
              AI changed what&apos;s possible. For the first time, a small brokerage or property management company can offer the responsiveness of a 50-person call center without the overhead. But most solutions are built for enterprises and priced accordingly.
            </p>
            <p>
              We started with real estate because the stakes are highest. Every missed call could be a six-figure listing. Every unanswered inquiry is a buyer who went to another agent. Your team is already stretched thin between showings, negotiations, and closings. You shouldn&apos;t have to choose between answering phones and serving the clients in front of you.
            </p>
            <p className="text-foreground font-medium">
              ZoltFlow exists to make sure no lead slips through the cracks, and no real estate team has to drown in phone calls to make it happen.
            </p>

            <div className="pt-2">
              <p className="font-heading font-semibold text-foreground">David Zolt</p>
              <p className="text-sm text-muted-foreground">AI Automation Architect, ZoltFlow</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 rounded-xl border border-border/60 bg-card/40 p-8 sm:grid-cols-3">
          <div>
            <h3 className="font-heading font-semibold text-foreground">Why AI automation</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Modern AI can handle real conversations, not just menu trees. It can understand intent, qualify leads, answer property questions, and schedule showings the way a trained ISA would.
            </p>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">Why real estate</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Real estate runs on speed-to-lead. Studies show that responding within 5 minutes makes you 100x more likely to connect. Most agents take hours. AI closes that gap instantly.
            </p>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">Why now</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The technology has matured, but most solutions are still built for large enterprises. We&apos;re making enterprise-grade lead capture accessible for independent agents and growing teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

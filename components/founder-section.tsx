import { Reveal } from "@/components/ui/reveal"

export function FounderSection() {
  return (
    <section id="about" className="cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <Reveal>
          <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
            About ZoltFlow
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            David Zolt founded ZoltFlow to make routine office work easier. We start by reviewing a task
            that takes up your team’s time, then build and test a workflow around the tools you already use.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

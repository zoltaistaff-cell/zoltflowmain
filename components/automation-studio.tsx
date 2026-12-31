"use client"

import * as React from "react"
import {
  MessageSquare,
  GitBranch,
  Calendar,
  Layers,
  BarChart3,
  Send,
  Sparkles,
  Check,
  Trash2,
  PhoneIncoming,
  Globe,
  Mail,
  MessageCircle,
  Play,
  RotateCcw,
  Clock,
  Info,
  Smartphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { Odometer } from "@/components/ui/odometer"
import { AnimatedCheck } from "@/components/ui/animated-check"
import { AvatarFan } from "@/components/ui/avatar-fan"
import { DragLiftList, type DragRuleItem } from "@/components/ui/drag-lift"
import { SwipeRow } from "@/components/ui/swipe-row"
import { DepthCarousel, type DepthCarouselItem } from "@/components/ui/depth-carousel"
import { useToast } from "@/components/ui/toast-stack"
import {
  INDUSTRIES,
  INDUSTRY_MAP,
  type IndustryProfile,
  type IndustrySlug,
  type StudioQueueItem,
} from "@/lib/content"
import { cn } from "@/lib/utils"

type DemoTab = "qualification" | "followup" | "scheduling" | "channels" | "dashboard"

const TABS: { id: DemoTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "qualification", label: "Inquiry & Qualification", icon: MessageSquare },
  { id: "followup", label: "Follow-Up & Routing", icon: GitBranch },
  { id: "scheduling", label: "Appointments", icon: Calendar },
  { id: "channels", label: "Inbox Triage", icon: Layers },
  { id: "dashboard", label: "Activity Summary", icon: BarChart3 },
]

const INTEGRATIONS_3D: DepthCarouselItem[] = [
  {
    id: "crm",
    badge: "CRM Systems",
    title: "Salesforce, HubSpot & Zoho",
    subtitle:
      "Target CRM workflows covering structured contact creation, summary notes, tagging, and team assignment where API permissions allow.",
    details: ["Field Mapping", "Summary Notes", "Owner Routing"],
    syncLatency: "API Scoped",
  },
  {
    id: "wealth",
    badge: "Advisory Stacks",
    title: "Wealthbox & Redtail",
    subtitle:
      "Administrative intake notes, meeting prep tasks, and onboarding reminder tracking tailored to financial advisory practices.",
    details: ["Admin Intake", "Prep Tasks", "Review Reminders"],
    syncLatency: "API Scoped",
  },
  {
    id: "realestate",
    badge: "Property Stacks",
    title: "Follow Up Boss, Buildium & AppFolio",
    subtitle:
      "Inquiry logging, leasing pre-screening summaries, and showing coordination connected to compatible brokerage and property tools.",
    details: ["Inquiry Tags", "Leasing Notes", "Showing Windows"],
    syncLatency: "API Scoped",
  },
  {
    id: "lending-insurance",
    badge: "Lending & Insurance",
    title: "Encompass, Applied Epic & HawkSoft",
    subtitle:
      "Workflow coordination for document-request reminders, quote categorization, and renewal check-ins under licensed staff review.",
    details: ["Category Routing", "Renewal Dates", "Task Handoff"],
    syncLatency: "API Scoped",
  },
  {
    id: "channels",
    badge: "Channels",
    title: "Web, Voice, SMS & Email",
    subtitle:
      "Unifies configured intake channels into one reviewable summary with consent and opt-out rules built into follow-up steps.",
    details: ["Web Forms", "Voice & SMS", "Consent Rules"],
    syncLatency: "Configured",
  },
]

interface AutomationStudioProps {
  initialIndustry?: IndustrySlug
  hideIndustrySelector?: boolean
  showEcosystemCarousel?: boolean
  embedded?: boolean
}

export function AutomationStudio({
  initialIndustry = "real-estate",
  hideIndustrySelector = false,
  showEcosystemCarousel = true,
  embedded = false,
}: AutomationStudioProps) {
  const [selectedSlug, setSelectedSlug] = React.useState<IndustrySlug>(initialIndustry)
  const [activeTab, setActiveTab] = React.useState<DemoTab>("qualification")

  React.useEffect(() => {
    const onSelect = (e: Event) => {
      const slug = (e as CustomEvent<IndustrySlug>).detail
      if (slug && slug in INDUSTRY_MAP) {
        setSelectedSlug(slug)
        setActiveTab("qualification")
      }
    }
    window.addEventListener("zoltflow:select-studio-industry", onSelect)
    return () => window.removeEventListener("zoltflow:select-studio-industry", onSelect)
  }, [])

  const industry = INDUSTRY_MAP[selectedSlug]

  return (
    <section id="automation-studio" aria-label="Interactive workflow studio" className="bg-background">
      <div className={cn("mx-auto max-w-6xl px-5 sm:px-8", embedded ? "py-6 sm:py-8" : "py-16 sm:py-20")}>
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            {!embedded && (
              <div className="max-w-2xl">
                <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
                  {hideIndustrySelector ? "Explore the workflow" : "Explore workflows by industry"}
                </h2>
                <p className="mt-3 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
                  Try an inquiry, a follow-up, or a meeting request to see how it reaches the right person.
                </p>
              </div>
            )}

            <div
              role="note"
              className="inline-flex max-w-md items-start gap-2.5 rounded-xl border border-primary/35 bg-primary/[0.06] px-4 py-3 text-xs leading-relaxed text-foreground"
            >
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Simulated preview.</strong> This demo uses sample conversations, calendars, and activity.
              </span>
            </div>
          </div>
        </Reveal>

        {/* Industry Selector */}
        {!hideIndustrySelector && (
          <Reveal delayMs={40}>
            <div
              role="group"
              aria-label="Select industry demonstration"
              className="mb-5 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:pb-0"
            >
              {INDUSTRIES.map((item) => {
                const selected = item.slug === selectedSlug
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedSlug(item.slug)}
                    className={cn(
                      "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200",
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border/80 bg-card/65 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {item.shortName}
                  </button>
                )
              })}
            </div>
          </Reveal>
        )}

        {/* Workflow Tab Bar */}
        <Reveal delayMs={70}>
          <div
            role="tablist"
            aria-label={`${industry.name} workflow steps`}
            className="mb-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:pb-0"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  id={`studio-tab-${tab.id}`}
                  aria-controls={`studio-panel-${tab.id}`}
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all duration-200 surface-specular",
                    selected
                      ? "border-primary/55 bg-secondary text-foreground shadow-xs"
                      : "border-border/75 bg-card/60 text-muted-foreground hover:border-primary/35 hover:text-foreground"
                  )}
                >
                  <Icon className={cn("size-3.5", selected ? "text-primary" : "")} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Active Stage */}
        <Reveal delayMs={100}>
          <SpecularCard featured className="p-5 sm:p-8">
            <div
              role="tabpanel"
              id={`studio-panel-${activeTab}`}
              aria-labelledby={`studio-tab-${activeTab}`}
            >
              {activeTab === "qualification" && (
                <QualificationDemo key={`q-${industry.slug}`} industry={industry} />
              )}
              {activeTab === "followup" && (
                <FollowUpDemo key={`f-${industry.slug}`} industry={industry} />
              )}
              {activeTab === "scheduling" && (
                <SchedulingDemo key={`s-${industry.slug}`} industry={industry} />
              )}
              {activeTab === "channels" && (
                <MultiChannelDemo key={`c-${industry.slug}`} industry={industry} />
              )}
              {activeTab === "dashboard" && (
                <DashboardDemo key={`d-${industry.slug}`} industry={industry} />
              )}
            </div>
            <div className="mt-6 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
              <strong className="font-medium text-foreground">Human oversight:</strong>{" "}
              {industry.humanBoundary}
            </div>
          </SpecularCard>
        </Reveal>

        {/* 3D Perspective Ecosystem Carousel */}
        {showEcosystemCarousel && (
          <Reveal delayMs={130}>
            <div className="mt-16 sm:mt-20">
              <div className="mb-8 text-center">
                <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl text-foreground">
                  Compatible business tools we work around.
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-xs sm:text-sm text-muted-foreground">
                  Representative platforms across our target industries. Exact connector availability depends on your plan, API access, and security requirements.
                </p>
              </div>
              <DepthCarousel items={INTEGRATIONS_3D} />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* A. Inquiry Qualification + Team Routing Avatar Fan                         */
/* -------------------------------------------------------------------------- */
function QualificationDemo({ industry }: { industry: IndustryProfile }) {
  const { pushToast } = useToast()
  const { studio } = industry
  const [step, setStep] = React.useState(studio.messages.length)
  const [assignedIdx, setAssignedIdx] = React.useState(0)
  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([])

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
    }
  }, [])

  const replay = () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    setStep(1)

    studio.messages.slice(1).forEach((_, idx) => {
      const nextStep = idx + 2
      const t = setTimeout(() => {
        setStep(nextStep)
        if (nextStep === studio.messages.length) {
          pushToast({
            title: "Inquiry routed to team member",
            description: `${industry.shortName} summary assigned to ${studio.team[assignedIdx]?.name ?? studio.team[0].name}.`,
            tone: "success",
          })
        }
      }, (idx + 1) * 580)
      timersRef.current.push(t)
    })
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="flex flex-col justify-between lg:col-span-7">
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
            <div>
              <p className="font-heading text-sm font-semibold text-foreground">
                {studio.transcriptTitle}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {industry.name}
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={replay}
              className="rounded-full text-xs cursor-pointer"
            >
              <Play className="size-3" aria-hidden="true" />
              Replay
            </Button>
          </div>

          <div className="space-y-3">
            {studio.messages.slice(0, step).map((m, i) => (
              <div
                key={`${industry.slug}-m-${i}`}
                className={cn(
                  "flex flex-col gap-1 rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-300",
                  m.role === "prospect"
                    ? "ml-auto max-w-[90%] border-border/80 bg-background/70 text-foreground"
                    : "mr-auto max-w-[92%] border-primary/30 bg-primary/[0.08] text-foreground"
                )}
              >
                <div className="flex items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  <span className={m.role === "assistant" ? "text-primary font-semibold" : ""}>
                    {m.role === "assistant" ? "ZoltFlow Assistant" : studio.prospectLabel}
                  </span>
                  <span>{m.time}</span>
                </div>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-5 rounded-xl border border-border/75 bg-background/60 p-5 surface-specular lg:col-span-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              CRM Record Preview
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
              <AnimatedCheck active={step >= studio.messages.length - 1} className="size-3" />
              {studio.intentBadge}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
            {studio.payloadFields.map((field) => (
              <div key={field.label} className="rounded-lg border border-border/60 bg-card/70 p-3">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {field.label}
                </dt>
                <dd className="mt-1 font-heading text-sm font-semibold text-foreground">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border-t border-border/60 pt-4">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Team Routing Pool (Click to reassign)
          </p>
          <AvatarFan
            members={studio.team}
            activeIndex={assignedIdx}
            onSelect={(idx) => {
              setAssignedIdx(idx)
              pushToast({
                title: `Reassigned to ${studio.team[idx].name}`,
                description: `${studio.team[idx].specialty} queue updated locally.`,
                tone: "info",
              })
            }}
          />
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* B. Follow-Up State Machine + Drag-Lift Priority Queue                      */
/* -------------------------------------------------------------------------- */
function FollowUpDemo({ industry }: { industry: IndustryProfile }) {
  const { pushToast } = useToast()
  const [rules, setRules] = React.useState<DragRuleItem[]>(industry.studio.rules)
  const [activeStage, setActiveStage] = React.useState(2)
  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([])

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
    }
  }, [])

  const stages = industry.studio.followUpStages

  const triggerPulse = () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    setActiveStage(0)
    stages.forEach((_, idx) => {
      const t = setTimeout(() => {
        setActiveStage(idx)
        if (idx === stages.length - 1) {
          pushToast({
            title: "Follow-up flow completed",
            description: `Top rule: ${rules[0].title}`,
            tone: "success",
          })
        }
      }, idx * 380)
      timersRef.current.push(t)
    })
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
          <div>
            <p className="font-heading text-sm font-semibold text-foreground">
              Follow-Up Sequence
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Click a step or run the full sequence
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={triggerPulse}
            className="rounded-full text-xs cursor-pointer"
          >
            <Play className="size-3" aria-hidden="true" />
            Run Sequence
          </Button>
        </div>

        <div className="space-y-2.5">
          {stages.map((s, idx) => {
            const done = idx <= activeStage
            const isCurrent = idx === activeStage
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-200",
                  isCurrent
                    ? "border-primary/60 bg-primary/12 shadow-xs"
                    : done
                      ? "border-border/80 bg-background/70"
                      : "border-border/50 bg-background/30 opacity-70 hover:opacity-100"
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-mono",
                      done
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground"
                    )}
                  >
                    {done ? <AnimatedCheck active className="size-3" /> : idx + 1}
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-foreground">{s.label}</p>
                    <p className="text-[11px] text-muted-foreground">{s.detail}</p>
                  </div>
                </div>
                {isCurrent && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
                    Active
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="mb-5 border-b border-border/60 pb-4">
          <p className="font-heading text-sm font-semibold text-foreground">
            Routing Priority Rules
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Drag cards or use arrow buttons to reorder priority
          </p>
        </div>

        <DragLiftList
          items={rules}
          onReorder={(next) => {
            setRules(next)
            pushToast({
              title: "Priority order updated",
              description: `First rule is now ${next[0].title}.`,
              tone: "info",
              durationMs: 2600,
            })
          }}
        />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* C. Appointment Coordination                                                */
/* -------------------------------------------------------------------------- */
function SchedulingDemo({ industry }: { industry: IndustryProfile }) {
  const { pushToast } = useToast()
  const { slots, appointmentTitle, appointmentSteps } = industry.studio

  const [selectedId, setSelectedId] = React.useState(slots[0].id)
  const [confirmedId, setConfirmedId] = React.useState<string | null>(null)
  const [confirming, setConfirming] = React.useState(false)

  const selectedSlot = slots.find((s) => s.id === selectedId) ?? slots[0]

  const confirmSlot = () => {
    setConfirming(true)
    setTimeout(() => {
      setConfirming(false)
      setConfirmedId(selectedSlot.id)
      pushToast({
        title: "Appointment step previewed",
        description: `${selectedSlot.day} at ${selectedSlot.time} marked locally for ${selectedSlot.owner}.`,
        tone: "success",
      })
    }, 360)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="mb-5 border-b border-border/60 pb-4">
          <p className="font-heading text-sm font-semibold text-foreground">
            Available Time Windows
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Choose a sample slot to walk through confirmation and reminder setup
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {slots.map((slot) => {
            const isSelected = slot.id === selectedId
            const isConfirmed = slot.id === confirmedId
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => {
                  setSelectedId(slot.id)
                  setConfirmedId(null)
                }}
                className={cn(
                  "flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 surface-specular",
                  isSelected
                    ? "border-primary/60 bg-primary/10"
                    : "border-border/75 bg-background/60 hover:border-primary/35"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {slot.day}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium",
                      isConfirmed
                        ? "bg-primary text-primary-foreground"
                        : slot.status === "Suggested"
                          ? "bg-primary/15 text-primary"
                          : "bg-muted text-muted-foreground"
                    )}
                  >
                    {isConfirmed ? "Selected" : slot.status}
                  </span>
                </div>
                <div className="mt-3 font-heading text-lg font-semibold text-foreground">
                  {slot.time}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Owner: {slot.owner}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-border/75 bg-background/60 p-5 surface-specular lg:col-span-5">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
            Summary
          </span>
          <h3 className="mt-1.5 font-heading text-lg font-semibold text-foreground">
            {appointmentTitle}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {selectedSlot.day}, {selectedSlot.time} with {selectedSlot.owner}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-border/60 pt-4 text-xs text-muted-foreground">
            {appointmentSteps.map((item, idx) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <AnimatedCheck active={confirmedId === selectedSlot.id} delayMs={idx * 80} className="size-2.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <Magnetic strength={5} innerStrength={2.5} className="w-full">
            <Button
              type="button"
              onClick={confirmSlot}
              disabled={confirming}
              className="btn-sheen h-11 w-full rounded-full text-xs font-medium tracking-wide cursor-pointer"
            >
              <span data-magnetic-inner className="inline-flex items-center gap-2">
                {confirming ? (
                  "Updating preview..."
                ) : confirmedId === selectedSlot.id ? (
                  <>
                    <Check className="size-4" aria-hidden="true" /> Preview Confirmed
                  </>
                ) : (
                  <>
                    <Send className="size-3.5" aria-hidden="true" /> Preview Confirmation
                  </>
                )}
              </span>
            </Button>
          </Magnetic>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* D. Multi-Channel Triage Queue + Swipe Actions                              */
/* -------------------------------------------------------------------------- */
function MultiChannelDemo({ industry }: { industry: IndustryProfile }) {
  const { pushToast } = useToast()
  const [queue, setQueue] = React.useState<StudioQueueItem[]>(industry.studio.queue)
  const [collapsingId, setCollapsingId] = React.useState<string | null>(null)

  const channelIcon = (channel: StudioQueueItem["channel"]) => {
    switch (channel) {
      case "Messaging":
        return MessageCircle
      case "Web Form":
        return Globe
      case "Email":
        return Mail
      case "SMS":
        return Smartphone
      case "Inbound Voice":
        return PhoneIncoming
    }
  }

  const removeWithUndo = (item: StudioQueueItem, reason: "routed" | "archived") => {
    setCollapsingId(item.id)
    setTimeout(() => {
      setQueue((prev) => prev.filter((q) => q.id !== item.id))
      setCollapsingId(null)
    }, 260)

    pushToast({
      title: reason === "routed" ? `Routed ${item.sender}` : `Archived ${item.sender}`,
      description: `${item.channel} item updated in preview.`,
      tone: reason === "routed" ? "success" : "info",
      actionLabel: "Undo",
      onAction: () => {
        setQueue((prev) => [item, ...prev])
      },
    })
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
        <div>
          <p className="font-heading text-sm font-semibold text-foreground">
            Unified Intake Queue
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Swipe cards left or right, or use the action buttons to triage items.
          </p>
        </div>
        {queue.length < industry.studio.queue.length && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setQueue(industry.studio.queue)}
            className="rounded-full text-xs cursor-pointer"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Reset Queue
          </Button>
        )}
      </div>

      {queue.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/80 bg-background/40 py-12 text-center">
          <Sparkles className="mx-auto mb-3 size-6 text-primary" aria-hidden="true" />
          <p className="font-heading text-base font-medium text-foreground">Queue cleared</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Use Reset Queue above to restore the sample inquiries.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {queue.map((item) => {
            const Icon = channelIcon(item.channel)
            return (
              <SwipeRow
                key={item.id}
                collapsing={collapsingId === item.id}
                approveLabel="Route"
                dismissLabel="Archive"
                onApprove={() => removeWithUndo(item, "routed")}
                onDismiss={() => removeWithUndo(item, "archived")}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-heading text-sm font-semibold text-foreground">
                          {item.sender}
                        </span>
                        <span className="rounded border border-border/70 bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {item.channel}
                        </span>
                        <span className="rounded-full bg-primary/12 px-2 py-0.5 text-[10px] font-medium text-primary">
                          {item.intent}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                    <span className="mr-1 font-mono text-[10px] text-muted-foreground">
                      {item.time}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeWithUndo(item, "routed")}
                      aria-label={`Route ${item.sender}`}
                      className="inline-flex h-8 items-center gap-1 rounded-full border border-primary/35 bg-primary/10 px-3 text-[11px] font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
                    >
                      <Check className="size-3" aria-hidden="true" /> Route
                    </button>
                    <button
                      type="button"
                      onClick={() => removeWithUndo(item, "archived")}
                      aria-label={`Archive ${item.sender}`}
                      className="flex size-8 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </SwipeRow>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* E. Activity Summary Console                                                */
/* -------------------------------------------------------------------------- */
function DashboardDemo({ industry }: { industry: IndustryProfile }) {
  const [range, setRange] = React.useState<"7d" | "30d">("30d")
  const [loading, setLoading] = React.useState(false)

  const stats = range === "7d" ? industry.studio.stats7d : industry.studio.stats30d

  const switchRange = (next: "7d" | "30d") => {
    if (next === range) return
    setLoading(true)
    setTimeout(() => {
      setRange(next)
      setLoading(false)
    }, 220)
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <p className="font-heading text-sm font-semibold text-foreground">
            Sample {industry.shortName} Activity Snapshot
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Illustrative counts showing the types of operational metrics tracked after launch
          </p>
        </div>

        <div className="inline-flex rounded-full border border-border/80 bg-background/60 p-0.5" role="group" aria-label="Timeframe selector">
          {(["7d", "30d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={range === r}
              onClick={() => switchRange(r)}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] uppercase transition-colors",
                range === r
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-xl border border-border/60 bg-background/60 p-5"
            >
              <div className="h-3 w-24 rounded bg-muted" />
              <div className="mt-4 h-7 w-16 rounded bg-muted" />
              <div className="mt-3 h-2.5 w-28 rounded bg-muted/70" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border/75 bg-background/60 p-5 surface-specular">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Inquiries Logged
            </p>
            <div className="mt-2 font-heading text-3xl font-semibold text-foreground">
              <Odometer value={stats.incoming} triggerKey={`${industry.slug}-${range}`} />
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">Across configured channels</p>
          </div>

          <div className="rounded-xl border border-border/75 bg-background/60 p-5 surface-specular">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Median First Reply
            </p>
            <div className="mt-2 font-heading text-3xl font-semibold text-foreground">
              <Odometer value={stats.responseSec} suffix="s" triggerKey={`${industry.slug}-${range}`} />
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
              <Clock className="size-3 text-primary" aria-hidden="true" /> Sample figure only
            </p>
          </div>

          <div className="rounded-xl border border-border/75 bg-background/60 p-5 surface-specular">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Qualified Handoffs
            </p>
            <div className="mt-2 font-heading text-3xl font-semibold text-foreground">
              <Odometer value={stats.qualified} triggerKey={`${industry.slug}-${range}`} />
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">Structured summary attached</p>
          </div>

          <div className="rounded-xl border border-border/75 bg-background/60 p-5 surface-specular">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Meetings Coordinated
            </p>
            <div className="mt-2 font-heading text-3xl font-semibold text-foreground">
              <Odometer value={stats.appointments} triggerKey={`${industry.slug}-${range}`} />
            </div>
            <p className="mt-1.5 text-[11px] text-primary">
              {stats.followUps} follow-up messages queued
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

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
  Instagram,
  MessageCircle,
  Play,
  RotateCcw,
  Clock,
  Info,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { TextDecode } from "@/components/ui/text-decode"
import { Odometer } from "@/components/ui/odometer"
import { AnimatedCheck } from "@/components/ui/animated-check"
import { AvatarFan, type AgentNode } from "@/components/ui/avatar-fan"
import { DragLiftList, type DragRuleItem } from "@/components/ui/drag-lift"
import { SwipeRow } from "@/components/ui/swipe-row"
import { DepthCarousel, type DepthCarouselItem } from "@/components/ui/depth-carousel"
import { Tooltip } from "@/components/ui/tooltip"
import { useToast } from "@/components/ui/toast-stack"
import { cn } from "@/lib/utils"

type DemoTab = "qualification" | "followup" | "scheduling" | "channels" | "dashboard"

const TABS: { id: DemoTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "qualification", label: "Lead Qualification", icon: MessageSquare },
  { id: "followup", label: "Auto Follow-Up", icon: GitBranch },
  { id: "scheduling", label: "Tour Scheduling", icon: Calendar },
  { id: "channels", label: "Multi-Channel Queue", icon: Layers },
  { id: "dashboard", label: "Telemetry Console", icon: BarChart3 },
]

const BROKER_POOL: AgentNode[] = [
  { initials: "MR", name: "M. Reyes", role: "Luxury Buyer Lead", specialty: "Waterfront & Estates" },
  { initials: "AK", name: "A. Kapoor", role: "Senior Listing Agent", specialty: "Seller Acquisition" },
  { initials: "SM", name: "S. Mercer", role: "Commercial & Leasing", specialty: "Multi-Family" },
  { initials: "DZ", name: "D. Zolt", role: "Escalation Desk", specialty: "Executive Review" },
]

const INITIAL_RULES: DragRuleItem[] = [
  { id: "r1", priority: "P1", title: "Pre-Approved Buyer > $850K", channel: "Voice + SMS", sla: "< 10s" },
  { id: "r2", priority: "P2", title: "Seller Valuation Request", channel: "Web + CRM", sla: "< 15s" },
  { id: "r3", priority: "P3", title: "After-Hours Leasing Inquiry", channel: "WhatsApp + IG", sla: "< 20s" },
]

interface UnifiedLeadItem {
  id: string
  channel: "WhatsApp" | "Website Form" | "Instagram" | "Inbound Voice"
  sender: string
  summary: string
  intent: string
  time: string
}

const INITIAL_QUEUE: UnifiedLeadItem[] = [
  {
    id: "q1",
    channel: "WhatsApp",
    sender: "Elena Vance",
    summary: "Asking about 418 Harbor View — $1.2M cash buyer, relocating next month.",
    intent: "High Intent",
    time: "Just now",
  },
  {
    id: "q2",
    channel: "Website Form",
    sender: "Marcus Sterling",
    summary: "Requested private tour for Oakridge Penthouse this Thursday afternoon.",
    intent: "Tour Ready",
    time: "2m ago",
  },
  {
    id: "q3",
    channel: "Instagram",
    sender: "@claire.bennett",
    summary: "Replied to listing Reel: inquiring about HOA fees & pet policy.",
    intent: "Qualifying",
    time: "6m ago",
  },
  {
    id: "q4",
    channel: "Inbound Voice",
    sender: "David Chen",
    summary: "Missed office call at 8:42 PM — AI answered, captured 3BR criteria.",
    intent: "Qualified",
    time: "14m ago",
  },
]

const INTEGRATIONS_3D: DepthCarouselItem[] = [
  {
    id: "fub",
    badge: "CRM Concept",
    title: "Follow Up Boss",
    subtitle: "Example target scope: lead record creation, qualification summary notes, and agent assignment — subject to API verification.",
    details: ["Tag Mapping (Scoped)", "Summary Logging", "Routing Rules"],
    syncLatency: "To Verify",
  },
  {
    id: "sf",
    badge: "CRM Concept",
    title: "Salesforce",
    subtitle: "Example target scope: object mapping, multi-office routing, and reviewable handoff logs depending on org edition and permissions.",
    details: ["Auth Scoped", "Custom Field Map", "Handoff Logs"],
    syncLatency: "To Verify",
  },
  {
    id: "kvcore",
    badge: "CRM Concept",
    title: "kvCORE",
    subtitle: "Example target scope: capturing portal inquiries with configured follow-up steps and showing handoff links.",
    details: ["Listing Context", "Follow-Up Cadence", "Agent Routing"],
    syncLatency: "To Verify",
  },
  {
    id: "buildium",
    badge: "Property Ops Concept",
    title: "Buildium & AppFolio",
    subtitle: "Example target scope: leasing intake, pre-screening prompts, and tour coordination subject to vendor API access.",
    details: ["Leasing Intake", "Pre-Screening", "Reminder Flows"],
    syncLatency: "To Verify",
  },
  {
    id: "channels",
    badge: "Channel Concept",
    title: "Web, Voice, SMS & Messaging",
    subtitle: "Example concept showing how inbound sources could feed one intake workflow — no live channels are connected on this page.",
    details: ["Web Forms", "SMS / Voice (Scoped)", "Consent Rules"],
    syncLatency: "Not Live Here",
  },
]

export function AutomationStudio() {
  const [activeTab, setActiveTab] = React.useState<DemoTab>("qualification")

  return (
    <section id="automation-studio" className="border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                <TextDecode text="Interactive Workflow Simulation" />
              </p>
              <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
                Preview the intended workflow with mock data.
              </h2>
              <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
                Click through scripted browser-side examples showing how qualification, follow-up, scheduling handoff, and triage could behave once built and connected.
              </p>
            </div>

            <Tooltip
              align="end"
              content="Scripted client-side UI only. No AI model, voice carrier, SMS gateway, calendar, or CRM API is connected to this preview."
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider text-primary surface-specular">
                <Info className="size-3.5 text-primary" />
                <span>Simulation Only • Mock Data</span>
              </div>
            </Tooltip>
          </div>
        </Reveal>

        {/* Unmistakable Always-Visible Simulation Notice */}
        <Reveal delayMs={40}>
          <div
            role="note"
            className="mb-6 flex flex-col gap-2 rounded-xl border border-primary/35 bg-primary/[0.06] px-4 py-3 text-xs leading-relaxed text-foreground sm:flex-row sm:items-center sm:justify-between sm:px-5"
          >
            <p className="flex items-start gap-2.5 sm:items-center">
              <Info className="mt-0.5 size-4 shrink-0 text-primary sm:mt-0" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Simulated interface — not proof of live integration.</strong>{" "}
                All messages, names, routing states, calendar slots, and metrics below run locally in your browser from static sample data. No live voice, SMS, WhatsApp, Instagram, calendar, or CRM connections are active here.
              </span>
            </p>
          </div>
        </Reveal>

        {/* Tab Bar */}
        <Reveal delayMs={60}>
          <div
            role="tablist"
            aria-label="Automation demonstrations"
            className="mb-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:pb-0"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 surface-specular",
                    selected
                      ? "border-primary/60 bg-primary text-primary-foreground shadow-sm"
                      : "border-border/80 bg-card/70 text-muted-foreground hover:border-primary/35 hover:text-foreground"
                  )}
                >
                  <Icon className="size-3.5" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Active Simulation Stage */}
        <Reveal delayMs={110}>
          <SpecularCard featured className="p-6 sm:p-8">
            {activeTab === "qualification" && <QualificationDemo />}
            {activeTab === "followup" && <FollowUpDemo />}
            {activeTab === "scheduling" && <SchedulingDemo />}
            {activeTab === "channels" && <MultiChannelDemo />}
            {activeTab === "dashboard" && <DashboardDemo />}
          </SpecularCard>
        </Reveal>

        {/* 3D Perspective Integration Carousel */}
        <Reveal delayMs={140}>
          <div className="mt-20">
            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Target Ecosystem Concepts
              </p>
              <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl text-foreground">
                Example platforms to evaluate during scoping.
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-xs sm:text-sm text-muted-foreground">
                These cards illustrate potential integration targets — not verified live connectors in this preview.
              </p>
            </div>
            <DepthCarousel items={INTEGRATIONS_3D} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* A. AI Lead Qualification + Broker Avatar Fan-Out                           */
/* -------------------------------------------------------------------------- */
function QualificationDemo() {
  const { pushToast } = useToast()
  const [step, setStep] = React.useState(3)
  const [assignedIdx, setAssignedIdx] = React.useState(0)

  const messages = [
    {
      role: "buyer",
      time: "9:14 PM",
      text: "Hi, saw 418 Harbor View online. Is it still available for a private tour?",
    },
    {
      role: "ai",
      time: "9:14 PM • 6s",
      text: "Good evening! Yes, 418 Harbor View ($1.18M) is active. Are you looking to move within the next 60 days, and have you secured pre-approval or cash financing?",
    },
    {
      role: "buyer",
      time: "9:15 PM",
      text: "Cash buyer, relocating in 45 days. Looking specifically at waterfront 3BR condos up to $1.3M.",
    },
    {
      role: "ai",
      time: "9:15 PM • 4s",
      text: "Understood — waterfront 3BR up to $1.3M, cash ready within 45 days. I've routed your dossier to Senior Luxury Advisor M. Reyes and reserved priority showing windows.",
    },
  ]

  const replay = () => {
    setStep(1)
    setTimeout(() => setStep(2), 650)
    setTimeout(() => setStep(3), 1300)
    setTimeout(() => {
      setStep(4)
      pushToast({
        title: "Simulation: Lead Routed to Broker",
        description: "Mock buyer example assigned to M. Reyes locally. No CRM write occurred.",
        tone: "success",
      })
    }, 1950)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Simulated Conversation */}
      <div className="flex flex-col justify-between lg:col-span-7">
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                Simulated Qualification Transcript
              </span>
              <p className="text-xs text-muted-foreground mt-0.5">
                Static scripted example — no live AI, SMS, or voice call
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={replay}
              className="rounded-full text-xs cursor-pointer"
            >
              <Play className="size-3" />
              Replay Sequence
            </Button>
          </div>

          <div className="space-y-3">
            {messages.slice(0, step).map((m, i) => (
              <div
                key={i}
                className={cn(
                  "flex flex-col gap-1 rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed transition-all animate-in fade-in slide-in-from-bottom-2 duration-300",
                  m.role === "buyer"
                    ? "ml-auto max-w-[88%] border-border/80 bg-background/70 text-foreground"
                    : "mr-auto max-w-[92%] border-primary/30 bg-primary/[0.08] text-foreground"
                )}
              >
                <div className="flex items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  <span className={m.role === "ai" ? "text-primary font-semibold" : ""}>
                    {m.role === "ai" ? "ZoltFlow AI" : "Inbound Prospect"}
                  </span>
                  <span>{m.time}</span>
                </div>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extracted Dossier + Avatar Fan-Out */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-border/75 bg-background/60 p-5 surface-specular lg:col-span-5">
        <div>
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Example CRM Payload (Mock)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
              <AnimatedCheck active={step >= 3} className="size-3" />
              Intent: High (A+)
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-border/60 bg-card/60 p-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Budget Ceiling</dt>
              <dd className="mt-1 font-heading text-sm font-semibold text-foreground">$1,300,000</dd>
            </div>
            <div className="rounded-lg border border-border/60 bg-card/60 p-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Financing</dt>
              <dd className="mt-1 font-heading text-sm font-semibold text-foreground">Verified Cash</dd>
            </div>
            <div className="rounded-lg border border-border/60 bg-card/60 p-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Location / Type</dt>
              <dd className="mt-1 font-heading text-sm font-semibold text-foreground">Waterfront 3BR</dd>
            </div>
            <div className="rounded-lg border border-border/60 bg-card/60 p-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Move Timeline</dt>
              <dd className="mt-1 font-heading text-sm font-semibold text-foreground">45 Days</dd>
            </div>
          </dl>
        </div>

        <div className="border-t border-border/60 pt-4">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Broker Routing Pool (Click or Hover)
          </p>
          <AvatarFan
            members={BROKER_POOL}
            activeIndex={assignedIdx}
            onSelect={(idx) => {
              setAssignedIdx(idx)
              pushToast({
                title: `Simulation: Routing -> ${BROKER_POOL[idx].name}`,
                description: `Local preview only (${BROKER_POOL[idx].specialty}). No external system updated.`,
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
/* B. Automated Follow-Up + Drag Lift Priority Rules                          */
/* -------------------------------------------------------------------------- */
function FollowUpDemo() {
  const { pushToast } = useToast()
  const [rules, setRules] = React.useState<DragRuleItem[]>(INITIAL_RULES)
  const [activeStage, setActiveStage] = React.useState(2)

  const stages = [
    { label: "New Lead Received", detail: "Portal webhook parsed (0.4s)" },
    { label: "AI Responds", detail: "Contextual SMS sent (< 15s)" },
    { label: "Follow-Up Scheduled", detail: "Day 1, 3, 7 adaptive cadence" },
    { label: "Lead Responds", detail: "Intent re-scored automatically" },
    { label: "Broker Notified", detail: "Instant push + summary dossier" },
  ]

  const triggerPulse = () => {
    setActiveStage(0)
    stages.forEach((_, idx) => {
      setTimeout(() => {
        setActiveStage(idx)
        if (idx === stages.length - 1) {
          pushToast({
            title: "Simulation: Sequence Completed",
            description: `Illustrative top rule: ${rules[0].title}. No messages were sent.`,
            tone: "success",
          })
        }
      }, idx * 420)
    })
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="mb-5 flex items-center justify-between border-b border-border/60 pb-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
              Simulated Follow-Up Sequence
            </span>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Click any node or trigger simulation
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={triggerPulse}
            className="rounded-full text-xs cursor-pointer"
          >
            <Play className="size-3" />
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
                  "flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-300",
                  isCurrent
                    ? "border-primary/60 bg-primary/12 shadow-sm"
                    : done
                      ? "border-border/80 bg-background/70"
                      : "border-border/50 bg-background/30 opacity-65 hover:opacity-100"
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex size-6 items-center justify-center rounded-full border text-[11px] font-mono",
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

      {/* Drag Lift Priority Queue */}
      <div className="lg:col-span-6">
        <div className="mb-5 border-b border-border/60 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
            Drag-Lift Escalation Priority
          </span>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Drag cards vertically (or use arrows) to prioritize routing order
          </p>
        </div>

        <DragLiftList
          items={rules}
          onReorder={(next) => {
            setRules(next)
            pushToast({
              title: "Routing Priority Updated",
              description: `Top rule is now: ${next[0].title}`,
              tone: "info",
              durationMs: 2800,
            })
          }}
        />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* C. Interactive Appointment Scheduling                                      */
/* -------------------------------------------------------------------------- */
function SchedulingDemo() {
  const { pushToast } = useToast()
  const slots = [
    { id: "s1", day: "Thu, Dec 19", time: "10:30 AM", agent: "M. Reyes", status: "Available" },
    { id: "s2", day: "Thu, Dec 19", time: "2:00 PM", agent: "M. Reyes", status: "Recommended" },
    { id: "s3", day: "Fri, Dec 20", time: "11:15 AM", agent: "A. Kapoor", status: "Available" },
    { id: "s4", day: "Sat, Dec 21", time: "1:00 PM", agent: "M. Reyes", status: "Available" },
  ]

  const [selectedId, setSelectedId] = React.useState("s2")
  const [confirmedId, setConfirmedId] = React.useState<string | null>(null)
  const [confirming, setConfirming] = React.useState(false)

  const selectedSlot = slots.find((s) => s.id === selectedId) ?? slots[0]

  const confirmTour = () => {
    setConfirming(true)
    setTimeout(() => {
      setConfirming(false)
      setConfirmedId(selectedSlot.id)
      pushToast({
        title: "Simulation: Slot Selected Locally",
        description: `${selectedSlot.day} at ${selectedSlot.time} marked locally. No calendar event or SMS was sent.`,
        tone: "success",
      })
    }, 500)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="mb-5 border-b border-border/60 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
            Simulated Calendar Handoff
          </span>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Sample slots only — no live calendar or SMS API connected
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
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {slot.day}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium",
                      isConfirmed
                        ? "bg-primary text-primary-foreground"
                        : slot.status === "Recommended"
                          ? "bg-primary/15 text-primary"
                          : "bg-muted text-muted-foreground"
                    )}
                  >
                    {isConfirmed ? "Booked" : slot.status}
                  </span>
                </div>
                <div className="mt-3 font-heading text-lg font-semibold text-foreground">
                  {slot.time}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Assigned: {slot.agent}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-border/75 bg-background/60 p-5 surface-specular lg:col-span-5">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
            Appointment Summary
          </span>
          <h4 className="mt-2 font-heading text-lg font-semibold text-foreground">
            418 Harbor View — Private Tour
          </h4>
          <p className="mt-1 text-xs text-muted-foreground">
            {selectedSlot.day} • {selectedSlot.time} with {selectedSlot.agent}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-border/60 pt-4 text-xs text-muted-foreground">
            {[
              "Illustrative check against configured calendar availability",
              "Example SMS directions & rescheduling prompt (not sent here)",
              "Example 24h & 2h reminder cadence (aims to reduce no-shows)",
            ].map((item, idx) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <AnimatedCheck active={confirmedId === selectedSlot.id} delayMs={idx * 90} className="size-2.5" />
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
              onClick={confirmTour}
              disabled={confirming}
              className="btn-sheen h-11 w-full rounded-full text-xs font-medium tracking-wide cursor-pointer"
            >
              <span data-magnetic-inner className="inline-flex items-center gap-2">
                {confirming ? (
                  "Simulating Handoff..."
                ) : confirmedId === selectedSlot.id ? (
                  <>
                    <Check className="size-4" /> Simulated Confirmation
                  </>
                ) : (
                  <>
                    <Send className="size-3.5" /> Simulate Confirmation (No SMS Sent)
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
/* D. Multi-Channel Queue + Swipe Actions + Delete Collapse + Undo Toast      */
/* -------------------------------------------------------------------------- */
function MultiChannelDemo() {
  const { pushToast } = useToast()
  const [queue, setQueue] = React.useState<UnifiedLeadItem[]>(INITIAL_QUEUE)
  const [collapsingId, setCollapsingId] = React.useState<string | null>(null)

  const channelIcon = (channel: UnifiedLeadItem["channel"]) => {
    switch (channel) {
      case "WhatsApp":
        return MessageCircle
      case "Website Form":
        return Globe
      case "Instagram":
        return Instagram
      case "Inbound Voice":
        return PhoneIncoming
    }
  }

  const removeWithUndo = (item: UnifiedLeadItem, reason: "routed" | "archived") => {
    setCollapsingId(item.id)
    setTimeout(() => {
      setQueue((prev) => prev.filter((q) => q.id !== item.id))
      setCollapsingId(null)
    }, 280)

    pushToast({
      title: reason === "routed" ? `Simulation: Routed ${item.sender}` : `Simulation: Archived ${item.sender}`,
      description: `Local preview state updated for mock ${item.channel} item.`,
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
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
            Simulated Omnichannel Queue
          </span>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Mock WhatsApp, Website, Instagram &amp; Voice items — swipe or click to preview triage.
          </p>
        </div>
        {queue.length < INITIAL_QUEUE.length && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setQueue(INITIAL_QUEUE)}
            className="rounded-full text-xs cursor-pointer"
          >
            <RotateCcw className="size-3" />
            Reset Queue
          </Button>
        )}
      </div>

      {queue.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/80 bg-background/40 py-12 text-center">
          <Sparkles className="mx-auto mb-3 size-6 text-primary" />
          <p className="font-heading text-base font-medium text-foreground">All inbound inquiries triaged</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Click Reset Queue above to replay swipe &amp; collapse actions.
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
                      <Icon className="size-4" />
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
                    <span className="mr-1 font-mono text-[10px] text-muted-foreground/70">
                      {item.time}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeWithUndo(item, "routed")}
                      aria-label={`Route ${item.sender}`}
                      className="inline-flex h-7 items-center gap-1 rounded-full border border-primary/35 bg-primary/10 px-2.5 text-[11px] font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
                    >
                      <Check className="size-3" /> Route
                    </button>
                    <button
                      type="button"
                      onClick={() => removeWithUndo(item, "archived")}
                      aria-label={`Archive ${item.sender}`}
                      className="flex size-7 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                    >
                      <Trash2 className="size-3" />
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
/* E. Live Performance Console (Sample Simulation + Skeleton State + Odometer)*/
/* -------------------------------------------------------------------------- */
function DashboardDemo() {
  const [range, setRange] = React.useState<"7d" | "30d">("30d")
  const [loading, setLoading] = React.useState(false)

  const stats =
    range === "7d"
      ? { incoming: 84, responseSec: 9, qualified: 51, booked: 23, followups: 142 }
      : { incoming: 348, responseSec: 11, qualified: 214, booked: 96, followups: 618 }

  const switchRange = (next: "7d" | "30d") => {
    if (next === range) return
    setLoading(true)
    setTimeout(() => {
      setRange(next)
      setLoading(false)
    }, 260)
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Simulated Status: Active
          </span>
          <span className="text-xs text-muted-foreground">
            Mock Data Only — Not Live Telemetry
          </span>
        </div>

        <div className="inline-flex rounded-full border border-border/80 bg-background/60 p-0.5">
          {(["7d", "30d"] as const).map((r) => (
            <button
              key={r}
              type="button"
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
              Incoming Inquiries
            </p>
            <div className="mt-2 font-heading text-3xl font-semibold text-foreground">
              <Odometer value={stats.incoming} triggerKey={range} />
            </div>
            <p className="mt-1.5 text-[11px] text-primary">Voice, SMS, Web, IG &amp; WhatsApp</p>
          </div>

          <div className="rounded-xl border border-border/75 bg-background/60 p-5 surface-specular">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Median Response Time
            </p>
            <div className="mt-2 font-heading text-3xl font-semibold text-foreground">
              <Odometer value={stats.responseSec} suffix="s" triggerKey={range} />
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
              <Clock className="size-3 text-primary" /> 24/7 after-hours coverage
            </p>
          </div>

          <div className="rounded-xl border border-border/75 bg-background/60 p-5 surface-specular">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Qualified Leads
            </p>
            <div className="mt-2 font-heading text-3xl font-semibold text-foreground">
              <Odometer value={stats.qualified} triggerKey={range} />
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">Budget &amp; timeline verified</p>
          </div>

          <div className="rounded-xl border border-border/75 bg-background/60 p-5 surface-specular">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Appointments Booked
            </p>
            <div className="mt-2 font-heading text-3xl font-semibold text-foreground">
              <Odometer value={stats.booked} triggerKey={range} />
            </div>
            <p className="mt-1.5 text-[11px] text-primary">
              +{stats.followups} automated follow-ups sent
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export type IndustrySlug =
  | "real-estate"
  | "wealth-management"
  | "mortgage"
  | "insurance"
  | "investment-firms"
  | "luxury"
  | "professional-services"

export interface StudioMessage {
  role: "prospect" | "assistant"
  time: string
  text: string
}

export interface StudioMember {
  initials: string
  name: string
  role: string
  specialty: string
}

export interface StudioRule {
  id: string
  priority: string
  title: string
  channel: string
  sla: string
}

export interface StudioSlot {
  id: string
  day: string
  time: string
  owner: string
  status: string
}

export interface StudioQueueItem {
  id: string
  channel: "Web Form" | "Inbound Voice" | "SMS" | "Email" | "Messaging"
  sender: string
  summary: string
  intent: string
  time: string
}

export interface StudioPayloadField {
  label: string
  value: string
}

export interface StudioStats {
  incoming: number
  responseSec: number
  qualified: number
  appointments: number
  followUps: number
}

export interface EstimatorDefaults {
  monthlyInquiries: number
  unansweredPct: number
  recoveryPct: number
  conversionPct: number
  avgCustomerValue: number
  adminHoursPerMonth: number
  hourlyLaborCost: number
}

export interface IndustryProfile {
  slug: IndustrySlug
  name: string
  shortName: string
  tagline: string
  heroDescription: string
  overview: string
  commonProblems: string[]
  workflows: { title: string; description: string }[]
  humanBoundary: string
  metaTitle: string
  metaDescription: string
  estimatorDefaults: EstimatorDefaults
  crmExamples: string[]
  studio: {
    transcriptTitle: string
    prospectLabel: string
    intentBadge: string
    messages: StudioMessage[]
    payloadFields: StudioPayloadField[]
    team: StudioMember[]
    followUpStages: { label: string; detail: string }[]
    rules: StudioRule[]
    appointmentTitle: string
    appointmentSteps: string[]
    slots: StudioSlot[]
    queue: StudioQueueItem[]
    stats7d: StudioStats
    stats30d: StudioStats
  }
}

export const SITE_URL = "https://www.zoltflow.com"
export const CONTACT_EMAIL = "zolt.ai.staff@gmail.com"
export const PRIMARY_CTA_LABEL = "Request a Strategy Call"

export const BUSINESS_PROBLEMS = [
  {
    number: "01",
    title: "Slow response times cost valuable inquiries",
    description:
      "When a high-value prospect reaches out after hours or while your team is in meetings, waiting hours for a reply often pushes them to the next firm.",
  },
  {
    number: "02",
    title: "Senior staff spend hours on repetitive intake",
    description:
      "Advisors, brokers, and partners lose billable focus answering basic questions, collecting missing documents, and typing notes into the CRM.",
  },
  {
    number: "03",
    title: "Inconsistent follow-up leaks open opportunities",
    description:
      "Complex buying cycles require steady check-ins across weeks. Manual spreadsheets and busy inboxes make it easy for good leads to stall.",
  },
  {
    number: "04",
    title: "Disconnected tools create manual handoffs",
    description:
      "Website forms, phone logs, email threads, and calendars rarely share the same context, forcing teams to re-ask questions customers already answered.",
  },
]

export interface CoreSolution {
  id: string
  title: string
  summary: string
  outcomes: string[]
  availability: string
  featured?: boolean
}

export const CORE_SOLUTIONS: CoreSolution[] = [
  {
    id: "ai-reception",
    title: "AI Reception and Inquiry Handling",
    summary:
      "Respond to incoming inquiries across configured voice, web, or messaging channels and capture clean contact context instead of sending callers to voicemail.",
    outcomes: [
      "After-hours and overflow coverage",
      "Consistent brand tone from approved scripts",
      "Structured summaries sent to your team",
    ],
    availability: "Core Service",
    featured: true,
  },
  {
    id: "lead-qualification",
    title: "Lead Qualification",
    summary:
      "Gather key details up front, understand what the prospect needs, and route qualified conversations to the right specialist with full context.",
    outcomes: [
      "Custom intake questions per service line",
      "Intent tagging and priority routing",
      "Clear escalation for complex or sensitive cases",
    ],
    availability: "Core Service",
  },
  {
    id: "intelligent-followup",
    title: "Intelligent Follow-Up",
    summary:
      "Run configurable follow-up sequences, reminders, and check-ins that keep open inquiries moving while respecting messaging consent and opt-out rules.",
    outcomes: [
      "Timed reminders for incomplete requests",
      "Re-engagement workflows for dormant leads",
      "Automatic pause once a human replies",
    ],
    availability: "Core Service",
  },
  {
    id: "appointment-coordination",
    title: "Appointment Coordination",
    summary:
      "Connect supported scheduling systems to streamline consultation requests, confirmations, calendar reminders, and rescheduling without phone tag.",
    outcomes: [
      "Matches configured team availability",
      "Pre-meeting intake summary attached",
      "Rescheduling links and reminder cadences",
    ],
    availability: "Core Service",
  },
  {
    id: "crm-integration",
    title: "CRM and Workflow Integration",
    summary:
      "Link compatible business tools so inquiry details, notes, and task updates stay synchronized without repetitive copy-pasting.",
    outcomes: [
      "Bi-directional records where APIs allow",
      "Automated task creation and ownership rules",
      "Compatibility verified during discovery",
    ],
    availability: "Core Service",
  },
  {
    id: "custom-automation",
    title: "Custom Business Automation",
    summary:
      "Build tailored internal workflows for document chasing, onboarding checklists, executive summaries, and recurring administrative reporting.",
    outcomes: [
      "Document-request reminders and tracking",
      "Internal approval and status notifications",
      "Scoped per operational requirement",
    ],
    availability: "Custom Scope",
  },
]

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery and workflow mapping",
    description:
      "We review how inquiries arrive today, where manual work slows the team down, which tools you already use, and what compliance rules govern client communication.",
  },
  {
    step: "02",
    title: "Architecture and guardrails",
    description:
      "Before building anything, we define approved scripts, qualification fields, CRM mappings, consent rules, and clear human escalation triggers in writing.",
  },
  {
    step: "03",
    title: "Build, integrate, and test",
    description:
      "We configure the workflows, connect verified APIs, and run sandbox tests with your team covering normal inquiries, edge cases, and failure fallbacks.",
  },
  {
    step: "04",
    title: "Rollout and ongoing refinement",
    description:
      "We launch in a controlled rollout, review real transcripts and routing accuracy with your operators, and adjust prompts or rules based on actual feedback.",
  },
]

export const SOFTWARE_OPTIONS = [
  "Salesforce",
  "HubSpot",
  "Follow Up Boss",
  "Redtail / Wealthbox",
  "Applied Epic / HawkSoft",
  "Encompass / Jungo",
  "Buildium / AppFolio",
  "Zoho CRM",
  "Other / Custom System",
]

export const INDUSTRIES: IndustryProfile[] = [
  {
    slug: "real-estate",
    name: "Real Estate and Property Management",
    shortName: "Real Estate",
    tagline: "Buyer inquiries, property matching, viewing coordination, and lead routing.",
    heroDescription:
      "Capture buyer, seller, and leasing inquiries promptly, collect move criteria, coordinate viewing requests, and route qualified conversations straight to the right agent.",
    overview:
      "Brokerages and property management teams handle high inquiry volume across portals, yard signs, and office lines while agents are out in the field. ZoltFlow helps standardize intake, follow-up, and showing handoffs so teams spend less time chasing voicemail.",
    commonProblems: [
      "Evening and weekend portal inquiries waiting until morning for a reply",
      "Leasing teams answering the same pet, availability, and income questions repeatedly",
      "Missed viewing appointments when reminders and rescheduling are manual",
    ],
    workflows: [
      {
        title: "Buyer and seller inquiry intake",
        description:
          "Collects property interest, timeframe, budget range, and financing status before notifying the assigned agent.",
      },
      {
        title: "Property matching prompts",
        description:
          "Uses brokerage-approved listing details to answer routine questions and share relevant options for agent review.",
      },
      {
        title: "Viewing coordination and reminders",
        description:
          "Shares available showing windows where calendar APIs allow, sends reminders, and handles basic rescheduling requests.",
      },
      {
        title: "Lead routing and follow-up",
        description:
          "Assigns inquiries by territory, price tier, or team schedule and keeps open conversations warm with timed check-ins.",
      },
    ],
    humanBoundary:
      "Licensed agents handle pricing advice, disclosures, Fair Housing edge cases, contract terms, and negotiations. Uncertain listing questions escalate to staff.",
    metaTitle: "AI Automation for Real Estate and Property Management",
    metaDescription:
      "Automate buyer inquiry intake, property matching prompts, viewing coordination, and lead routing for real estate teams and property managers.",
    estimatorDefaults: {
      monthlyInquiries: 110,
      unansweredPct: 25,
      recoveryPct: 50,
      conversionPct: 3,
      avgCustomerValue: 10000,
      adminHoursPerMonth: 45,
      hourlyLaborCost: 45,
    },
    crmExamples: ["Follow Up Boss", "Salesforce", "kvCORE", "Buildium", "AppFolio"],
    studio: {
      transcriptTitle: "After-Hours Buyer Inquiry",
      prospectLabel: "Buyer Prospect",
      intentBadge: "High Intent",
      messages: [
        {
          role: "prospect",
          time: "9:14 PM",
          text: "Hi, is 418 Harbor View still open for a private tour this week?",
        },
        {
          role: "assistant",
          time: "9:14 PM",
          text: "Good evening. Yes, 418 Harbor View is active in our current listing feed. What timeframe are you targeting for a move, and are you working with financing or cash?",
        },
        {
          role: "prospect",
          time: "9:15 PM",
          text: "Cash buyer relocating within 45 days. Interested in 3BR waterfront homes up to $1.3M.",
        },
        {
          role: "assistant",
          time: "9:15 PM",
          text: "Thank you. I have noted your criteria and passed a summary to senior advisor M. Reyes along with preferred tour windows for Thursday afternoon.",
        },
      ],
      payloadFields: [
        { label: "Budget Ceiling", value: "$1,300,000" },
        { label: "Financing", value: "Cash (Self-Reported)" },
        { label: "Criteria", value: "Waterfront 3BR" },
        { label: "Timeline", value: "45 Days" },
      ],
      team: [
        { initials: "MR", name: "M. Reyes", role: "Buyer Advisor", specialty: "Residential Sales" },
        { initials: "AK", name: "A. Kapoor", role: "Listing Lead", specialty: "Seller Representation" },
        { initials: "SM", name: "S. Mercer", role: "Leasing Desk", specialty: "Multi-Family" },
        { initials: "DZ", name: "D. Zolt", role: "Escalation", specialty: "Broker Review" },
      ],
      followUpStages: [
        { label: "Inquiry Received", detail: "Portal or web form parsed" },
        { label: "Initial Reply", detail: "Approved intake questions sent" },
        { label: "Follow-Up Scheduled", detail: "Day 1, 3, and 7 check-ins" },
        { label: "Prospect Replies", detail: "Intent and criteria refreshed" },
        { label: "Agent Notified", detail: "CRM record and summary delivered" },
      ],
      rules: [
        { id: "re-1", priority: "P1", title: "Pre-Approved Buyer Above $850K", channel: "Voice + SMS", sla: "Immediate Alert" },
        { id: "re-2", priority: "P2", title: "Seller Valuation Request", channel: "Web Form", sla: "Same Hour" },
        { id: "re-3", priority: "P3", title: "After-Hours Leasing Inquiry", channel: "SMS + Web", sla: "Next Check-In" },
      ],
      appointmentTitle: "418 Harbor View: Private Tour Request",
      appointmentSteps: [
        "Checks configured agent calendar availability",
        "Sends confirmation details and rescheduling link",
        "Queues 24h and 2h reminder messages",
      ],
      slots: [
        { id: "s1", day: "Thu, Jan 14", time: "10:30 AM", owner: "M. Reyes", status: "Available" },
        { id: "s2", day: "Thu, Jan 14", time: "2:00 PM", owner: "M. Reyes", status: "Suggested" },
        { id: "s3", day: "Fri, Jan 15", time: "11:15 AM", owner: "A. Kapoor", status: "Available" },
        { id: "s4", day: "Sat, Jan 16", time: "1:00 PM", owner: "M. Reyes", status: "Available" },
      ],
      queue: [
        {
          id: "re-q1",
          channel: "Messaging",
          sender: "Elena Vance",
          summary: "Asking about 418 Harbor View. Cash buyer relocating next month.",
          intent: "High Intent",
          time: "Just now",
        },
        {
          id: "re-q2",
          channel: "Web Form",
          sender: "Marcus Sterling",
          summary: "Requested a private showing for Oakridge Penthouse on Thursday.",
          intent: "Tour Request",
          time: "4m ago",
        },
        {
          id: "re-q3",
          channel: "SMS",
          sender: "Claire Bennett",
          summary: "Asked about HOA fees and pet rules on a 2BR listing.",
          intent: "Qualifying",
          time: "9m ago",
        },
        {
          id: "re-q4",
          channel: "Inbound Voice",
          sender: "David Chen",
          summary: "After-hours call captured. Looking for 3BR family homes in spring.",
          intent: "Follow-Up",
          time: "18m ago",
        },
      ],
      stats7d: { incoming: 46, responseSec: 18, qualified: 24, appointments: 11, followUps: 68 },
      stats30d: { incoming: 188, responseSec: 21, qualified: 96, appointments: 42, followUps: 274 },
    },
  },
  {
    slug: "wealth-management",
    name: "Wealth Management and Financial Advisory",
    shortName: "Wealth Management",
    tagline: "Consultation intake, appointment scheduling, onboarding prep, and client routing.",
    heroDescription:
      "Streamline prospective client intake, coordinate discovery meetings, automate administrative onboarding checklists, and route service requests to the right advisor or operations desk.",
    overview:
      "Advisory practices balance high client expectations with strict compliance obligations. ZoltFlow handles purely administrative workflows around inquiry capture, scheduling, and document reminders so advisors stay focused on client relationships and planning.",
    commonProblems: [
      "Prospective household inquiries waiting days for a callback during tax or review season",
      "Associates manually chasing signed onboarding forms and scheduling links",
      "General client service messages landing in senior advisors' personal inboxes",
    ],
    workflows: [
      {
        title: "Prospective client intake",
        description:
          "Gathers contact info, preferred office, planning topic (retirement, estate, business exit), and best meeting times.",
      },
      {
        title: "Consultation scheduling",
        description:
          "Offers approved discovery slots with the appropriate advisor based on topic or service tier.",
      },
      {
        title: "Onboarding checklist reminders",
        description:
          "Tracks missing administrative items and sends polite reminders until operations marks them complete.",
      },
      {
        title: "Client service routing",
        description:
          "Separates routine address updates or meeting requests from urgent advisor inquiries with clear audit trails.",
      },
    ],
    humanBoundary:
      "ZoltFlow does not provide financial, tax, or investment advice, recommend products, or evaluate suitability. All regulated conversations remain with licensed advisors.",
    metaTitle: "AI Automation for Wealth Management and Advisory Firms",
    metaDescription:
      "Administrative workflow automation for financial advisory firms covering consultation intake, scheduling, onboarding reminders, and client routing.",
    estimatorDefaults: {
      monthlyInquiries: 40,
      unansweredPct: 20,
      recoveryPct: 45,
      conversionPct: 8,
      avgCustomerValue: 7500,
      adminHoursPerMonth: 55,
      hourlyLaborCost: 65,
    },
    crmExamples: ["Salesforce", "Wealthbox", "Redtail", "HubSpot"],
    studio: {
      transcriptTitle: "Introductory Consultation Request",
      prospectLabel: "Prospective Client",
      intentBadge: "Consultation Ready",
      messages: [
        {
          role: "prospect",
          time: "6:42 PM",
          text: "I am selling my business later this year and want to speak with an advisor about planning.",
        },
        {
          role: "assistant",
          time: "6:42 PM",
          text: "Thank you for reaching out. I cannot provide financial advice, but I can gather a few details and help coordinate an introductory call with an advisor. Would next week work?",
        },
        {
          role: "prospect",
          time: "6:43 PM",
          text: "Yes, Tuesday or Wednesday morning is best. Mostly focused on post-sale planning and tax coordination.",
        },
        {
          role: "assistant",
          time: "6:43 PM",
          text: "Noted. I have logged your topic and timing preference for our client services desk and prepared Tuesday morning options for advisor H. Patel.",
        },
      ],
      payloadFields: [
        { label: "Planning Topic", value: "Business Exit Prep" },
        { label: "Window", value: "Tue / Wed Morning" },
        { label: "Advisor Tier", value: "Senior Planning" },
        { label: "Compliance Flag", value: "Admin Intake Only" },
      ],
      team: [
        { initials: "HP", name: "H. Patel", role: "Lead Advisor", specialty: "Business Owners" },
        { initials: "LN", name: "L. Novak", role: "Client Service", specialty: "Onboarding Ops" },
        { initials: "RT", name: "R. Torres", role: "Associate", specialty: "Retirement Intake" },
        { initials: "CC", name: "Compliance", role: "Review Desk", specialty: "Approved Scripts" },
      ],
      followUpStages: [
        { label: "Inquiry Logged", detail: "Web or referral form captured" },
        { label: "Admin Intake Sent", detail: "Non-advisory acknowledgment" },
        { label: "Meeting Proposed", detail: "Advisor slots shared" },
        { label: "Prep Checklist", detail: "Optional background form" },
        { label: "Advisor Handoff", detail: "Summary synced for call prep" },
      ],
      rules: [
        { id: "wm-1", priority: "P1", title: "Referral / Business Exit Inquiry", channel: "Web + Voice", sla: "Same Day" },
        { id: "wm-2", priority: "P2", title: "Annual Review Reschedule", channel: "Email + SMS", sla: "Next Business Day" },
        { id: "wm-3", priority: "P3", title: "Routine Admin Request", channel: "Client Portal", sla: "Operations Queue" },
      ],
      appointmentTitle: "Introductory Planning Consultation",
      appointmentSteps: [
        "Offers advisor slots from approved calendar windows",
        "Attaches non-advisory intake summary for prep",
        "Sends confirmation and reschedule link",
      ],
      slots: [
        { id: "w1", day: "Tue, Jan 19", time: "9:30 AM", owner: "H. Patel", status: "Suggested" },
        { id: "w2", day: "Tue, Jan 19", time: "11:00 AM", owner: "H. Patel", status: "Available" },
        { id: "w3", day: "Wed, Jan 20", time: "10:00 AM", owner: "R. Torres", status: "Available" },
        { id: "w4", day: "Thu, Jan 21", time: "2:30 PM", owner: "H. Patel", status: "Available" },
      ],
      queue: [
        {
          id: "wm-q1",
          channel: "Web Form",
          sender: "Daniel Brooks",
          summary: "Business owner seeking introductory call before Q3 exit timeline.",
          intent: "High Priority",
          time: "12m ago",
        },
        {
          id: "wm-q2",
          channel: "Email",
          sender: "Priya Nair",
          summary: "Existing client requesting to move quarterly review meeting.",
          intent: "Scheduling",
          time: "28m ago",
        },
        {
          id: "wm-q3",
          channel: "Inbound Voice",
          sender: "Thomas Grant",
          summary: "Referral inquiry asking about retirement planning availability.",
          intent: "Consultation",
          time: "41m ago",
        },
      ],
      stats7d: { incoming: 18, responseSec: 22, qualified: 11, appointments: 7, followUps: 29 },
      stats30d: { incoming: 74, responseSec: 24, qualified: 46, appointments: 28, followUps: 112 },
    },
  },
  {
    slug: "mortgage",
    name: "Mortgage and Lending Brokerages",
    shortName: "Mortgage",
    tagline: "Consultation scheduling, document-request reminders, and administrative intake.",
    heroDescription:
      "Respond to borrower inquiries quickly, organize consultation scheduling, send friendly reminders for missing paperwork, and keep loan officers focused on advising clients.",
    overview:
      "Borrowers often compare several lenders within the same afternoon, and closing timelines slip when missing documents sit in email threads. ZoltFlow automates routine intake, scheduling, and document reminders while leaving every credit and lending decision to licensed professionals.",
    commonProblems: [
      "Purchase and refinance inquiries going unanswered outside standard office hours",
      "Processors spending hours every week nudging borrowers for outstanding paperwork",
      "Incomplete intake notes slowing down the first consultation call",
    ],
    workflows: [
      {
        title: "Borrower intake capture",
        description:
          "Collects basic contact details, loan goal (purchase, refinance, renewal), and target closing date.",
      },
      {
        title: "Consultation booking",
        description:
          "Coordinates initial calls with licensed loan officers based on product focus or region.",
      },
      {
        title: "Document-request reminders",
        description:
          "Tracks checklist status and sends clear follow-ups until items are uploaded to your secure portal.",
      },
      {
        title: "Realtor partner updates",
        description:
          "Triggers non-sensitive milestone updates once loan officers approve the status change.",
      },
    ],
    humanBoundary:
      "ZoltFlow never makes credit decisions, quotes binding interest rates, determines eligibility, or collects sensitive financial documents directly in chat. All lending judgments stay with licensed loan officers.",
    metaTitle: "AI Automation for Mortgage and Lending Brokerages",
    metaDescription:
      "Streamline borrower inquiry intake, consultation scheduling, and document-request reminders for mortgage brokerages without automating lending decisions.",
    estimatorDefaults: {
      monthlyInquiries: 85,
      unansweredPct: 25,
      recoveryPct: 45,
      conversionPct: 6,
      avgCustomerValue: 4500,
      adminHoursPerMonth: 60,
      hourlyLaborCost: 48,
    },
    crmExamples: ["Encompass", "Jungo", "Salesforce", "HubSpot"],
    studio: {
      transcriptTitle: "Purchase Pre-Qualification Call Request",
      prospectLabel: "Borrower Inquiry",
      intentBadge: "Ready to Book",
      messages: [
        {
          role: "prospect",
          time: "7:20 PM",
          text: "We are looking to buy our first home in the spring and want to understand the process.",
        },
        {
          role: "assistant",
          time: "7:20 PM",
          text: "Happy to help schedule a call with a licensed loan officer. I cannot quote rates or confirm eligibility, so please do not share sensitive financial numbers here. What month are you hoping to buy?",
        },
        {
          role: "prospect",
          time: "7:21 PM",
          text: "Likely April or May. We have a phone call preference in the evenings after 5 PM.",
        },
        {
          role: "assistant",
          time: "7:21 PM",
          text: "Got it. I logged a spring purchase inquiry and evening preference for loan officer K. Alvarez, with options starting tomorrow at 5:30 PM.",
        },
      ],
      payloadFields: [
        { label: "Loan Goal", value: "First-Time Purchase" },
        { label: "Target Window", value: "April / May" },
        { label: "Call Preference", value: "After 5:00 PM" },
        { label: "Data Guardrail", value: "No SSN/Docs in Chat" },
      ],
      team: [
        { initials: "KA", name: "K. Alvarez", role: "Loan Officer", specialty: "Residential Purchase" },
        { initials: "JD", name: "J. Dawson", role: "Refinance Desk", specialty: "Rate & Term" },
        { initials: "MP", name: "M. Park", role: "Processor", specialty: "Document Chase" },
        { initials: "CO", name: "Compliance", role: "Oversight", specialty: "Licensed Review" },
      ],
      followUpStages: [
        { label: "Inquiry Received", detail: "Partner referral or web lead" },
        { label: "Safe Intake Sent", detail: "Basic goals only (no sensitive data)" },
        { label: "Call Scheduled", detail: "Matched to loan officer calendar" },
        { label: "Portal Link Sent", detail: "Secure document upload reminder" },
        { label: "Checklist Follow-Up", detail: "Automated nudges until complete" },
      ],
      rules: [
        { id: "mg-1", priority: "P1", title: "Accepted Offer / Urgent Closing", channel: "Voice + SMS", sla: "Immediate Alert" },
        { id: "mg-2", priority: "P2", title: "Partner Realtor Referral", channel: "Email + Web", sla: "Same Hour" },
        { id: "mg-3", priority: "P3", title: "Missing Document Reminder", channel: "Portal + SMS", sla: "Scheduled Cadence" },
      ],
      appointmentTitle: "Initial Borrower Consultation",
      appointmentSteps: [
        "Schedules with a licensed loan officer",
        "Shares secure portal link separately (no docs via SMS)",
        "Sends reminder before the call",
      ],
      slots: [
        { id: "m1", day: "Wed, Jan 20", time: "5:30 PM", owner: "K. Alvarez", status: "Suggested" },
        { id: "m2", day: "Thu, Jan 21", time: "12:00 PM", owner: "J. Dawson", status: "Available" },
        { id: "m3", day: "Thu, Jan 21", time: "6:00 PM", owner: "K. Alvarez", status: "Available" },
        { id: "m4", day: "Fri, Jan 22", time: "9:30 AM", owner: "J. Dawson", status: "Available" },
      ],
      queue: [
        {
          id: "mg-q1",
          channel: "Web Form",
          sender: "Hannah & Leo Ortiz",
          summary: "First-time buyers targeting spring closing. Prefer evening call.",
          intent: "Consultation",
          time: "6m ago",
        },
        {
          id: "mg-q2",
          channel: "SMS",
          sender: "Samuel Wright",
          summary: "Confirmed secure portal link received for updated pay stubs.",
          intent: "Docs Pending",
          time: "19m ago",
        },
        {
          id: "mg-q3",
          channel: "Email",
          sender: "Oakwood Realty Partner",
          summary: "Referred buyer needing pre-approval consultation this week.",
          intent: "Partner Referral",
          time: "34m ago",
        },
      ],
      stats7d: { incoming: 34, responseSec: 19, qualified: 19, appointments: 12, followUps: 61 },
      stats30d: { incoming: 138, responseSec: 22, qualified: 79, appointments: 47, followUps: 245 },
    },
  },
  {
    slug: "insurance",
    name: "Insurance Brokerages",
    shortName: "Insurance",
    tagline: "Inquiry categorization, quote-request intake, renewal reminders, and follow-up.",
    heroDescription:
      "Sort inbound commercial and personal quote requests, capture baseline details before an agent calls, automate renewal reminder sequences, and reduce dropped follow-ups.",
    overview:
      "Independent agencies juggle new quote requests, policy renewals, certificate requests, and billing questions across multiple carriers. ZoltFlow organizes intake and follow-up workflows so licensed producers spend their time advising clients instead of sorting voicemails.",
    commonProblems: [
      "Quote requests sitting incomplete because key policy details are missing",
      "Renewal check-ins slipping during peak seasonal periods",
      "Service and claims calls crowding out new-business follow-up",
    ],
    workflows: [
      {
        title: "Inquiry categorization",
        description:
          "Separates new quote requests, renewals, certificate requests, and policy-service messages into the right queue.",
      },
      {
        title: "Quote-request intake",
        description:
          "Collects coverage line, renewal date, and preferred contact method before passing the summary to a producer.",
      },
      {
        title: "Renewal reminders",
        description:
          "Triggers structured outreach 60, 30, and 14 days ahead of upcoming policy renewal dates.",
      },
      {
        title: "Follow-up sequences",
        description:
          "Keeps open quotes from going cold with polite check-ins until the client replies or opts out.",
      },
    ],
    humanBoundary:
      "ZoltFlow does not perform underwriting, evaluate risk eligibility, bind coverage, or recommend policy terms. Licensed brokers approve every quote and coverage decision.",
    metaTitle: "AI Automation for Insurance Brokerages",
    metaDescription:
      "Automate inquiry categorization, quote-request intake, renewal reminders, and follow-up for independent insurance brokerages.",
    estimatorDefaults: {
      monthlyInquiries: 140,
      unansweredPct: 25,
      recoveryPct: 50,
      conversionPct: 5,
      avgCustomerValue: 2200,
      adminHoursPerMonth: 65,
      hourlyLaborCost: 42,
    },
    crmExamples: ["Applied Epic", "HawkSoft", "HubSpot", "Salesforce"],
    studio: {
      transcriptTitle: "Commercial Liability Quote Intake",
      prospectLabel: "Business Owner",
      intentBadge: "Quote Request",
      messages: [
        {
          role: "prospect",
          time: "5:48 PM",
          text: "Our commercial auto and general liability policy renews next month. Can we request a comparison quote?",
        },
        {
          role: "assistant",
          time: "5:48 PM",
          text: "Yes, we can prepare a request for a licensed broker. What is your business type, renewal date, and best daytime number?",
        },
        {
          role: "prospect",
          time: "5:49 PM",
          text: "Regional plumbing contractor, 6 service vans, renews February 18.",
        },
        {
          role: "assistant",
          time: "5:49 PM",
          text: "Thank you. I have categorized this as a commercial package renewal and queued it for producer T. Morales with your February 18 renewal date.",
        },
      ],
      payloadFields: [
        { label: "Coverage Line", value: "Commercial Auto + GL" },
        { label: "Industry", value: "Contractor (6 Vans)" },
        { label: "Renewal Date", value: "Feb 18" },
        { label: "Decision Owner", value: "Licensed Producer" },
      ],
      team: [
        { initials: "TM", name: "T. Morales", role: "Commercial Lead", specialty: "Fleet & GL" },
        { initials: "EB", name: "E. Brooks", role: "Personal Lines", specialty: "Home & Auto" },
        { initials: "SG", name: "S. Gupta", role: "Renewals Desk", specialty: "60/30 Day Checks" },
        { initials: "SC", name: "Service Team", role: "COI & Changes", specialty: "Existing Policies" },
      ],
      followUpStages: [
        { label: "Request Sorted", detail: "Quote, renewal, or service tag" },
        { label: "Baseline Intake", detail: "Coverage line and renewal date" },
        { label: "Producer Assigned", detail: "Matched to line of business" },
        { label: "Quote Follow-Up", detail: "Check-ins on open proposals" },
        { label: "Human Review", detail: "Broker handles terms and binding" },
      ],
      rules: [
        { id: "in-1", priority: "P1", title: "Renewal Within 30 Days", channel: "Web + Voice", sla: "Same Day" },
        { id: "in-2", priority: "P2", title: "New Commercial Package Quote", channel: "Web Form", sla: "Producer Queue" },
        { id: "in-3", priority: "P3", title: "Certificate of Insurance (COI)", channel: "Email", sla: "Service Desk" },
      ],
      appointmentTitle: "Policy Comparison Review Call",
      appointmentSteps: [
        "Confirms renewal timeline before the call",
        "Routes intake packet to the licensed producer",
        "Schedules post-quote review reminder",
      ],
      slots: [
        { id: "i1", day: "Thu, Jan 21", time: "9:00 AM", owner: "T. Morales", status: "Suggested" },
        { id: "i2", day: "Thu, Jan 21", time: "1:30 PM", owner: "T. Morales", status: "Available" },
        { id: "i3", day: "Fri, Jan 22", time: "10:45 AM", owner: "S. Gupta", status: "Available" },
        { id: "i4", day: "Mon, Jan 25", time: "3:00 PM", owner: "E. Brooks", status: "Available" },
      ],
      queue: [
        {
          id: "in-q1",
          channel: "Web Form",
          sender: "Ridgeway Mechanical",
          summary: "Commercial auto and GL renewal comparison due Feb 18.",
          intent: "Commercial Quote",
          time: "5m ago",
        },
        {
          id: "in-q2",
          channel: "Email",
          sender: "Nina Alvarez",
          summary: "Requested updated Certificate of Insurance for new vendor.",
          intent: "Policy Service",
          time: "14m ago",
        },
        {
          id: "in-q3",
          channel: "Inbound Voice",
          sender: "Robert Shaw",
          summary: "Inquiring about bundling home and umbrella policies.",
          intent: "Personal Lines",
          time: "27m ago",
        },
      ],
      stats7d: { incoming: 58, responseSec: 17, qualified: 33, appointments: 15, followUps: 92 },
      stats30d: { incoming: 232, responseSec: 19, qualified: 129, appointments: 58, followUps: 380 },
    },
  },
  {
    slug: "investment-firms",
    name: "Investment Firms",
    shortName: "Investment Firms",
    tagline: "Investor inquiry routing, meeting coordination, and internal administrative workflows.",
    heroDescription:
      "Route prospective LP and partner inquiries cleanly, coordinate executive briefings, and reduce manual overhead across investor relations and internal operations.",
    overview:
      "Investment firms receive sensitive, high-context inquiries across referrals, websites, and events. ZoltFlow helps streamline non-advisory intake, meeting coordination, and internal routing while keeping every investment or compliance decision squarely with authorized principals.",
    commonProblems: [
      "Inbound investor inquiries scattered across partner inboxes and general contact aliases",
      "Time-consuming scheduling across multiple principals and time zones",
      "Manual CRM updates and follow-up tracking after conferences or introductions",
    ],
    workflows: [
      {
        title: "Investor inquiry routing",
        description:
          "Categorizes inbound messages (allocators, founders, press, vendors) and routes them to the correct internal contact.",
      },
      {
        title: "Meeting coordination",
        description:
          "Gathers timezone preferences, attendee list, and agenda context before proposing approved briefing windows.",
      },
      {
        title: "Internal admin workflows",
        description:
          "Summarizes intake notes into CRM records and assigns structured follow-up tasks after events or introductions.",
      },
      {
        title: "Request status tracking",
        description:
          "Keeps investor relations logs organized so no serious introduction sits without a documented owner.",
      },
    ],
    humanBoundary:
      "ZoltFlow is strictly a workflow tool. It does not solicit investments, verify accreditation, provide performance projections, or offer investment recommendations.",
    metaTitle: "AI Automation for Investment Firms",
    metaDescription:
      "Operational workflow automation for investment firms covering investor inquiry routing, meeting coordination, and internal administrative workflows.",
    estimatorDefaults: {
      monthlyInquiries: 30,
      unansweredPct: 20,
      recoveryPct: 40,
      conversionPct: 5,
      avgCustomerValue: 18000,
      adminHoursPerMonth: 50,
      hourlyLaborCost: 75,
    },
    crmExamples: ["Affinity", "Salesforce", "HubSpot", "DealCloud"],
    studio: {
      transcriptTitle: "Prospective LP Inquiry Routing",
      prospectLabel: "Inbound Contact",
      intentBadge: "IR Routing",
      messages: [
        {
          role: "prospect",
          time: "4:12 PM",
          text: "I am reaching out on behalf of a single-family office interested in learning about your firm mandate.",
        },
        {
          role: "assistant",
          time: "4:12 PM",
          text: "Thank you for contacting the firm. I can collect basic introduction details for our investor relations team. May I confirm your organization name, region, and preferred meeting window?",
        },
        {
          role: "prospect",
          time: "4:13 PM",
          text: "Northbridge Family Office, Zurich (CET). Available next Thursday afternoon.",
        },
        {
          role: "assistant",
          time: "4:13 PM",
          text: "Thank you. I have logged the request with timezone noted and routed it to our investor relations desk for human review and scheduling.",
        },
      ],
      payloadFields: [
        { label: "Category", value: "Family Office Inquiry" },
        { label: "Region / TZ", value: "Zurich (CET)" },
        { label: "Window", value: "Next Thu PM" },
        { label: "Action", value: "IR Manual Review" },
      ],
      team: [
        { initials: "IR", name: "IR Desk", role: "Relations", specialty: "Allocator Intake" },
        { initials: "VP", name: "V. Petrov", role: "Principal", specialty: "Intro Briefings" },
        { initials: "EA", name: "Ops Team", role: "Scheduling", specialty: "Calendar Mgmt" },
        { initials: "LG", name: "Legal / Comp", role: "Review", specialty: "Disclosures" },
      ],
      followUpStages: [
        { label: "Inbound Triaged", detail: "Allocator, founder, or vendor" },
        { label: "Context Captured", detail: "Firm, region, and topic" },
        { label: "IR Review", detail: "Human confirms appropriate response" },
        { label: "Meeting Proposed", detail: "Cross-timezone slot coordination" },
        { label: "CRM Updated", detail: "Owner and follow-up task logged" },
      ],
      rules: [
        { id: "iv-1", priority: "P1", title: "Institutional / Family Office", channel: "Web + Email", sla: "IR Lead Alert" },
        { id: "iv-2", priority: "P2", title: "Existing LP Admin Request", channel: "Portal + Email", sla: "Operations Queue" },
        { id: "iv-3", priority: "P3", title: "General Vendor / Press", channel: "Web Form", sla: "Weekly Digest" },
      ],
      appointmentTitle: "Introductory Firm Briefing",
      appointmentSteps: [
        "Requires human IR approval before confirming",
        "Accounts for attendee time zones",
        "Logs meeting context in firm CRM",
      ],
      slots: [
        { id: "v1", day: "Thu, Jan 28", time: "2:00 PM CET", owner: "IR Desk", status: "Pending Review" },
        { id: "v2", day: "Thu, Jan 28", time: "4:00 PM CET", owner: "V. Petrov", status: "Available" },
        { id: "v3", day: "Fri, Jan 29", time: "10:30 AM CET", owner: "IR Desk", status: "Available" },
        { id: "v4", day: "Mon, Feb 01", time: "3:00 PM CET", owner: "V. Petrov", status: "Available" },
      ],
      queue: [
        {
          id: "iv-q1",
          channel: "Email",
          sender: "Northbridge Family Office",
          summary: "Requesting introductory call regarding firm mandate (CET).",
          intent: "IR Priority",
          time: "11m ago",
        },
        {
          id: "iv-q2",
          channel: "Web Form",
          sender: "Helios Analytics",
          summary: "Series A founder sharing deck and contact summary.",
          intent: "Deal Flow",
          time: "32m ago",
        },
        {
          id: "iv-q3",
          channel: "Email",
          sender: "Event Coordinator",
          summary: "Confirming speaker briefing logistics for Q1 summit.",
          intent: "Admin",
          time: "1h ago",
        },
      ],
      stats7d: { incoming: 14, responseSec: 25, qualified: 8, appointments: 4, followUps: 22 },
      stats30d: { incoming: 56, responseSec: 26, qualified: 31, appointments: 16, followUps: 89 },
    },
  },
  {
    slug: "luxury",
    name: "Luxury Goods and Services",
    shortName: "Luxury",
    tagline: "High-value inquiry handling, private consultations, and personalized follow-up.",
    heroDescription:
      "Deliver prompt, understated service for private inquiries, arrange showroom or virtual appointments, and maintain thoughtful follow-up without generic templates.",
    overview:
      "Clients inquiring about bespoke jewelry, collector vehicles, architectural interiors, or private concierge services expect discreet, timely attention. ZoltFlow supports client advisors with consistent intake, consultation booking, and follow-up tracking while keeping personal relationships front and center.",
    commonProblems: [
      "International time-zone inquiries waiting overnight for an initial reply",
      "Boutique staff unable to answer phones while hosting private appointments",
      "Bespoke requests losing momentum between showroom visit and final decision",
    ],
    workflows: [
      {
        title: "Discreet inquiry handling",
        description:
          "Greets prospects with brand-aligned phrasing and captures product interest, preferred boutique, and contact channel.",
      },
      {
        title: "Private consultation booking",
        description:
          "Coordinates in-person showroom or video viewing requests with the appropriate client advisor.",
      },
      {
        title: "Personalized follow-up",
        description:
          "Drafts or schedules thoughtful check-ins tied to the specific piece, event, or timeline noted during intake.",
      },
      {
        title: "VIP handoff notes",
        description:
          "Passes complete preferences and conversation context directly to senior advisors before the visit.",
      },
    ],
    humanBoundary:
      "Client advisors manage bespoke pricing, authenticity documentation, custom sourcing, and final sale terms. Automated messages stay polite, brief, and non-binding.",
    metaTitle: "AI Automation for Luxury Goods and Services",
    metaDescription:
      "Concierge-grade inquiry handling, private consultation scheduling, and thoughtful follow-up workflows for luxury retail and service brands.",
    estimatorDefaults: {
      monthlyInquiries: 65,
      unansweredPct: 25,
      recoveryPct: 50,
      conversionPct: 5,
      avgCustomerValue: 9000,
      adminHoursPerMonth: 40,
      hourlyLaborCost: 50,
    },
    crmExamples: ["Salesforce", "HubSpot", "Clientbook", "Custom Clienteling"],
    studio: {
      transcriptTitle: "Private Showroom Viewing Request",
      prospectLabel: "Private Client",
      intentBadge: "Private Viewing",
      messages: [
        {
          role: "prospect",
          time: "8:05 PM",
          text: "I am visiting next week and would like to arrange a private viewing for two bespoke pieces.",
        },
        {
          role: "assistant",
          time: "8:05 PM",
          text: "It would be our pleasure to coordinate with a client advisor. Which day works best for your visit, and do you prefer our flagship showroom or a private video preview first?",
        },
        {
          role: "prospect",
          time: "8:06 PM",
          text: "Flagship showroom on Friday afternoon, ideally after 3 PM.",
        },
        {
          role: "assistant",
          time: "8:06 PM",
          text: "Noted. I have shared your request with senior advisor C. Laurent, who will confirm availability and any preparation details directly.",
        },
      ],
      payloadFields: [
        { label: "Visit Format", value: "Flagship Showroom" },
        { label: "Interest", value: "Bespoke (2 Pieces)" },
        { label: "Preferred Time", value: "Friday After 3 PM" },
        { label: "Advisor", value: "C. Laurent" },
      ],
      team: [
        { initials: "CL", name: "C. Laurent", role: "Senior Advisor", specialty: "Private Client" },
        { initials: "AR", name: "A. Rossi", role: "Showroom Host", specialty: "Appointments" },
        { initials: "MK", name: "M. Klein", role: "Sourcing", specialty: "Bespoke Orders" },
        { initials: "CR", name: "Concierge", role: "Follow-Up", specialty: "Global TZ" },
      ],
      followUpStages: [
        { label: "Inquiry Greeted", detail: "Brand-aligned message sent" },
        { label: "Preferences Noted", detail: "Piece, format, and timing" },
        { label: "Advisor Matched", detail: "Senior host alerted" },
        { label: "Visit Confirmed", detail: "Discreet confirmation details" },
        { label: "Post-Visit Care", detail: "Timed follow-up draft ready" },
      ],
      rules: [
        { id: "lx-1", priority: "P1", title: "Private Showroom / High-Value Request", channel: "Messaging + Voice", sla: "Advisor Alert" },
        { id: "lx-2", priority: "P2", title: "Custom Sourcing Inquiry", channel: "Web Form", sla: "Same Day" },
        { id: "lx-3", priority: "P3", title: "Care & After-Sales Question", channel: "Email", sla: "Concierge Queue" },
      ],
      appointmentTitle: "Private Showroom Consultation",
      appointmentSteps: [
        "Coordinates host and advisor availability",
        "Logs client preferences quietly in CRM",
        "Sends confirmation with discreet arrival notes",
      ],
      slots: [
        { id: "l1", day: "Fri, Jan 22", time: "3:30 PM", owner: "C. Laurent", status: "Suggested" },
        { id: "l2", day: "Fri, Jan 22", time: "5:00 PM", owner: "C. Laurent", status: "Available" },
        { id: "l3", day: "Sat, Jan 23", time: "11:00 AM", owner: "A. Rossi", status: "Available" },
        { id: "l4", day: "Sat, Jan 23", time: "2:00 PM", owner: "C. Laurent", status: "Available" },
      ],
      queue: [
        {
          id: "lx-q1",
          channel: "Messaging",
          sender: "Sophie Moreau",
          summary: "Requesting private Friday afternoon appointment for two pieces.",
          intent: "Private Viewing",
          time: "8m ago",
        },
        {
          id: "lx-q2",
          channel: "Web Form",
          sender: "Julian Mercer",
          summary: "International buyer asking about availability and lead times.",
          intent: "Sourcing",
          time: "24m ago",
        },
        {
          id: "lx-q3",
          channel: "Email",
          sender: "Atelier Client",
          summary: "Follow-up request regarding scheduled restoration pickup.",
          intent: "After-Sales",
          time: "52m ago",
        },
      ],
      stats7d: { incoming: 27, responseSec: 16, qualified: 18, appointments: 9, followUps: 34 },
      stats30d: { incoming: 109, responseSec: 18, qualified: 71, appointments: 36, followUps: 141 },
    },
  },
  {
    slug: "professional-services",
    name: "High-Ticket Professional Services",
    shortName: "Professional Services",
    tagline: "Consultation intake, qualification, scheduling, and client onboarding workflows.",
    heroDescription:
      "Qualify project inquiries, coordinate partner discovery calls, automate proposal follow-ups, and cut repetitive administration across consulting, architecture, and advisory practices.",
    overview:
      "Partner-led firms lose valuable billable capacity to unscoped inquiries, back-and-forth scheduling, and manual onboarding steps. ZoltFlow handles structured intake and follow-up so senior professionals enter every conversation prepared.",
    commonProblems: [
      "Partners spending hours screening inquiries that fall outside firm scope",
      "Email chains dragging out scheduling for initial discovery calls",
      "Proposals stalling simply because no one followed up consistently",
    ],
    workflows: [
      {
        title: "Structured project intake",
        description:
          "Collects scope summary, timeline, company size, and decision maker context before booking a call.",
      },
      {
        title: "Fit routing",
        description:
          "Directs ideal engagements to senior partners and shares polite alternatives or follow-up links for out-of-scope requests.",
      },
      {
        title: "Proposal follow-up",
        description:
          "Schedules respectful check-ins after a partner sends an engagement letter or project estimate.",
      },
      {
        title: "Kickoff onboarding tasks",
        description:
          "Coordinates kickoff scheduling, questionnaire reminders, and internal folder/task setup.",
      },
    ],
    humanBoundary:
      "Partners handle scope advice, regulated opinions, legal or tax guidance, and final fee proposals. Automation handles coordination and preparation only.",
    metaTitle: "AI Automation for High-Ticket Professional Services",
    metaDescription:
      "Automate project inquiry intake, qualification, discovery scheduling, and proposal follow-up for consulting and partner-led service firms.",
    estimatorDefaults: {
      monthlyInquiries: 55,
      unansweredPct: 20,
      recoveryPct: 45,
      conversionPct: 7,
      avgCustomerValue: 12000,
      adminHoursPerMonth: 50,
      hourlyLaborCost: 70,
    },
    crmExamples: ["HubSpot", "Salesforce", "Pipedrive", "Zoho CRM"],
    studio: {
      transcriptTitle: "Advisory Engagement Intake",
      prospectLabel: "Prospective Client",
      intentBadge: "Scope Match",
      messages: [
        {
          role: "prospect",
          time: "1:18 PM",
          text: "We need an operational audit for a 40-person firm ahead of our expansion next quarter.",
        },
        {
          role: "assistant",
          time: "1:18 PM",
          text: "Thank you for reaching out. To prepare a partner discovery call, could you share your target start date and primary systems currently in use?",
        },
        {
          role: "prospect",
          time: "1:19 PM",
          text: "Aiming to start within 30 days. Currently running HubSpot, NetSuite, and Slack.",
        },
        {
          role: "assistant",
          time: "1:19 PM",
          text: "Got it. I have summarized your team size, timing, and stack for partner E. Lindqvist and proposed discovery call times for next week.",
        },
      ],
      payloadFields: [
        { label: "Engagement", value: "Operational Audit" },
        { label: "Team Size", value: "40 People" },
        { label: "Target Start", value: "Within 30 Days" },
        { label: "Current Stack", value: "HubSpot / NetSuite" },
      ],
      team: [
        { initials: "EL", name: "E. Lindqvist", role: "Partner", specialty: "Strategy & Ops" },
        { initials: "JW", name: "J. Walsh", role: "Engagement Lead", specialty: "Delivery Scope" },
        { initials: "NA", name: "N. Ahmed", role: "Operations", specialty: "Onboarding" },
        { initials: "BD", name: "Growth Desk", role: "Triage", specialty: "New Inquiries" },
      ],
      followUpStages: [
        { label: "Inquiry Received", detail: "Website or referral intake" },
        { label: "Scope Collected", detail: "Goals, timeline, and stack" },
        { label: "Partner Matched", detail: "Routed by practice area" },
        { label: "Discovery Booked", detail: "Briefing note attached" },
        { label: "Proposal Follow-Up", detail: "Gentle check-ins after send" },
      ],
      rules: [
        { id: "ps-1", priority: "P1", title: "Target Start Within 30 Days", channel: "Web + Email", sla: "Partner Alert" },
        { id: "ps-2", priority: "P2", title: "Partner Referral", channel: "Email", sla: "Same Day" },
        { id: "ps-3", priority: "P3", title: "Exploratory / Future Quarter", channel: "Web Form", sla: "Follow-Up Cadence" },
      ],
      appointmentTitle: "Partner Discovery Briefing",
      appointmentSteps: [
        "Shares intake summary with the partner beforehand",
        "Proposes slots matched to practice calendars",
        "Triggers post-proposal check-in reminders",
      ],
      slots: [
        { id: "p1", day: "Mon, Jan 25", time: "10:00 AM", owner: "E. Lindqvist", status: "Suggested" },
        { id: "p2", day: "Tue, Jan 26", time: "1:30 PM", owner: "J. Walsh", status: "Available" },
        { id: "p3", day: "Wed, Jan 27", time: "11:00 AM", owner: "E. Lindqvist", status: "Available" },
        { id: "p4", day: "Thu, Jan 28", time: "3:30 PM", owner: "J. Walsh", status: "Available" },
      ],
      queue: [
        {
          id: "ps-q1",
          channel: "Web Form",
          sender: "Meridian Advisory",
          summary: "40-person firm seeking operational audit within 30 days.",
          intent: "High Fit",
          time: "7m ago",
        },
        {
          id: "ps-q2",
          channel: "Email",
          sender: "Carter Architecture",
          summary: "Following up on proposal sent last Thursday.",
          intent: "Proposal Open",
          time: "22m ago",
        },
        {
          id: "ps-q3",
          channel: "Inbound Voice",
          sender: "Harbor Legal Group",
          summary: "Asked for partner availability regarding intake workflow review.",
          intent: "Discovery",
          time: "49m ago",
        },
      ],
      stats7d: { incoming: 23, responseSec: 20, qualified: 14, appointments: 8, followUps: 37 },
      stats30d: { incoming: 92, responseSec: 21, qualified: 57, appointments: 31, followUps: 148 },
    },
  },
]

export const INDUSTRY_MAP: Record<IndustrySlug, IndustryProfile> = Object.fromEntries(
  INDUSTRIES.map((industry) => [industry.slug, industry])
) as Record<IndustrySlug, IndustryProfile>

export function isValidIndustrySlug(slug: string): slug is IndustrySlug {
  return slug in INDUSTRY_MAP
}

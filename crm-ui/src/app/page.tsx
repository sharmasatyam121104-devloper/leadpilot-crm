"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Bot,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock,
  Kanban,
  LayoutDashboard,
  Mail,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/context/auth-context";

const navLinks = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
];

const leads = [
  {
    initials: "RM",
    name: "Rahul Mehta",
    company: "Acme Technologies",
    value: "$8,500",
    status: "Qualified",
    statusClass: "bg-emerald-50 text-emerald-700 border-emerald-100",
    time: "2m ago",
  },
  {
    initials: "AD",
    name: "Anjali Deshpande",
    company: "Brightwave Labs",
    value: "$12,000",
    status: "Proposal sent",
    statusClass: "bg-sky-50 text-[#0284C7] border-sky-100",
    time: "18m ago",
  },
  {
    initials: "SK",
    name: "Sanjay Kapoor",
    company: "Northstar Retail",
    value: "$4,200",
    status: "New lead",
    statusClass: "bg-amber-50 text-amber-700 border-amber-100",
    time: "1h ago",
  },
];

const pipeline = [
  { label: "New", count: 24, amount: "$42k", width: "100%", color: "bg-slate-200" },
  { label: "Qualified", count: 16, amount: "$68k", width: "72%", color: "bg-sky-200" },
  { label: "Proposal", count: 9, amount: "$54k", width: "48%", color: "bg-[#0284C7]" },
  { label: "Won", count: 5, amount: "$31k", width: "28%", color: "bg-emerald-400" },
];

const stats = [
  { label: "Pipeline value", value: "$195k", change: "+18%", icon: CircleDollarSign },
  { label: "Open deals", value: "64", change: "+8%", icon: Kanban },
  { label: "Win rate", value: "32%", change: "+4.2%", icon: TrendingUp },
];

const featureCards = [
  {
    icon: Users,
    title: "Every lead, in context",
    description:
      "See contact details, conversation history, and deal value in one timeline. Your team always knows the full story before the next call.",
  },
  {
    icon: BellRing,
    title: "Follow-ups that never slip",
    description:
      "Set reminders, assign tasks, and get a clear daily queue so hot leads never go cold because someone forgot to check a spreadsheet.",
  },
  {
    icon: BarChart3,
    title: "A pipeline you can trust",
    description:
      "Track every deal stage in real time, spot bottlenecks early, and forecast revenue with numbers your whole team believes in.",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Capture and qualify leads",
    description:
      "Bring inbound leads into one workspace, enrich them with context, and qualify the right opportunities fast.",
  },
  {
    step: "02",
    title: "Run a tight follow-up rhythm",
    description:
      "Assign owners, schedule next steps, and keep every conversation moving with a shared activity timeline.",
  },
  {
    step: "03",
    title: "Close with confidence",
    description:
      "See pipeline health at a glance, forecast accurately, and focus your team on the deals most likely to close.",
  },
];

const aiInsights = [
  {
    name: "Rahul Mehta",
    company: "Acme Technologies",
    note: "Proposal opened 3 times Â· No reply in 2 days",
    action: "Send follow-up",
    priority: "High priority",
    priorityClass: "bg-orange-50 text-[#EA580C] border-orange-100",
  },
  {
    name: "Anjali Deshpande",
    company: "Brightwave Labs",
    note: "Demo completed yesterday Â· Next step not booked",
    action: "Book meeting",
    priority: "Due today",
    priorityClass: "bg-sky-50 text-[#0284C7] border-sky-100",
  },
];

function Sparkline() {
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-28" aria-hidden="true">
      <defs>
        <linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 28 L15 24 L30 26 L45 18 L60 20 L75 12 L90 14 L105 6 L120 8 L120 36 L0 36 Z"
        fill="url(#sparkFill)"
      />
      <path
        d="M0 28 L15 24 L30 26 L45 18 L60 20 L75 12 L90 14 L105 6 L120 8"
        fill="none"
        stroke="#0284C7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="120" cy="8" r="2.5" fill="#0284C7" />
    </svg>
  );
}

export default function HomePage() {
  const year = 2026;
  const { isLoggedIn, loading } = useAuth();

  return (
    <main className="min-h-screen bg-white text-[#0B192C]">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-[72px] lg:px-8">
          <Logo priority className="h-10 w-auto mix-blend-multiply sm:h-11" width={200} height={112} />

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-[#0B192C]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {!loading && isLoggedIn ? (
              <Link
                href="/dashboard"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(2,132,199,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0369A1] active:scale-[0.98]"
              >
                Go to dashboard
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden rounded-full px-4 py-2 text-sm font-semibold text-[#0B192C] transition-all duration-200 hover:bg-slate-50 sm:inline-flex"
                >
                  Log in
                </Link>
              <Link
                href={!loading && isLoggedIn ? "/dashboard" : "/create-workspace"}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(249,115,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98]"
              >
                {!loading && isLoggedIn ? "Go to dashboard" : "Start free trial"}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
              </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden border-b border-slate-200/70">
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:28px_28px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-100/70 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-32 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-28">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50/80 px-3.5 py-1.5 text-[13px] font-semibold text-[#0284C7]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#0284C7] shadow-sm">
                <Sparkles className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
              </span>
              The CRM built for growing sales teams
            </p>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0B192C] sm:text-5xl lg:text-[56px]">
              Turn more leads into{" "}
              <span className="relative inline-block">
                <span className="relative z-10">closed deals.</span>
                <span className="absolute bottom-1 left-0 -z-0 h-3 w-full rounded-sm bg-sky-100" aria-hidden="true" />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
              LeadPilot gives your team one place to track leads, run follow-ups, and see exactly
              where every deal stands. Less busywork, more revenue.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(249,115,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98]"
              >
                Start free trial
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
              </Link>
              <a
                href="#product"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-[15px] font-semibold text-[#0B192C] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
              >
                See how it works
                <ChevronRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6">
              {["No credit card required", "Set up in under 5 minutes", "Free for small teams"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-500">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-50 text-[#0284C7] ring-1 ring-sky-100">
                    <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7" id="product">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[32px] bg-linear-to-br from-sky-100/60 via-white to-orange-50/60 blur-2xl" aria-hidden="true" />
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(11,25,44,0.10)]">
                <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                    </div>
                    <div className="ml-3 hidden items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1 text-xs text-slate-400 sm:flex">
                      <Search className="h-3 w-3" aria-hidden="true" />
                      Search leads, deals, companies...
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="hidden rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-500 sm:inline-flex">
                      This month
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0B192C] text-xs font-semibold text-white">
                      JR
                    </span>
                  </div>
                </div>

                <div className="grid min-h-[420px] grid-cols-1 md:grid-cols-[190px_1fr]">
                  <aside className="hidden border-r border-slate-200/80 bg-slate-50/60 p-4 md:block">
                    <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Workspace</p>
                    <div className="mt-4 space-y-1">
                      {[
                        { icon: LayoutDashboard, label: "Dashboard", active: true },
                        { icon: Users, label: "Leads", active: false },
                        { icon: Kanban, label: "Pipeline", active: false },
                        { icon: Mail, label: "Inbox", active: false },
                        { icon: Clock, label: "Tasks", active: false },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium ${
                              item.active
                                ? "bg-white text-[#0B192C] shadow-sm ring-1 ring-slate-200/80"
                                : "text-slate-500"
                            }`}
                          >
                            <Icon className={`h-4 w-4 ${item.active ? "text-[#0284C7]" : "text-slate-400"}`} strokeWidth={1.75} aria-hidden="true" />
                            {item.label}
                            {item.label === "Inbox" && (
                              <span className="ml-auto rounded-full bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-[#0284C7]">3</span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-8 rounded-xl border border-slate-200/80 bg-white p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Monthly goal</p>
                      <p className="mt-2 text-sm font-semibold text-[#0B192C]">$78k <span className="font-medium text-slate-400">/ $100k</span></p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full w-[78%] rounded-full bg-[#0284C7]" />
                      </div>
                      <p className="mt-2 text-[11px] text-slate-500">78% to target</p>
                    </div>
                  </aside>

                  <div className="bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold tracking-tight text-[#0B192C]">Sales overview</p>
                        <p className="mt-1 text-sm text-slate-500">Your team&apos;s performance this month</p>
                      </div>
                      <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0B192C] shadow-sm transition-all duration-200 hover:bg-slate-50">
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        Add lead
                      </button>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                          <div key={stat.label} className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-[#0284C7] ring-1 ring-sky-100">
                                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                                </span>
                                <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                              </div>
                              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
                                {stat.change}
                              </span>
                            </div>
                            <div className="mt-4 flex items-end justify-between gap-2">
                              <p className="text-2xl font-bold tracking-tight text-[#0B192C]">{stat.value}</p>
                              {stat.label === "Pipeline value" && <Sparkline />}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 grid gap-4 xl:grid-cols-[1.55fr_1fr]">
                      <div className="overflow-hidden rounded-xl border border-slate-200/80">
                        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/60 px-4 py-3">
                          <div>
                            <p className="text-sm font-semibold text-[#0B192C]">Recent leads</p>
                            <p className="text-xs text-slate-500">3 new this week</p>
                          </div>
                          <span className="text-xs font-medium text-[#0284C7]">View all</span>
                        </div>
                        <div className="divide-y divide-slate-100">
                          {leads.map((lead) => (
                            <div key={lead.name} className="flex items-center justify-between gap-3 px-4 py-3 transition-colors duration-200 hover:bg-slate-50/70">
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-[#0B192C] ring-1 ring-slate-200/80">
                                  {lead.initials}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-[#0B192C]">{lead.name}</p>
                                  <p className="truncate text-xs text-slate-500">{lead.company}</p>
                                </div>
                              </div>
                              <div className="hidden items-center gap-4 sm:flex">
                                <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${lead.statusClass}`}>
                                  {lead.status}
                                </span>
                                <div className="w-16 text-right">
                                  <p className="text-sm font-semibold text-[#0B192C]">{lead.value}</p>
                                  <p className="text-[11px] text-slate-400">{lead.time}</p>
                                </div>
                              </div>
                              <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:hidden ${lead.statusClass}`}>
                                {lead.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200/80 bg-slate-50/40 p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-[#0B192C]">Pipeline</p>
                            <p className="text-xs text-slate-500">By stage</p>
                          </div>
                          <MoreHorizontal className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        </div>
                        <div className="mt-5 space-y-4">
                          {pipeline.map((stage) => (
                            <div key={stage.label}>
                              <div className="mb-1.5 flex items-center justify-between text-xs">
                                <span className="font-medium text-slate-600">{stage.label}</span>
                                <span className="text-slate-400">{stage.count} <span className="text-slate-300">Â·</span> {stage.amount}</span>
                              </div>
                              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                <div className={`h-full rounded-full ${stage.color}`} style={{ width: stage.width }} />
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 rounded-lg border border-emerald-100 bg-emerald-50/70 px-3 py-2.5">
                          <p className="text-xs font-medium text-emerald-800">
                            <span className="font-semibold">+$12,400</span> added to pipeline this week
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
            <section className="border-b border-slate-200/70 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-medium text-slate-500">Trusted by sales teams that care about momentum</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4">
              {["Northstar", "Acme Technologies", "Brightwave", "Summit Group", "Harbor & Co."].map((name) => (
                <span key={name} className="text-[15px] font-semibold tracking-tight text-slate-400">
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-8 lg:gap-10">
            {[
              { value: "2,400+", label: "Leads tracked / day" },
              { value: "32%", label: "Avg. higher win rate" },
              { value: "5 min", label: "To get started" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-bold tracking-tight text-[#0B192C]">{item.value}</p>
                <p className="mt-1 text-sm text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="border-b border-slate-200/70 bg-[#F8FAFC] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                Built for the way sales works
              </p>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C] sm:text-5xl">
                Everything your pipeline needs.
                <span className="block text-slate-400">Nothing it doesn&apos;t.</span>
              </h2>
            </div>
            <p className="max-w-lg text-lg leading-8 text-slate-500 lg:col-span-5 lg:justify-self-end">
              LeadPilot keeps your leads, follow-ups, and deal flow organized so your team can spend
              time selling, not updating spreadsheets.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(11,25,44,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(11,25,44,0.08)] sm:p-8 lg:col-span-7">
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-md">
                  <div className="inline-flex rounded-xl border border-sky-100 bg-sky-50 p-2.5 text-[#0284C7]">
                    <Kanban className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#0B192C]">A pipeline that shows the truth</h3>
                  <p className="mt-3 text-base leading-7 text-slate-500">
                    Drag deals forward, spot stalled opportunities, and know your real forecast. Every stage is visible,
                    every number is current.
                  </p>
                </div>
                <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500 sm:inline-flex">
                  Live pipeline
                </span>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    title: "Qualified",
                    total: "$68,000",
                    deals: [
                      { name: "Acme Technologies", value: "$8,500", tone: "bg-sky-500" },
                      { name: "Summit Group", value: "$14,200", tone: "bg-sky-500" },
                    ],
                  },
                  {
                    title: "Proposal",
                    total: "$54,000",
                    deals: [
                      { name: "Brightwave Labs", value: "$12,000", tone: "bg-[#F97316]" },
                      { name: "Harbor & Co.", value: "$9,800", tone: "bg-[#F97316]" },
                    ],
                  },
                  {
                    title: "Won",
                    total: "$31,000",
                    deals: [
                      { name: "Northstar Retail", value: "$6,500", tone: "bg-emerald-500" },
                      { name: "Pixel Works", value: "$4,000", tone: "bg-emerald-500" },
                    ],
                  },
                ].map((col) => (
                  <div key={col.title} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-[#0B192C]">{col.title}</p>
                      <span className="text-[11px] font-medium text-slate-400">{col.total}</span>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {col.deals.map((deal) => (
                        <div key={deal.name} className="rounded-lg border border-slate-200/80 bg-white p-3 shadow-sm">
                          <div className="flex items-center gap-2">
                            <span className={`h-1.5 w-1.5 rounded-full ${deal.tone}`} />
                            <p className="truncate text-xs font-semibold text-[#0B192C]">{deal.name}</p>
                          </div>
                          <p className="mt-2 text-[11px] text-slate-500">{deal.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(11,25,44,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(11,25,44,0.08)] sm:p-8 lg:col-span-5">
              <div className="inline-flex rounded-xl border border-orange-100 bg-orange-50 p-2.5 text-[#F97316]">
                <BellRing className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#0B192C]">Never miss the next move</h3>
              <p className="mt-3 text-base leading-7 text-slate-500">
                LeadPilot turns activity into a clear daily plan, so your team always knows who to call, when, and why.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  { title: "Call Rahul Mehta", meta: "Acme Technologies Â· Due 10:30 AM", done: false },
                  { title: "Send proposal to Brightwave", meta: "Brightwave Labs Â· Due 1:00 PM", done: false },
                  { title: "Log demo notes", meta: "Summit Group Â· Completed", done: true },
                ].map((task) => (
                  <div key={task.title} className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${task.done ? "border-emerald-200 bg-emerald-50 text-emerald-600" : "border-slate-300 bg-white text-transparent"}`}>
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className={`text-sm font-semibold ${task.done ? "text-slate-400 line-through" : "text-[#0B192C]"}`}>{task.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{task.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {featureCards.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_1px_2px_rgba(11,25,44,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(11,25,44,0.08)] lg:col-span-4"
                >
                  <div className="inline-flex rounded-xl border border-sky-100 bg-sky-50 p-2.5 text-[#0284C7]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B192C]">{feature.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-slate-500">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200/70 bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
              AI sales assistant
            </p>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C] sm:text-5xl">
              Know your next best move.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-500">
              LeadPilot&apos;s assistant reads your pipeline activity and surfaces the follow-ups, risks, and
              opportunities that deserve your attention right now.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Spot deals going quiet before they slip away",
                "Draft follow-ups with full customer context",
                "Get a daily priority list based on real activity",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0284C7] ring-1 ring-sky-100">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <p className="text-base leading-7 text-slate-600">{item}</p>
                </div>
              ))}
            </div>

            <Link
              href="/register"
              className="group mt-9 inline-flex items-center gap-2 text-[15px] font-semibold text-[#0284C7] transition-colors duration-200 hover:text-[#0369A1]"
            >
              See it in action
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[32px] bg-linear-to-tr from-sky-100/70 via-white to-orange-50/50 blur-2xl" aria-hidden="true" />
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(11,25,44,0.10)]">
                <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/70 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B192C] text-white shadow-sm">
                      <Bot className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0B192C]">LeadPilot Assistant</p>
                      <p className="text-xs text-slate-500">Powered by your CRM activity</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Live
                  </span>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#0B192C] px-4 py-3 text-sm leading-6 text-white shadow-sm">
                      Which deals need my attention today?
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0284C7] ring-1 ring-sky-100">
                      <Sparkles className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-slate-200/80 bg-slate-50/60 p-4">
                      <p className="text-sm leading-6 text-slate-700">
                        You have <span className="font-semibold text-[#0B192C]">2 deals</span> that need attention today. Both have gone quiet after strong buying signals.
                      </p>

                      <div className="mt-4 space-y-3">
                        {aiInsights.map((item) => (
                          <div key={item.name} className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-[#0B192C] ring-1 ring-slate-200/80">
                                  {item.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-[#0B192C]">{item.name}</p>
                                  <p className="truncate text-xs text-slate-500">{item.company}</p>
                                </div>
                              </div>
                              <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${item.priorityClass}`}>
                                {item.priority}
                              </span>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-slate-600">{item.note}</p>
                            <button className="group mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] transition-colors duration-200 hover:text-[#0369A1]">
                              {item.action}
                              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pl-11">
                    {["Draft a follow-up", "Show stale deals", "Summarize pipeline"].map((chip) => (
                      <span key={chip} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
            <section id="workflow" className="border-b border-slate-200/70 bg-[#F8FAFC] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
              A simple, powerful workflow
            </p>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C] sm:text-5xl">
              From first contact to closed-won.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-500">
              Set up your workspace in minutes and give every rep a clear path from new lead to signed deal.
            </p>
          </div>

          <div className="relative mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
            <div className="absolute left-[16.5%] right-[16.5%] top-7 hidden h-px bg-linear-to-r from-transparent via-slate-300 to-transparent md:block" aria-hidden="true" />
            {workflowSteps.map((item) => (
              <div key={item.step} className="relative">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200/80 bg-white text-sm font-bold text-[#0284C7] shadow-[0_8px_20px_rgba(11,25,44,0.05)]">
                  {item.step}
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B192C]">{item.title}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-7 text-slate-500">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(11,25,44,0.04)]">
            <div className="grid divide-y divide-slate-200/80 md:grid-cols-3 md:divide-x md:divide-y-0">
              {[
                { icon: Users, label: "Capture leads", value: "Bring every inquiry into one shared inbox" },
                { icon: Clock, label: "Run follow-ups", value: "Keep next steps clear with tasks and reminders" },
                { icon: TrendingUp, label: "Grow revenue", value: "Focus on the deals with the highest momentum" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-4 p-6 sm:p-7">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-[#0284C7]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0B192C]">{item.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B192C] px-6 py-16 sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:28px_28px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0284C7]/30 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#F97316]/20 blur-3xl" aria-hidden="true" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <p className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-200">
                  Ready to close more deals?
                </p>
                <h2 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
                  Give your sales team the clarity they deserve.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
                  Start tracking leads, running follow-ups, and forecasting revenue in one place. Your next best customer is already waiting.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {["Free 14-day trial", "No credit card required", "Cancel anytime"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-sky-200 ring-1 ring-white/15">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 lg:items-end">
                <Link
                  href="/register"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#F97316] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(249,115,22,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98]"
                >
                  Start your free trial
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
                </Link>
                <p className="text-sm text-slate-400">Takes less than 5 minutes to set up.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <Logo className="h-10 w-auto mix-blend-multiply" width={180} height={101} />
              <p className="hidden max-w-xs text-sm leading-6 text-slate-500 sm:block">
                The CRM that helps sales teams close more deals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
              <a href="#product" className="transition-colors duration-200 hover:text-[#0B192C]">Product</a>
              <a href="#features" className="transition-colors duration-200 hover:text-[#0B192C]">Features</a>
              <a href="#workflow" className="transition-colors duration-200 hover:text-[#0B192C]">Workflow</a>
              {!loading && isLoggedIn ? (
                <Link href="/dashboard" className="transition-colors duration-200 hover:text-[#0284C7]">Go to dashboard</Link>
              ) : (
                <>
                  <Link href="/login" className="transition-colors duration-200 hover:text-[#0B192C]">Log in</Link>
                  <Link href="/create-workspace" className="transition-colors duration-200 hover:text-[#0284C7]">Get started</Link>
                </>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center">
            <p>Â© {year} LeadPilot. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <span className="transition-colors duration-200 hover:text-[#0B192C]">Privacy</span>
              <span className="transition-colors duration-200 hover:text-[#0B192C]">Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}


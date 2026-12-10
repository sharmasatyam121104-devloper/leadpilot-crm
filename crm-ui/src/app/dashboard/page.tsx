"use client";

import {
  BarChart3,
  Bell,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Plane,
  Plus,
  Route,
  Search,
  Settings,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";
import clientCatchError from "@/lib/clientCatchError";
import { Logo } from "@/components/logo";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Sales Pipeline", icon: BarChart3, active: false },
  { label: "Leads & Contacts", icon: Users, active: false },
  { label: "Flight Paths", sub: "Automations", icon: Route, active: false },
  { label: "Deals", icon: CircleDollarSign, active: false },
  { label: "Email & Calls", icon: Mail, active: false },
  { label: "Analytics & Reports", icon: TrendingUp, active: false },
  { label: "Settings", icon: Settings, active: false },
];

const kpis = [
  {
    label: "Total Pipeline Value",
    value: "$1,428,500",
    change: "+18.4%",
    note: "vs last month",
    trend: [24, 32, 29, 42, 39, 51, 58],
    color: "#0284C7",
  },
  {
    label: "Active Leads (In-Flight)",
    value: "3,842",
    change: "+12.3%",
    note: "High Velocity",
    trend: [18, 25, 23, 33, 37, 43, 52],
    color: "#0EA5E9",
  },
  {
    label: "Closed Won (Arrived)",
    value: "$684,200",
    change: "84 Deals",
    note: "this quarter",
    trend: [16, 21, 29, 27, 39, 46, 56],
    color: "#10B981",
  },
  {
    label: "Avg. Conversion Rate",
    value: "24.8%",
    change: "+2.1%",
    note: "trend up",
    trend: [28, 27, 33, 32, 38, 42, 46],
    color: "#F97316",
  },
];

const stages = [
  {
    name: "Captured",
    value: "$340k",
    leads: "120 leads",
    badge: "bg-sky-50 text-sky-700 ring-sky-200/70",
    bar: "bg-sky-500",
    tint: "from-sky-50/70 to-white",
    pct: 62,
  },
  {
    name: "Contacted",
    value: "$280k",
    leads: "84 leads",
    badge: "bg-cyan-50 text-cyan-700 ring-cyan-200/70",
    bar: "bg-cyan-500",
    tint: "from-cyan-50/70 to-white",
    pct: 48,
  },
  {
    name: "Demo Booked",
    value: "$410k",
    leads: "52 leads",
    badge: "bg-blue-50 text-blue-700 ring-blue-200/70",
    bar: "bg-[#0284C7]",
    tint: "from-blue-50/70 to-white",
    pct: 76,
  },
  {
    name: "Proposal Sent",
    value: "$245k",
    leads: "28 leads",
    badge: "bg-indigo-50 text-indigo-700 ring-indigo-200/70",
    bar: "bg-indigo-500",
    tint: "from-indigo-50/70 to-white",
    pct: 42,
  },
  {
    name: "Negotiation",
    value: "$153k",
    leads: "14 leads",
    badge: "bg-orange-50 text-orange-700 ring-orange-200/70",
    bar: "bg-[#F97316]",
    tint: "from-orange-50/70 to-white",
    pct: 30,
  },
  {
    name: "Closed Won",
    value: "$684k",
    leads: "84 leads",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
    bar: "bg-emerald-500",
    tint: "from-emerald-50/80 to-white",
    pct: 100,
  },
];

const deals = [
  {
    company: "Acme Corp",
    owner: "Sarah Chen",
    value: "$48,000",
    status: "Warm",
    statusClass: "bg-amber-50 text-amber-700 ring-amber-200/70",
    initials: "AC",
    avatar: "bg-sky-50 text-[#0284C7] ring-sky-200/60",
  },
  {
    company: "CloudScale",
    owner: "Marcus Webb",
    value: "$126,500",
    status: "Closing soon",
    statusClass: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
    initials: "CS",
    avatar: "bg-indigo-50 text-indigo-600 ring-indigo-200/60",
  },
  {
    company: "Nova Health",
    owner: "Priya N.",
    value: "$32,200",
    status: "Follow-up required",
    statusClass: "bg-rose-50 text-rose-700 ring-rose-200/70",
    initials: "NH",
    avatar: "bg-orange-50 text-[#EA580C] ring-orange-200/60",
  },
  {
    company: "Summit Logistics",
    owner: "James O.",
    value: "$84,000",
    status: "Warm",
    statusClass: "bg-amber-50 text-amber-700 ring-amber-200/70",
    initials: "SL",
    avatar: "bg-emerald-50 text-emerald-700 ring-emerald-200/60",
  },
];

const tasks = [
  {
    title: "Follow up with Acme Corp",
    time: "Today, 2:00 PM",
    priority: "High",
    priorityClass: "text-rose-600 bg-rose-50 ring-rose-200/60",
    done: false,
  },
  {
    title: "Send proposal to CloudScale",
    time: "Today, 4:00 PM",
    priority: "High",
    priorityClass: "text-rose-600 bg-rose-50 ring-rose-200/60",
    done: false,
  },
  {
    title: "Demo recap for Nova Health",
    time: "Tomorrow, 10:00 AM",
    priority: "Medium",
    priorityClass: "text-amber-700 bg-amber-50 ring-amber-200/60",
    done: true,
  },
  {
    title: "Call Summit Logistics procurement",
    time: "Dec 11, 1:30 PM",
    priority: "Medium",
    priorityClass: "text-amber-700 bg-amber-50 ring-amber-200/60",
    done: false,
  },
];

function Sparkline({ points, color }: { points: number[]; color: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const w = 112;
  const h = 34;
  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - ((p - min) / range) * (h - 6) - 3;
    return `${x},${y}`;
  });
  const area = `0,${h} ${coords.join(" ")} ${w},${h}`;
  const gradId = `spark-${color.replace("#", "")}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-8.5 w-28" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${gradId})`} />
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RevenueChart() {
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const leads = [40, 55, 48, 72, 68, 92];
  const revenue = [25, 38, 45, 52, 74, 88];
  const w = 700;
  const h = 245;
  const pad = { t: 18, r: 16, b: 28, l: 36 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const max = 100;

  const x = (i: number) => pad.l + (i / (months.length - 1)) * iw;
  const y = (v: number) => pad.t + ih - (v / max) * ih;
  const line = (vals: number[]) => vals.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const area = (vals: number[]) =>
    `${x(0)},${pad.t + ih} ${line(vals)} ${x(vals.length - 1)},${pad.t + ih}`;

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-500">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#0284C7]" />
          Leads Captured
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
          Revenue Closed
        </span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mt-3 w-full"
        role="img"
        aria-label="Lead conversion and revenue trajectory chart"
      >
        <defs>
          <linearGradient id="leadG" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="revG" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line
              x1={pad.l}
              y1={y(g)}
              x2={w - pad.r}
              y2={y(g)}
              stroke="#E2E8F0"
              strokeDasharray="4 4"
            />
            <text x={pad.l - 10} y={y(g) + 4} textAnchor="end" fontSize="10" fill="#94A3B8">
              {g}
            </text>
          </g>
        ))}
        {months.map((m, i) => (
          <text key={m} x={x(i)} y={h - 6} textAnchor="middle" fontSize="11" fill="#64748B">
            {m}
          </text>
        ))}
        <polygon points={area(leads)} fill="url(#leadG)" />
        <polygon points={area(revenue)} fill="url(#revG)" />
        <polyline
          points={line(leads)}
          fill="none"
          stroke="#0284C7"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points={line(revenue)}
          fill="none"
          stroke="#F97316"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {leads.map((v, i) => (
          <circle
            key={`l-${i}`}
            cx={x(i)}
            cy={y(v)}
            r="3.5"
            fill="white"
            stroke="#0284C7"
            strokeWidth="2"
          />
        ))}
        {revenue.map((v, i) => (
          <circle
            key={`r-${i}`}
            cx={x(i)}
            cy={y(v)}
            r="3.5"
            fill="white"
            stroke="#F97316"
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  );
}

export default function DashboardPage() {
  const { user, logout, refreshUser } = useAuth();
  const router = useRouter();
  const { success, error } = useToast();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [taskState, setTaskState] = useState(tasks);
  const [loggingOut, setLoggingOut] = useState(false);

  const displayName = user?.name?.trim() || "Satyam Sharma";
  const firstName = displayName.split(" ")[0] || "Satyam";
  const roleLabel =
    user?.role === "owner" ? "Flight Lead" : user?.role?.replace(/_/g, " ") || "Flight Lead";
  const initials =
    displayName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "SS";

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      const ok = await logout();
      if (!ok) throw new Error("Logout failed");
      await refreshUser();
      success("Logged out successfully.");
      router.push("/login");
      router.refresh();
    } catch (err) {
      error(clientCatchError(err));
    } finally {
      setLoggingOut(false);
    }
  };

  const toggleTask = (title: string) => {
    setTaskState((prev) =>
      prev.map((t) => (t.title === title ? { ...t, done: !t.done } : t))
    );
  };

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#0B192C] select-none">
      <div className="flex h-[76px] shrink-0 items-center border-b border-white/[0.08] px-4 py-3">
        <Logo priority className="h-full w-auto max-w-full rounded-lg bg-white px-11 py-2 object-contain" width={100} height={30} />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-5">
        <p className="px-3 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400/70">
          Flight Deck
        </p>
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] transition-all duration-200 ${
                  item.active
                    ? "bg-gradient-to-r from-[#0284C7]/25 via-[#0284C7]/12 to-transparent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    : "text-slate-300/85 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {item.active ? (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]"
                    aria-hidden="true"
                  />
                ) : null}
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                    item.active
                      ? "text-[#38BDF8]"
                      : "text-slate-400 group-hover:text-slate-200"
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className={`block truncate ${item.active ? "font-semibold" : "font-medium"}`}>
                    {item.label}
                  </span>
                  {item.sub ? (
                    <span className="block text-[10.5px] font-normal text-slate-400/80">
                      {item.sub}
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Clean Bottom Action (Workspace Quota Removed) */}
      <div className="border-t border-white/[0.08] p-4">
        <button
          type="button"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF8500] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(255,133,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F97316] active:scale-[0.98]"
        >
          <Plus
            className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
            strokeWidth={2.25}
            aria-hidden="true"
          />
          New Lead
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#F6F8FB] text-[#0B192C]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[250px] shrink-0 border-r border-slate-800/60 bg-[#0B192C] lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-[#0B192C]/50 backdrop-blur-xs"
            aria-label="Close menu"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-[272px] max-w-[85vw] bg-[#0B192C] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              className="absolute right-3 top-4 z-10 rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
            {SidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-[70px] shrink-0 items-center gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-600 hover:bg-slate-50 lg:hidden"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>

          {/* Search */}
          <div className="relative hidden min-w-0 flex-1 md:block md:max-w-sm lg:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder="Search leads, deals, tasks..."
              className="w-full rounded-xl border border-slate-200/80 bg-slate-50/70 py-2 pl-10 pr-4 text-sm text-[#0B192C] outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:ring-4 focus:ring-sky-500/10"
            />
          </div>

          {/* Center Status Pill */}
          <div className="hidden flex-1 justify-center xl:flex">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Pilot Status: Active <span className="text-emerald-400">•</span> Q4 Pipeline on Track
            </div>
          </div>

          {/* Right Utilities, User Profile & Clear Logout Button */}
          <div className="ml-auto flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              className="relative inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 transition-all duration-200 hover:bg-slate-50 hover:text-[#0B192C]"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" strokeWidth={1.75} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FF8500] ring-2 ring-white" />
            </button>
            <button
              type="button"
              className="hidden h-9.5 w-9.5 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 transition-all duration-200 hover:bg-slate-50 hover:text-[#0B192C] sm:inline-flex"
              aria-label="Calendar"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              className="hidden h-9.5 w-9.5 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 transition-all duration-200 hover:bg-slate-50 hover:text-[#0B192C] sm:inline-flex"
              aria-label="Help"
            >
              <HelpCircle className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <div className="mx-1 hidden h-7 w-px bg-slate-200/80 sm:block" aria-hidden="true" />

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0B192C] to-[#1E3A5F] text-xs font-bold text-white ring-2 ring-slate-100">
                  {initials}
                </div>
                <div className="hidden leading-tight md:block">
                  <p className="text-[13.5px] font-semibold text-[#0B192C]">{displayName}</p>
                  <p className="text-[11px] font-medium text-slate-500 capitalize">{roleLabel}</p>
                </div>
              </div>

              {/* Explicit, High-Visibility Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200/80 bg-rose-50/70 px-3 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:border-rose-300 hover:bg-rose-100/80 hover:text-rose-700 active:scale-[0.98] disabled:opacity-60"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={2} />
                <span>{loggingOut ? "Logging out..." : "Logout"}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1520px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
            {/* Welcome & Quick Controls */}
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#0284C7]">
                  Sales command center
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0B192C] sm:text-[30px]">
                  Welcome back, Captain {firstName}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Here&apos;s your sales flight plan for today{" "}
                  <span className="mx-1.5 text-slate-300">•</span>
                  <span className="font-medium text-slate-600">Dec 10, 2026</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600 shadow-[0_1px_2px_rgba(11,25,44,0.03)] transition-all hover:border-slate-300 hover:bg-slate-50 sm:text-sm"
                >
                  <CalendarClock className="h-4 w-4 text-slate-400" strokeWidth={1.75} />
                  Date: <span className="font-semibold text-[#0B192C]">Last 30 Days</span>
                  <ChevronDown className="h-4 w-4 text-slate-400" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600 shadow-[0_1px_2px_rgba(11,25,44,0.03)] transition-all hover:border-slate-300 hover:bg-slate-50 sm:text-sm"
                >
                  <span className="h-2 w-2 rounded-full bg-[#0284C7]" />
                  Pipeline: <span className="font-semibold text-[#0B192C]">Global Sales</span>
                  <ChevronDown className="h-4 w-4 text-slate-400" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#FF8500] px-4.5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(255,133,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F97316] active:scale-[0.98] sm:text-sm"
                >
                  <Plus
                    className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
                    strokeWidth={2.25}
                  />
                  Create New Deal
                </button>
              </div>
            </div>

            {/* Row 1: KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(11,25,44,0.02)] transition-all duration-200 hover:border-slate-300/90 hover:shadow-[0_8px_24px_rgba(11,25,44,0.05)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-medium text-slate-500">{kpi.label}</p>
                    <span className="inline-flex shrink-0 items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200/60">
                      {kpi.change}
                    </span>
                  </div>
                  <div className="mt-3.5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[28px] font-extrabold leading-none tracking-tight text-[#0B192C]">
                        {kpi.value}
                      </p>
                      <p className="mt-2 text-xs font-medium text-slate-400">{kpi.note}</p>
                    </div>
                    <div className="shrink-0">
                      <Sparkline points={kpi.trend} color={kpi.color} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Row 2: Pipeline Flight Path + Active Deals */}
            <div className="grid gap-5 xl:grid-cols-3">
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(11,25,44,0.02)] sm:p-6 xl:col-span-2">
                <div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-base font-bold tracking-tight text-[#0B192C]">
                        Sales Pipeline Stages (Flight Path)
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                        End-to-end deal trajectory from capture to closed won
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sky-200/70 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0284C7]">
                      <Plane className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Live pipeline
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                    {stages.map((stage, index) => (
                      <div
                        key={stage.name}
                        className={`group relative rounded-xl border border-slate-200/80 bg-gradient-to-b ${stage.tint} p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`inline-flex rounded-md px-1.5 py-0.5 text-[10px] font-bold ring-1 ring-inset ${stage.badge}`}
                          >
                            0{index + 1}
                          </span>
                          {index < stages.length - 1 ? (
                            <ChevronRight
                              className="h-3.5 w-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5"
                              strokeWidth={2}
                            />
                          ) : (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-emerald-500"
                              strokeWidth={2}
                            />
                          )}
                        </div>
                        <p className="mt-2.5 truncate text-xs font-semibold text-slate-600">
                          {stage.name}
                        </p>
                        <p className="mt-1 text-lg font-extrabold tracking-tight text-[#0B192C]">
                          {stage.value}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-400">
                          {stage.leads}
                        </p>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200/70">
                          <div
                            className={`h-full rounded-full ${stage.bar}`}
                            style={{ width: `${stage.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7] ring-1 ring-sky-200/70">
                        <TrendingUp className="h-4 w-4" strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#0B192C] sm:text-sm">
                          Pipeline velocity is up 18.4%
                        </p>
                        <p className="text-xs text-slate-500">
                          Fastest conversion stage: Demo Booked → Proposal Sent
                        </p>
                      </div>
                    </div>
                    <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200/70">
                      $2.11M total tracked
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(11,25,44,0.02)] sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-[#0B192C]">
                      Active Deals & Flight Status
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                      High-value deals needing attention
                    </p>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 text-xs font-semibold text-[#0284C7] transition-colors hover:text-[#0369A1] sm:text-sm"
                  >
                    View all
                  </button>
                </div>

                <div className="mt-4 space-y-2.5">
                  {deals.map((deal) => (
                    <div
                      key={deal.company}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white p-3 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50/70"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-xl text-xs font-bold ring-1 ring-inset ${deal.avatar}`}
                        >
                          {deal.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#0B192C]">
                            {deal.company}
                          </p>
                          <p className="truncate text-xs text-slate-500">{deal.owner}</p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <p className="text-sm font-bold text-[#0B192C]">{deal.value}</p>
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${deal.statusClass}`}
                        >
                          {deal.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 3: Revenue Chart + Flight Tasks */}
            <div className="grid gap-5 xl:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(11,25,44,0.02)] sm:p-6 xl:col-span-2">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-[#0B192C]">
                      Lead Conversion & Revenue Trajectory
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                      Leads captured vs revenue closed over the last 6 months
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                  >
                    Last 6 months
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} />
                  </button>
                </div>
                <RevenueChart />
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(11,25,44,0.02)] sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-[#0B192C]">
                      Flight Tasks & Activity Radar
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                      Today&apos;s priorities for your team
                    </p>
                  </div>
                  <span className="inline-flex h-6.5 min-w-6.5 items-center justify-center rounded-full bg-sky-50 px-2 text-xs font-bold text-[#0284C7] ring-1 ring-inset ring-sky-200/70">
                    {taskState.filter((t) => !t.done).length}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {taskState.map((task) => (
                    <label
                      key={task.title}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-all duration-200 ${
                        task.done
                          ? "border-slate-200/60 bg-slate-50/70"
                          : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() => toggleTask(task.title)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0284C7] focus:ring-[#0284C7]/30"
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs font-semibold sm:text-sm ${
                            task.done ? "text-slate-400 line-through" : "text-[#0B192C]"
                          }`}
                        >
                          {task.title}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                            <Clock3 className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} />
                            {task.time}
                          </span>
                          <span
                            className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${task.priorityClass}`}
                          >
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                <button
                  type="button"
                  className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-600 transition-all duration-200 hover:border-[#0284C7]/50 hover:bg-sky-50/50 hover:text-[#0284C7] sm:text-sm"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  Add task
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
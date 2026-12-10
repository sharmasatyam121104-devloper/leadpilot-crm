import Link from "next/link";
import { ArrowUpRight, BarChart3, Kanban, Plus, Users } from "lucide-react";
import { Logo } from "@/components/logo";
import LogoutButton from "@/components/logout-button";

const stats = [
  { label: "Total leads", value: "248", change: "+12% this week", icon: Users },
  { label: "Open deals", value: "64", change: "+8% this week", icon: Kanban },
  { label: "Pipeline value", value: "$195k", change: "+18% this month", icon: BarChart3 },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0B192C]">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <Logo priority className="h-9 w-auto mix-blend-multiply sm:h-11" width={200} height={112} />
            <span className="hidden h-6 w-px bg-slate-200 md:block" aria-hidden="true" />
            <span className="hidden truncate text-sm font-medium text-slate-500 md:block">Acme Sales Workspace</span>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button className="group inline-flex items-center gap-2 rounded-full bg-[#F97316] px-3.5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(249,115,22,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98] sm:px-5">
              <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span className="hidden sm:inline">Add lead</span>
            </button>
            <LogoutButton className="hidden sm:inline-flex" />
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B192C] text-xs font-semibold text-white">
              JR
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Welcome back, Jordan</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B192C] sm:text-4xl">
              Dashboard
            </h1>
            <p className="mt-2 text-base leading-7 text-slate-500">
              Here&apos;s what&apos;s happening with your pipeline today.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <LogoutButton className="sm:hidden" />
            <Link
              href="/"
              className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0284C7] transition-colors duration-200 hover:text-[#0369A1]"
            >
              View website
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(11,25,44,0.04)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-[#0B192C]">{stat.value}</p>
                  </div>
                  <div className="inline-flex rounded-xl border border-sky-100 bg-sky-50 p-2.5 text-[#0284C7]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>
                <p className="mt-4 text-sm font-medium text-emerald-600">{stat.change}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,25,44,0.04)] sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#0B192C]">Your workspace is ready</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                This is a starter dashboard view. Leads, pipeline, and activity modules will appear here as you build them out.
              </p>
            </div>
            <span className="inline-flex w-fit rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0284C7]">
              Getting started
            </span>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { title: "Add your first lead", description: "Capture a contact and start tracking the relationship." },
              { title: "Create a pipeline", description: "Define stages that match how your team sells." },
              { title: "Invite your team", description: "Bring reps in so everyone works from the same source of truth." },
            ].map((item, index) => (
              <div key={item.title} className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">Step {index + 1}</p>
                <p className="mt-3 text-sm font-semibold text-[#0B192C]">{item.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

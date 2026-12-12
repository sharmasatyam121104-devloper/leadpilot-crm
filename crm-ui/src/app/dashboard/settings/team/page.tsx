export const instant = false;

import { ChevronDown, Plus } from "lucide-react";

const teamMembers = [
  { name: "Satyam Sharma", email: "satyam@leadpilot.com", role: "Owner" },
  { name: "Priya Nandakumar", email: "priya@leadpilot.com", role: "Sales Manager" },
  { name: "Jordan Reed", email: "jordan@leadpilot.com", role: "Sales Executive" },
];

export default function TeamSettingsPage() {
  return (
    <div className="mx-auto max-w-[1100px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#0284C7]">Settings</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0B192C] sm:text-[30px]">Team</h1>
          <p className="mt-1 text-sm text-slate-500">Manage team members and their roles.</p>
        </div>
        <button type="button" className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(249,115,22,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98]">
          <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Add member
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(11,25,44,0.04)]">
        <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_140px] gap-4 border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 sm:px-6">
          <span>Member</span>
          <span>Email</span>
          <span>Role</span>
        </div>
        <div className="divide-y divide-slate-200/80">
          {teamMembers.map((member) => (
            <div key={member.email} className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_140px] items-center gap-4 px-4 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-50 text-xs font-semibold text-[#0284C7] ring-1 ring-sky-100">
                  {member.name.split(" ").slice(0, 2).map((p) => p[0]).join("")}
                </div>
                <p className="truncate text-sm font-medium text-[#0B192C]">{member.name}</p>
              </div>
              <p className="truncate text-sm text-slate-500">{member.email}</p>
              <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                <span>{member.role}</span>
                <ChevronDown className="h-4 w-4 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


export const instant = false;

import { Plus } from "lucide-react";

const leadSources = ["Website", "Referral", "LinkedIn", "Cold Call", "Email Campaign"];
const leadTypes = ["HOT", "WARM", "COLD"];
const leadStatuses = ["NEW", "CONTACTED", "WON", "LOST"];

export default function LeadSettingsPage() {
  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#0284C7]">Settings</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0B192C] sm:text-[30px]">Lead Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Configure lead source, type, and status options.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,25,44,0.04)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#0B192C]">Lead Source</h2>
              <p className="mt-1 text-xs text-slate-500">Where leads come from.</p>
            </div>
            <button type="button" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs font-semibold text-[#0B192C] hover:bg-slate-50">
              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              Add
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {leadSources.map((source) => (
              <span key={source} className="inline-flex items-center rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
                {source}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,25,44,0.04)] sm:p-6">
          <div>
            <h2 className="text-sm font-semibold text-[#0B192C]">Lead Type</h2>
            <p className="mt-1 text-xs text-slate-500">Lead temperature / priority.</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {leadTypes.map((type) => {
              const styles = type === "HOT"
                ? "bg-rose-50 text-rose-700 ring-rose-100"
                : type === "WARM"
                  ? "bg-amber-50 text-amber-700 ring-amber-100"
                  : "bg-sky-50 text-sky-700 ring-sky-100";
              return (
                <span key={type} className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${styles}`}>
                  {type}
                </span>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,25,44,0.04)] sm:p-6">
          <div>
            <h2 className="text-sm font-semibold text-[#0B192C]">Lead Status</h2>
            <p className="mt-1 text-xs text-slate-500">Pipeline progress stages.</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {leadStatuses.map((status) => {
              const styles = status === "WON"
                ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
                : status === "LOST"
                  ? "bg-slate-100 text-slate-600 ring-slate-200"
                  : status === "CONTACTED"
                    ? "bg-sky-50 text-[#0284C7] ring-sky-100"
                    : "bg-violet-50 text-violet-700 ring-violet-100";
              return (
                <span key={status} className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${styles}`}>
                  {status}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" className="inline-flex items-center rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0369A1] active:scale-[0.98]">
          Save lead settings
        </button>
      </div>
    </div>
  );
}


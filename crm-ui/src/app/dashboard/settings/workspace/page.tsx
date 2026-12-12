export const instant = false;

import { Building2, Camera } from "lucide-react";

export default function WorkspaceSettingsPage() {
  return (
    <div className="mx-auto max-w-[1000px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#0284C7]">Settings</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0B192C] sm:text-[30px]">Workspace</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your workspace name and logo.</p>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,25,44,0.04)] sm:p-6">
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div>
              <p className="text-sm font-medium text-[#0B192C]">Workspace logo</p>
              <div className="mt-3 flex flex-col items-start gap-3">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400">
                  <Building2 className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <button type="button" className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-4 py-2 text-sm font-semibold text-[#0B192C] transition-all duration-200 hover:bg-slate-50">
                  <Camera className="h-4 w-4 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
                  Upload logo
                </button>
              </div>
            </div>

            <div className="max-w-xl">
              <label className="block">
                <span className="text-sm font-medium text-[#0B192C]">Workspace name</span>
                <input type="text" defaultValue="Acme Sales Workspace" className="mt-2 block w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-[#0B192C] outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50" />
              </label>
              <p className="mt-2 text-xs text-slate-500">This name appears across your workspace and team invites.</p>
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-200/80 pt-6">
            <button type="button" className="inline-flex items-center rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0369A1] active:scale-[0.98]">
              Save workspace
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


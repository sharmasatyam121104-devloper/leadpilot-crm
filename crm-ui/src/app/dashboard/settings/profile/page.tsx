export const instant = false;

export default function ProfileSettingsPage() {
  return (
    <div className="mx-auto max-w-[1000px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#0284C7]">Settings</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0B192C] sm:text-[30px]">Profile</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your name, email, and password.</p>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(11,25,44,0.04)] sm:p-6">
        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-[#0B192C]">Name</span>
              <input type="text" defaultValue="Satyam Sharma" className="mt-2 block w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-[#0B192C] outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50" />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-[#0B192C]">Email</span>
              <input type="email" defaultValue="satyam@leadpilot.com" className="mt-2 block w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-[#0B192C] outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50" />
            </label>
          </div>

          <div className="border-t border-slate-200/80 pt-6">
            <h2 className="text-sm font-semibold text-[#0B192C]">Change password</h2>
            <div className="mt-4 grid gap-5 md:grid-cols-3">
              <label className="block">
                <span className="text-sm font-medium text-slate-600">Current password</span>
                <input type="password" placeholder="Enter current password" className="mt-2 block w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-[#0B192C] outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-600">New password</span>
                <input type="password" placeholder="Enter new password" className="mt-2 block w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-[#0B192C] outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-600">Confirm password</span>
                <input type="password" placeholder="Confirm new password" className="mt-2 block w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-[#0B192C] outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50" />
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="inline-flex items-center rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0369A1] active:scale-[0.98]">
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


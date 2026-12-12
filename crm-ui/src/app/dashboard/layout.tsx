"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  CalendarClock,
  ChevronDown,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import RouteGuard from "@/components/auth/route-guard";
import { Logo } from "@/components/logo";
import { useAuth } from "@/context/auth-context";
import { useToast } from "@/components/ui/toast";
import clientCatchError from "@/lib/clientCatchError";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Leads", href: "/dashboard/leads", icon: Users },
  { label: "Contacts", href: "/dashboard/contacts", icon: Users },
  { label: "Deals", href: "/dashboard/deals", icon: BarChart3 },
  { label: "Tasks", href: "/dashboard/tasks", icon: CalendarClock },
  { label: "Reports", href: "/dashboard/reports", icon: BarChart3 },
];

const settingsChildren = [
  { label: "Profile", href: "/dashboard/settings/profile" },
  { label: "Workspace", href: "/dashboard/settings/workspace" },
  { label: "Team", href: "/dashboard/settings/team" },
  { label: "Lead Settings", href: "/dashboard/settings/lead-settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, refreshUser } = useAuth();
  const { success, error } = useToast();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(pathname.startsWith("/dashboard/settings"));

  const displayName = user?.name?.trim() || "User";
  const roleLabel = user?.role?.replace(/_/g, " ") || "Member";
  const initials = displayName.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "U";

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

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname === href || pathname.startsWith(href + "/");

  const settingsActive = pathname.startsWith("/dashboard/settings");
  const isSettingsOpen = settingsOpen || settingsActive;

  const Sidebar = (
    <div className="flex h-full flex-col bg-[#0B192C]">
      <div className="flex h-[76px] shrink-0 items-center border-b border-white/[0.08] px-4 py-3">
        <Logo priority className="h-full w-auto max-w-full rounded-lg bg-white px-11 py-2 object-contain" width={100} height={90} />
      </div>
      <div className="px-3.5 pt-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400/70">Workspace</p>
          <div className="mt-2.5 flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0284C7]/20 text-[11px] font-bold text-[#7DD3FC] ring-1 ring-white/10">
              AC
            </div>
            <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">Acme Corp</span>
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-3.5 py-5">
        <p className="px-3 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400/70">Workspace</p>
        <div className="space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-all duration-200 ${
                  active ? "bg-white/[0.08] font-semibold text-white" : "font-medium text-slate-300/90 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {active ? <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#38BDF8]" aria-hidden="true" /> : null}
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#38BDF8]" : "text-slate-400 group-hover:text-slate-200"}`} strokeWidth={1.75} aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}

          <div>
            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition-all duration-200 ${
                settingsActive ? "bg-white/[0.08] font-semibold text-white" : "font-medium text-slate-300/90 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              {settingsActive ? <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#38BDF8]" aria-hidden="true" /> : null}
              <Settings className={`h-4 w-4 shrink-0 ${settingsActive ? "text-[#38BDF8]" : "text-slate-400 group-hover:text-slate-200"}`} strokeWidth={1.75} aria-hidden="true" />
              <span className="flex-1 truncate">Settings</span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${isSettingsOpen ? "rotate-180" : ""}`} strokeWidth={1.75} aria-hidden="true" />
            </button>

            {isSettingsOpen ? (
              <div className="mt-1 space-y-1 pl-4">
                {settingsChildren.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileNavOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-[13px] transition-all duration-200 ${
                        active ? "bg-white/[0.08] font-medium text-white" : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </nav>
    </div>
  );

  return (
    <RouteGuard mode="private">
      <div className="flex h-screen overflow-hidden bg-[#F6F8FB] text-[#0B192C]">
        <aside className="hidden w-[250px] shrink-0 border-r border-slate-800/60 bg-[#0B192C] lg:block">{Sidebar}</aside>

        {mobileNavOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button type="button" className="absolute inset-0 bg-[#0B192C]/40 backdrop-blur-[2px]" aria-label="Close menu" onClick={() => setMobileNavOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-[272px] max-w-[85vw] bg-[#0B192C] shadow-2xl">
              <button type="button" onClick={() => setMobileNavOpen(false)} className="absolute right-3 top-4 rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white" aria-label="Close menu">
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
              {Sidebar}
            </aside>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-[70px] shrink-0 items-center gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
            <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-600 hover:bg-slate-50 lg:hidden" onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <div className="relative hidden min-w-0 flex-1 md:block md:max-w-sm lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
              <input type="text" placeholder="Search leads, deals, tasks..." className="w-full rounded-xl border border-slate-200/80 bg-slate-50/70 py-2 pl-10 pr-4 text-sm text-[#0B192C] outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:ring-4 focus:ring-sky-500/10" />
            </div>

            <div className="hidden flex-1 justify-center lg:flex">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-4 py-1.5 text-[12px] font-semibold text-emerald-700 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Pilot Status: Active <span className="mx-1 text-emerald-300">|</span> Q4 Pipeline on Track
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
              <button type="button" className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 transition-all duration-200 hover:bg-slate-50 hover:text-[#0B192C]" aria-label="Notifications">
                <Bell className="h-[18px] w-[18px]" strokeWidth={1.75} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              </button>
              <button type="button" className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 transition-all duration-200 hover:bg-slate-50 hover:text-[#0B192C] sm:inline-flex" aria-label="Calendar">
                <Calendar className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </button>
              <button type="button" className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 transition-all duration-200 hover:bg-slate-50 hover:text-[#0B192C] md:inline-flex" aria-label="Help">
                <HelpCircle className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </button>
              <div className="mx-1 hidden h-8 w-px bg-slate-200 sm:block" aria-hidden="true" />
              <div className="flex items-center gap-3 pl-1">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B192C] text-[11px] font-bold tracking-wider text-white ring-2 ring-slate-100">{initials}</div>
                <div className="hidden leading-tight xl:block">
                  <p className="text-[13px] font-semibold text-[#0B192C]">{displayName}</p>
                  <p className="mt-0.5 text-[11px] capitalize text-slate-500">{roleLabel}</p>
                </div>
                <button type="button" onClick={handleLogout} disabled={loggingOut} className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition-all duration-200 hover:bg-slate-100 hover:text-rose-600 disabled:opacity-60" aria-label="Log out" title="Log out">
                  <LogOut className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto bg-[#F6F8FB]">{children}</main>
        </div>
      </div>
    </RouteGuard>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight, Mail, Lock } from "lucide-react";
import { Logo } from "@/components/logo";
import { useToast } from "@/components/ui/toast";
import { useState } from "react";
import clientCatchError from "@/lib/clientCatchError";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const { success, warning } = useToast();
  const [loginInuptData, setLoginInputData] = useState<{ email: string; password: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    if (!data.email || !data.password) {
      warning("Please fill in both email and password fields.");
      return;
    }
    setLoginInputData({ email: data.email.toString(), password: data.password.toString() });

    try {
      setLoading(true);
      await api.post("/auth/login", loginInuptData);
      success("Login successful! Redirecting to dashboard...");
      router.push("/dashboard");
    } 
    catch (err) {
      clientCatchError(err || "An error occurred while logging in. Please try again.");
    }
    finally {
      setLoading(false);
    }

  };
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0B192C]">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="flex flex-col px-6 py-8 sm:px-10 lg:px-16">
          <Logo priority className="h-10 w-auto mix-blend-multiply sm:h-11" width={200} height={112} />

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0284C7]">Welcome back</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C]">
              Log in to LeadPilot
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-500">
              Enter your email and password to access your workspace.
            </p>

            <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#0B192C]">
                  Work email
                </label>
                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="block w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-10 pr-4 text-sm text-[#0B192C] shadow-sm outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="password" className="block text-sm font-medium text-[#0B192C]">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-sm font-semibold text-[#0284C7] transition-colors duration-200 hover:text-[#0369A1]"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative mt-2">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="block w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-10 pr-4 text-sm text-[#0B192C] shadow-sm outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(249,115,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98]"
              >
                {loading ? "Logging in..." : "Log in"}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
              </button>
            </form>

            <p className="mt-8 text-sm text-slate-500">
              New to LeadPilot?{" "}
              <Link href="/create-organization" className="font-semibold text-[#0284C7] transition-colors duration-200 hover:text-[#0369A1]">
                Create an organization
              </Link>
            </p>
          </div>

          <p className="text-xs text-slate-400">© 2026 LeadPilot. All rights reserved.</p>
        </div>

        <div className="relative hidden overflow-hidden border-l border-slate-200/70 bg-white lg:block">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:28px_28px]"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-10 left-10 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl" aria-hidden="true" />
          <div className="relative flex h-full flex-col justify-center px-12 xl:px-20">
            <p className="inline-flex w-fit items-center rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
              Built for B2B sales
            </p>
            <h2 className="mt-6 max-w-lg text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C]">
              Your pipeline, finally in one place.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-slate-500">
              Track leads, follow up on time, and give your team a clear view of every deal.
            </p>

            <div className="mt-10 space-y-4">
              {[
                "See every lead and conversation in one timeline",
                "Never miss a follow-up with smart reminders",
                "Know exactly where every deal stands",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0284C7] ring-1 ring-sky-100">
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <p className="text-[15px] leading-7 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

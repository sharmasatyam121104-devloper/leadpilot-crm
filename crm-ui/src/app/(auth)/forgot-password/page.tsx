import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Logo } from "@/components/logo";

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0B192C]">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="flex flex-col px-6 py-8 sm:px-10 lg:px-16">
          <Logo priority className="h-10 w-auto mix-blend-multiply sm:h-11" width={200} height={112} />

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
            <Link
              href="/login"
              className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-600 transition-colors duration-200 hover:text-[#0B192C]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" strokeWidth={2} aria-hidden="true" />
              Back to login
            </Link>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-[#0284C7]">Password reset</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C]">
              Forgot your password?
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-500">
              Enter the email you use for LeadPilot and we&apos;ll send you a reset link.
            </p>

            <form className="mt-10 space-y-5">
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

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(249,115,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98]"
              >
                Send reset link
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
              </button>
            </form>

            <p className="mt-8 text-sm text-slate-500">
              Remembered it?{" "}
              <Link href="/login" className="font-semibold text-[#0284C7] transition-colors duration-200 hover:text-[#0369A1]">
                Back to login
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
              Account recovery
            </p>
            <h2 className="mt-6 max-w-lg text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C]">
              Get back to your deals, fast.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-slate-500">
              We&apos;ll help you securely reset your password so you can get back to managing your pipeline.
            </p>
            <div className="mt-10 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_50px_rgba(11,25,44,0.06)] backdrop-blur-sm">
              <p className="text-sm font-semibold text-[#0B192C]">What happens next</p>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-500">
                <li className="flex gap-3"><span className="font-semibold text-[#0284C7]">1.</span>We send a secure reset link to your inbox.</li>
                <li className="flex gap-3"><span className="font-semibold text-[#0284C7]">2.</span>You choose a new password.</li>
                <li className="flex gap-3"><span className="font-semibold text-[#0284C7]">3.</span>You&apos;re back in your workspace.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

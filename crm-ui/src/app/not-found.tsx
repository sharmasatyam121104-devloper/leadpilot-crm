import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-white text-[#0B192C]">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:28px_28px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-sky-100/70 blur-3xl"
        aria-hidden="true"
      />

      <header className="relative z-10 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-6 lg:px-8">
          <Logo priority className="h-10 w-auto mix-blend-multiply sm:h-11" width={200} height={112} />
        </div>
      </header>

      <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-24">
        <div className="w-full max-w-lg text-center">
          <div className="mx-auto inline-flex rounded-2xl border border-sky-100 bg-sky-50 p-3 text-[#0284C7] shadow-sm">
            <Compass className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-[#0284C7]">
            404 error
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C] sm:text-5xl">
            This page went off the pipeline.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg leading-8 text-slate-500">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved. Head back to your
            dashboard to keep your deals moving.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F97316] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(249,115,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98]"
            >
              Go to dashboard
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-[15px] font-semibold text-[#0B192C] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
            >
              Back to home
            </Link>
          </div>

          <p className="mt-10 text-sm text-slate-400">Error code: 404 · Page not found</p>
        </div>
      </div>
    </main>
  );
}

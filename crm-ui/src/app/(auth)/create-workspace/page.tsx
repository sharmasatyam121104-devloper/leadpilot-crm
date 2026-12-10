"use client";

import Link from "next/link";
import { ArrowRight, Building2, Lock, Mail, User } from "lucide-react";
import { Logo } from "@/components/logo";
import { api } from "@/lib/api";
import clientCatchError from "@/lib/clientCatchError";
import { useState } from "react";
import { useToast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";

type WorkspaceInputData = {
  name: string;
  email: string;
  password: string;
  workspaceName: string;
};

export default function CreateWorkspacePage() {
  
  const [, setWorkspaceInputData] = useState<WorkspaceInputData>({
    name: "",
    email: "",
    password: "",
    workspaceName: "",
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { refreshUser } = useAuth();

  const {success, error} = useToast()
  
  const handleSubmit = async(event: React.FormEvent<HTMLFormElement>) => {
  
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      workspaceName: formData.get("workspaceName"),
    };
    if (!data.name || !data.email || !data.password || !data.workspaceName) {
      error("Please fill in all fields.");
      return;
    }

    const payload = {
      name: data.name.toString(),
      email: data.email.toString(),
      password: data.password.toString(),
      workspaceName: data.workspaceName.toString(),
    };

    setWorkspaceInputData(payload);

    await handleCreateWorkspace(payload);
  }

  const handleCreateWorkspace = async (payload: WorkspaceInputData) => {
    setLoading(true);
    try {
      await api.post("/auth/signup-with-workspace", payload);
      await refreshUser();
      success("Workspace created successfully!");
      router.push("/dashboard");
    } 
    catch (err) {
      error(clientCatchError(err));
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0B192C]">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="flex flex-col px-6 py-8 sm:px-10 lg:px-16">
          <Logo priority className="h-10 w-auto mix-blend-multiply sm:h-11" width={200} height={112} />

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0284C7]">Get started</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C]">
              Create your workspace
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-500">
              Set up your workspace and owner account in one step.
            </p>

            <form onSubmit={handleSubmit} className="mt-10 space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#0B192C]">
                  Full name
                </label>
                <div className="relative mt-2">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Satyam Sharma"
                    className="block w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-10 pr-4 text-sm text-[#0B192C] shadow-sm outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#0B192C]">
                  Email
                </label>
                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="satyam@acme.com"
                    className="block w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-10 pr-4 text-sm text-[#0B192C] shadow-sm outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-[#0B192C]">
                  Password
                </label>
                <div className="relative mt-2">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Pass@123"
                    className="block w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-10 pr-4 text-sm text-[#0B192C] shadow-sm outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="workspaceName" className="block text-sm font-medium text-[#0B192C]">
                  Workspace name
                </label>
                <div className="relative mt-2">
                  <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                  <input
                    id="workspaceName"
                    name="workspaceName"
                    type="text"
                    placeholder="Acme"
                    className="block w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-10 pr-4 text-sm text-[#0B192C] shadow-sm outline-hidden transition-all duration-200 placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-4 focus:ring-sky-50"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(249,115,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                Create workspace
                {loading ? <span className="ml-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />
                  : <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />}
              </button>
            </form>

            <p className="mt-8 text-sm text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[#0284C7] transition-colors duration-200 hover:text-[#0369A1]">
                Log in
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
              Set up in minutes
            </p>
            <h2 className="mt-6 max-w-lg text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B192C]">
              One workspace for your whole sales team.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-slate-500">
              Create your workspace and start managing leads, follow-ups, and deals together.
            </p>

            <div className="mt-10 space-y-4">
              {[
                { title: "Shared pipeline", text: "Everyone sees the same deals and real-time updates." },
                { title: "Clear ownership", text: "Assign leads and next steps so nothing slips through." },
                { title: "Built to scale", text: "Start small and grow your workspace as your team grows." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0284C7] ring-1 ring-sky-100">
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0B192C]">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

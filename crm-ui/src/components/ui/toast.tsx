"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { CheckCircle2, CircleAlert, Info, TriangleAlert, X } from "lucide-react";

type ToastType = "success" | "error" | "info" | "warning";

type ToastInput = {
  type?: ToastType;
  title?: string;
  message: string;
  duration?: number;
};

type ToastItem = ToastInput & { id: number; type: ToastType };

type ToastContextValue = {
  toast: (input: ToastInput | string) => void;
  success: (message: string, title?: string) => void;
  error: (message: string, title?: string) => void;
  info: (message: string, title?: string) => void;
  warning: (message: string, title?: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const styles: Record<ToastType, { wrap: string; icon: string; Icon: typeof Info }> = {
  success: { wrap: "border-emerald-200 bg-white text-[#0B192C]", icon: "bg-emerald-50 text-emerald-600 border-emerald-100", Icon: CheckCircle2 },
  error: { wrap: "border-red-200 bg-white text-[#0B192C]", icon: "bg-red-50 text-red-600 border-red-100", Icon: CircleAlert },
  info: { wrap: "border-sky-200 bg-white text-[#0B192C]", icon: "bg-sky-50 text-[#0284C7] border-sky-100", Icon: Info },
  warning: { wrap: "border-amber-200 bg-white text-[#0B192C]", icon: "bg-amber-50 text-amber-600 border-amber-100", Icon: TriangleAlert },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const push = useCallback((input: ToastInput | string) => {
    const normalized: ToastInput = typeof input === "string" ? { message: input } : input;
    const id = ++idRef.current;
    const item: ToastItem = { type: "info", duration: 3500, ...normalized, id };
    setItems((prev) => [...prev, item]);
    window.setTimeout(() => remove(id), item.duration);
  }, [remove]);

  const value = useMemo<ToastContextValue>(() => ({
    toast: push,
    success: (message, title) => push({ type: "success", message, title }),
    error: (message, title) => push({ type: "error", message, title }),
    info: (message, title) => push({ type: "info", message, title }),
    warning: (message, title) => push({ type: "warning", message, title }),
  }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[min(92vw,380px)] flex-col gap-3" aria-live="polite" aria-atomic="true">
        {items.map((t) => {
          const s = styles[t.type];
          const Icon = s.Icon;
          return (
            <div key={t.id} className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-4 shadow-[0_12px_30px_rgba(11,25,44,0.08)] transition-all duration-200 ${s.wrap}`} role="status">
              <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${s.icon}`}>
                <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                {t.title ? <p className="text-sm font-semibold text-[#0B192C]">{t.title}</p> : null}
                <p className="text-sm leading-6 text-slate-600">{t.message}</p>
              </div>
              <button type="button" onClick={() => remove(t.id)} className="rounded-md p-1 text-slate-400 transition-all duration-200 hover:bg-slate-50 hover:text-[#0B192C]" aria-label="Dismiss notification">
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

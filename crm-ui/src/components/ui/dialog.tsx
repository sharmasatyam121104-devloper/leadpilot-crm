"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

type DialogAction = {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  loading?: boolean;
};

type AppDialogProps = {
  open: boolean;
  title: string;
  description?: string;
  actions: DialogAction[];
  onClose?: () => void;
};

export default function AppDialog({ open, title, description, actions, onClose }: AppDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 bg-[#0B192C]/35 backdrop-blur-[2px]"
      />
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_rgba(11,25,44,0.16)]">
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition-all duration-200 hover:bg-slate-50 hover:text-[#0B192C]"
            aria-label="Close"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : null}
        <h2 className="pr-8 text-xl font-semibold tracking-tight text-[#0B192C]">{title}</h2>
        {description ? <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p> : null}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              disabled={action.loading}
              className={
                action.variant === "primary"
                  ? "inline-flex items-center justify-center rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(249,115,22,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                  : "inline-flex items-center justify-center rounded-full border border-slate-200/80 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B192C] transition-all duration-200 hover:bg-slate-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              }
            >
              {action.loading ? "Please wait..." : action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

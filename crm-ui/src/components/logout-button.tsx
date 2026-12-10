"use client";

import { LogOut } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";
import { useAuth } from "@/context/auth-context";
import clientCatchError from "@/lib/clientCatchError";

type LogoutButtonProps = {
  className?: string;
};

export default function LogoutButton({ className = "" }: LogoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { success, error } = useToast();
  const { logout, refreshUser } = useAuth();

  const handleLogout = async () => {
    setLoading(true);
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
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className={`inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B192C] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
    >
      <LogOut className="h-4 w-4 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
      {loading ? "Logging out..." : "Log out"}
    </button>
  );
}

"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import AppDialog from "@/components/ui/dialog";

type RouteGuardProps = {
  mode: "private" | "public-only";
  children: React.ReactNode;
};

export default function RouteGuard({ mode, children }: RouteGuardProps) {
  const { isLoggedIn, loading, logout, refreshUser } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#0284C7]" aria-label="Loading" />
      </div>
    );
  }

  if (mode === "private" && !isLoggedIn) {
    return (
      <>
        <div className="min-h-screen bg-[#F8FAFC]" />
        <AppDialog
          open
          title="Login required"
          description="You need to log in to access this page."
          actions={[
            {
              label: "Not now",
              onClick: () => router.replace("/"),
              variant: "secondary",
            },
            {
              label: "Login",
              onClick: () => router.replace(`/login?next=${encodeURIComponent(pathname)}`),
              variant: "primary",
            },
          ]}
        />
      </>
    );
  }

  if (mode === "public-only" && isLoggedIn) {
    const handleLogout = async () => {
      setLoggingOut(true);
      await logout();
      await refreshUser();
      setLoggingOut(false);
    };

    return (
      <>
        <div className="min-h-screen bg-[#F8FAFC]" />
        <AppDialog
          open
          title="You are already logged in"
          description="You can stay on the dashboard or log out to continue with a different account."
          actions={[
            {
              label: "Logout",
              onClick: handleLogout,
              variant: "secondary",
              loading: loggingOut,
            },
            {
              label: "Stay here",
              onClick: () => router.replace("/dashboard"),
              variant: "primary",
            },
          ]}
        />
      </>
    );
  }

  return <>{children}</>;
}

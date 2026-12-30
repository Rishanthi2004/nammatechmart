"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { useAdmin } from "./AdminContext";

export function AdminPanelShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDemoLoggedOut } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (isDemoLoggedOut) {
      router.replace("/admin/login");
    }
  }, [isDemoLoggedOut, router]);

  if (isDemoLoggedOut) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F3F5] text-sm font-semibold text-neutral-500">
        Redirecting to Admin Login...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F3F3F5] text-[#16181B]">
      <Suspense
        fallback={
          <aside className="hidden lg:block w-56 shrink-0 bg-[#16181B]" />
        }
      >
        <AdminSidebar
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
      </Suspense>
      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-5 lg:p-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

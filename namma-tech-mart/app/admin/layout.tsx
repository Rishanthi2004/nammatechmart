import type { Metadata } from "next";
import { AdminProvider } from "@/components/admin/AdminContext";
import { ToastContainer } from "@/components/admin/ToastContainer";

export const metadata: Metadata = {
  title: {
    default: "Admin Console | NAMMA TECH MART",
    template: "%s | NAMMA TECH MART Admin",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AdminProvider>
      {children}
      <ToastContainer />
    </AdminProvider>
  );
}

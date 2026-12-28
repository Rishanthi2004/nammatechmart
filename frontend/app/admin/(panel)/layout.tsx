import { AdminPanelShell } from "@/components/admin/AdminPanelShell";

export default function AdminPanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminPanelShell>{children}</AdminPanelShell>;
}
